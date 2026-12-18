#!/usr/bin/env node
// ---------------------------------------------------------------------------
// Post-build step. The site is a single-page app, so one index.html serves every
// route. Crawlers and link previews that do not run JavaScript would all see the
// homepage's title. This writes dist/<route>/index.html for each known route with
// that route's title, description, canonical URL, Open Graph tags and its own
// JSON-LD. nginx serves these through `try_files $uri/index.html`.
// dist/index.html stays as it is: it is also the fallback for unknown paths, so
// it carries no canonical URL.
//
// It also writes dist/sitemap.xml from the same list (indexable pages only),
// so a new page, product or article is in the sitemap without a second edit.
// ---------------------------------------------------------------------------

import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { company } from '../src/data/company.js'
import { fullTitle, seo } from '../src/data/seo.js'
import { productPath, products } from '../src/data/products.js'
import { articlePath, articles } from '../src/data/insights.js'
import { caseStudies, workPath } from '../src/data/work/index.js'
import { diaries, diaryPath, farmNames, hasDiary } from '../src/data/diary/index.js'
import { proofCopy } from '../src/data/proof.js'
import { articleLd, riceLd, softwareLd, websiteLd } from '../src/lib/structuredData.js'
import { hindiPages, hindiPath } from '../src/lib/locale.js'
import { seo as seoHi } from '../src/i18n/hi/text/ui.js'
import { products as productsHi } from '../src/i18n/hi/text/products.js'

const DIST = join(dirname(fileURLToPath(import.meta.url)), '../dist')
const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

// Sitemap priority by path; anything unlisted gets 0.5.
const PRIORITY = { '/': '1.0', '/greens': '0.9', '/tech': '0.9', '/infra': '0.9', '/about': '0.8', '/projects': '0.8', '/greens/mokari-gobindbhog-rice': '0.8' }

export const pages = [
  { ...seo.home, jsonLd: websiteLd() },
  ...Object.values(seo)
    .filter((p) => p.path !== '/')
    .map((p) => (p.path === '/insights' && articles.length ? { ...p, robots: 'index, follow' } : p)),
  ...products.map((p) => ({
    path: productPath(p),
    title: `${p.name}: ${p.category}`,
    description: p.summary,
    image: `/og/${p.id}.jpg`,
    jsonLd: softwareLd(p, productPath(p)),
  })),
  // Proof pages exist only once they have published entries.
  ...(caseStudies.length ? [{ path: '/work', title: 'Case studies', description: proofCopy.work.lead }] : []),
  ...caseStudies.map((w) => ({ path: workPath(w), title: w.title, description: w.problem, image: w.photos?.[0]?.src })),
  ...Object.keys(diaries)
    .filter(hasDiary)
    .map((farm) => ({ path: diaryPath(farm), title: proofCopy.diary.title(farmNames[farm]), description: proofCopy.diary.lead(farmNames[farm]) })),
  ...articles.map((a) => ({
    path: articlePath(a),
    title: a.title,
    description: a.excerpt,
    image: a.image || undefined,
    jsonLd: articleLd(a, articlePath(a)),
  })),
]

// Hindi versions (lib/locale.js `hindiPages`), with their own title,
// description and JSON-LD, linked to the English page by hreflang.
const english = new Map(pages.map((p) => [p.path, p]))
const hindiMeta = (path) => {
  const id = path.match(/^\/products\/(.+)$/)?.[1]
  if (id) {
    const p = products.find((x) => x.id === id)
    const h = productsHi[id]
    return { title: `${p.name}: ${h.category}`, description: h.summary, image: `/og/${id}.jpg`, jsonLd: softwareLd({ ...p, ...h }, hindiPath(path)) }
  }
  if (path === '/') return { ...seoHi.home, jsonLd: websiteLd('hi') }
  if (path === '/products') return seoHi.products
  if (path === '/contact') return seoHi.contact
  if (path === '/greens/mokari-gobindbhog-rice') return { ...seoHi.rice, jsonLd: riceLd('hi') }
  throw new Error(`no Hindi metadata for ${path}`)
}
for (const path of hindiPages) {
  const en = english.get(path)
  en.alternates = { en: path, hi: hindiPath(path) }
  pages.push({ ...hindiMeta(path), path: hindiPath(path), lang: 'hi', alternates: en.alternates })
}
const hreflang = (alt) =>
  alt
    ? [['en-IN', alt.en], ['hi-IN', alt.hi], ['x-default', alt.en]]
        .map(([l, p]) => `<link rel="alternate" hreflang="${l}" href="${company.domain}${p}" />`)
        .join('\n    ')
    : ''

const template = await readFile(join(DIST, 'index.html'), 'utf8')

const manifest = JSON.parse(await readFile(join(DIST, '.vite/manifest.json'), 'utf8'))
const hindiChunks = Object.entries(manifest)
  .filter(([src]) => src.startsWith('src/i18n/hi/text/'))
  .map(([, m]) => m.file)
if (hindiChunks.length !== 6) throw new Error('prerender-meta: Hindi text chunks not found in the build manifest')
// Only the small text chunks. The Devanagari font is not preloaded: on a slow
// phone it would compete with the app itself, and it swaps in when it arrives.
const hindiPreloads = hindiChunks.map((f) => `<link rel="modulepreload" href="/${f}" />`).join('\n    ')

const metaContent = (html, attr, name, value) =>
  html.replace(new RegExp(`(<meta\\s+${attr}="${name}"\\s+content=")[^"]*(")`), `$1${esc(value)}$2`)

const ldTag = (ld) =>
  [].concat(ld || []).map((x) => `<script type="application/ld+json" data-page="true">${JSON.stringify(x).replaceAll('<', '\\u003c')}</script>`).join('\n    ')

let written = 0
for (const page of pages) {
  if (page.path === '/') continue
  const title = fullTitle(page.title)
  const url = `${company.domain}${page.path}`
  const image = `${company.domain}${page.image || '/og.png'}`
  let html = template.replace(/<title>.*?<\/title>/s, `<title>${esc(title)}</title>`)
  // The hero stills are preloaded on the home page only, English or Hindi.
  if (page.path !== '/hi') html = html.replace(/\s*<link[^>]*data-home-only[^>]*>/g, '')
  if (page.lang === 'hi') {
    html = html.replace('<html lang="en-IN">', '<html lang="hi">')
    // Fetch the Hindi text and letters alongside the app, not after it.
    html = html.replace('</head>', `  ${hindiPreloads}\n  </head>`)
  }
  html = metaContent(html, 'name', 'description', page.description)
  html = metaContent(html, 'property', 'og:title', title)
  html = metaContent(html, 'property', 'og:description', page.description)
  html = metaContent(html, 'name', 'twitter:title', title)
  html = metaContent(html, 'name', 'twitter:description', page.description)
  html = metaContent(html, 'property', 'og:image', image)
  html = metaContent(html, 'name', 'twitter:image', image)
  html = html.replace(
    '</head>',
    `  <link rel="canonical" href="${url}" />\n    <meta property="og:url" content="${url}" />\n    <meta name="robots" content="${page.robots || 'index, follow'}" />\n    ${hreflang(page.alternates)}\n    ${ldTag(page.jsonLd)}\n  </head>`,
  )
  const dir = join(DIST, page.path.slice(1))
  await mkdir(dir, { recursive: true })
  await writeFile(join(dir, 'index.html'), html)
  written++
}

const indexable = pages.filter((p) => !(p.robots || '').includes('noindex'))
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${indexable
  .map((p) => {
    const alt = p.alternates
      ? [['en-IN', p.alternates.en], ['hi-IN', p.alternates.hi], ['x-default', p.alternates.en]]
          .map(([l, a]) => `\n    <xhtml:link rel="alternate" hreflang="${l}" href="${company.domain}${a}" />`)
          .join('')
      : ''
    return `  <url><loc>${company.domain}${p.path}</loc><priority>${PRIORITY[p.path] || '0.5'}</priority>${alt}</url>`
  })
  .join('\n')}
</urlset>
`
await writeFile(join(DIST, 'sitemap.xml'), sitemap)
// The build manifest was only needed here; it is not part of the site.
await rm(join(DIST, '.vite'), { recursive: true, force: true })

console.log(`prerender-meta: wrote ${written} route files and a sitemap of ${indexable.length} pages`)
