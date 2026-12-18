#!/usr/bin/env node
// ---------------------------------------------------------------------------
// Link-preview images (1200 x 630) for each product page: public/og/<id>.jpg.
// The product's first real screen when it has one, otherwise its name alone.
// Run after changing a product's name, category or first screen, in the
// Playwright image with the repo mounted at /app:
//   docker run --rm -v "$PWD":/app -w /app mcr.microsoft.com/playwright:v1.63.0-noble node scripts/og-images.mjs
// ---------------------------------------------------------------------------

import { readFile, mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { products } from '../src/data/products.js'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const TYPES = { woff2: 'font/woff2', webp: 'image/webp', png: 'image/png' }
// Inlined as data URLs: a page set from a string may not read local files.
const file = async (p) => `data:${TYPES[p.split('.').pop()]};base64,${(await readFile(join(ROOT, p))).toString('base64')}`

// screen key -> its largest file, read from src/lib/screens.js
const screensSrc = await readFile(join(ROOT, 'src/lib/screens.js'), 'utf8')
const imports = Object.fromEntries([...screensSrc.matchAll(/import (\w+) from '\.\.\/(assets\/[^']+)'/g)].map((m) => [m[1], `src/${m[2]}`]))
const largest = Object.fromEntries([...screensSrc.matchAll(/^\s+(\w+): \{[^}]*?\bsrc: (\w+)/gm)].map((m) => [m[1], imports[m[2]]]))

const font = await file('node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2')
const inter = await file('node_modules/@fontsource/inter/files/inter-latin-400-normal.woff2')
const mark = await file('public/brand/kv-mark-white-100.webp')

const card = async (p) => {
  const shotPath = p.screens?.[0] && largest[p.screens[0].key]
  const shot = shotPath && (await file(shotPath))
  return `<!doctype html><html><head><style>
@font-face{font-family:A;src:url(${font});font-stretch:62% 125%}
@font-face{font-family:I;src:url(${inter})}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#050B08;color:#F2F4EC;font-family:I;position:relative;overflow:hidden}
.t{position:absolute;left:72px;top:72px;width:${shot ? 520 : 1000}px}
.m{display:flex;align-items:center;gap:14px;font:600 20px I;color:#BEE868}
.m img{height:40px}
h1{font:500 ${shot ? 86 : 120}px/0.95 A;font-stretch:112%;margin-top:150px;letter-spacing:-1px}
p{font-size:28px;line-height:1.3;color:#B4C1AE;margin-top:24px}
.u{position:absolute;left:72px;bottom:56px;font-size:22px;color:#BEE868}
.s{position:absolute;left:650px;top:72px;width:620px;height:486px;border-radius:18px;overflow:hidden;border:1px solid #26342B}
.s img{width:100%;height:100%;object-fit:cover;object-position:left top}
.bar{position:absolute;left:0;right:0;bottom:0;height:8px;background:#BEE868}
</style></head><body>
<div class="t"><div class="m"><img src="${mark}">KVI Tech product</div><h1>${p.name}</h1><p>${p.category}</p></div>
${shot ? `<div class="s"><img src="${shot}"></div>` : ''}
<div class="u">kvinnovations.in/products/${p.id}</div><div class="bar"></div>
</body></html>`
}

await mkdir(join(ROOT, 'public/og'), { recursive: true })
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
for (const p of products) {
  await page.setContent(await card(p), { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: join(ROOT, `public/og/${p.id}.jpg`), type: 'jpeg', quality: 86 })
  console.log('og', p.id)
}
await browser.close()
