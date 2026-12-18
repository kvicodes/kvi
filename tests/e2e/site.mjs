// ---------------------------------------------------------------------------
// Local acceptance suite for the KVI website (Playwright library, headless
// Chromium). Deterministic: every request to another host is answered with an
// empty stub, so results never depend on the live product sites being
// reachable. Fonts and media are self-hosted. External product links are
// checked for their href only, never fetched.
//
//   npm run build && npm run test:e2e            # serves dist/ via vite preview
//   BASE_URL=http://127.0.0.1:18080 npm run test:e2e   # e.g. a Docker build
//
// First run on a new machine: `npx playwright install chromium`.
// Exit code is non-zero on any failure.
// ---------------------------------------------------------------------------

import { spawn } from 'node:child_process'
import { chromium } from 'playwright'
import { allProducts } from '../../src/data/products.js'
import { company } from '../../src/data/company.js'
import { caseStudies, workPath } from '../../src/data/work/index.js'
import { diaries, diaryPath, hasDiary } from '../../src/data/diary/index.js'
import { numbers } from '../../src/data/numbers.js'
import { hindiPages, hindiPath } from '../../src/lib/locale.js'
import workExample from '../../src/data/work/_example.js'
import { infraProjects } from '../../src/data/infraProjects.js'

const SOCIAL = company.social.map((x) => x.href)

const PREVIEW_PORT = 4317
let BASE = process.env.BASE_URL
let preview

const ROUTES = [
  '/', '/about', '/greens', '/greens/mokari-gobindbhog-rice', '/infra', '/tech', '/projects', '/products',
  '/products/farmgrid', '/products/dinegrid', '/products/billgrid', '/products/campusgrid',
  '/products/bhattagrid', '/products/contractoros', '/products/buildgrid', '/innovation', '/insights', '/contact',
  '/privacy', '/terms', '/credits',
  // Proof pages join once they hold published entries.
  ...(caseStudies.length ? ['/work', ...caseStudies.map(workPath)] : []),
  ...Object.keys(diaries).filter(hasDiary).map(diaryPath),
]
// Hindi versions of some pages (src/lib/locale.js).
const HINDI = hindiPages.map(hindiPath)
ROUTES.push(...HINDI)
const NOT_FOUND = ['/products/famgrid', '/products/athletixgrid', '/does-not-exist']
const KNOWN = new Set(ROUTES)
const VIEWPORTS = {
  desktop: { viewport: { width: 1440, height: 900 } },
  mobile: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
}
// The site loads nothing from third parties (the Privacy page says so).
const ALLOWED_THIRD_PARTY = new Set()
// Photo credits link to licences and sources (see /credits).
const CREDIT_LINK = /^https:\/\/(commons\.wikimedia\.org\/wiki\/File:|creativecommons\.org\/(licenses|publicdomain)\/|mixkit\.co\/free-stock-video\/|dataspace\.copernicus\.eu\/|sentinels\.copernicus\.eu\/|www\.openstreetmap\.org\/copyright|power\.larc\.nasa\.gov\/)/
const LIVE_PRODUCT_LINKS = ['farmgrid', 'dinegrid', 'billgrid', 'campusgrid', 'bhattagrid', 'contractoros', 'buildgrid']
  .map((p) => `https://${p}.kvinnovations.in/`)
// Unverified claims that must not appear on the site (see docs/content-claims.md).
// Published files (public/downloads/): every download link must be one of these.
const DOWNLOADS = allProducts.filter((p) => p.desktopApp).map((p) => p.desktopApp)
const FORBIDDEN_TEXT = [/Mokari Premium/i, /Mokari brand/i, /\bModi\b/, /Ayodhya/i, /Ram Lalla/i, /KV Infra/, /AgroTech/, /verified carbon/i, /certified/i, /Pvt\.? Ltd/i]

const results = []
const fail = (msg) => results.push(`FAIL ${msg}`)
const ok = (msg) => results.push(`ok   ${msg}`)
const check = (cond, good, bad) => (cond ? ok(good) : fail(bad))
const thirdPartyHosts = new Set()
const downloadLinks = new Set()

async function startPreview() {
  preview = spawn('npx', ['vite', 'preview', '--port', String(PREVIEW_PORT), '--strictPort'], {
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  BASE = `http://localhost:${PREVIEW_PORT}`
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(BASE)).ok) return
    } catch {
      // not up yet
    }
    await new Promise((r) => setTimeout(r, 250))
  }
  throw new Error('vite preview did not start (did you run `npm run build`?)')
}

async function newContext(browser, opts) {
  const ctx = await browser.newContext(opts)
  const origin = new URL(BASE).host
  await ctx.route('**/*', (route) => {
    const url = new URL(route.request().url())
    if (url.host === origin || url.protocol === 'data:') return route.continue()
    thirdPartyHosts.add(url.host)
    return route.fulfill({ status: 200, contentType: 'application/octet-stream', body: '' })
  })
  return ctx
}

function watch(page) {
  const errors = []
  page.on('console', (m) => m.type() === 'error' && errors.push(`console: ${m.text()}`))
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))
  page.on('requestfailed', (r) => errors.push(`requestfailed: ${r.url()} ${r.failure()?.errorText}`))
  page.on('response', (r) => r.status() >= 400 && errors.push(`http ${r.status()}: ${r.url()}`))
  return errors
}

// Per-page structural, link, content and accessibility checks.
const inspect = () => {
  const name = (el) =>
    (el.getAttribute('aria-label') || el.textContent || el.getAttribute('title') || '').trim() ||
    [...el.querySelectorAll('[aria-label]')].map((n) => n.getAttribute('aria-label')).join(' ')
  return {
    path: location.pathname,
    title: document.title,
    description: document.querySelector('meta[name=description]')?.content,
    canonical: document.querySelector('link[rel=canonical]')?.href,
    robots: document.querySelector('meta[name=robots]')?.content,
    lang: document.documentElement.lang,
    h1: [...document.querySelectorAll('h1')].map((h) => h.textContent.trim().replace(/\s+/g, ' ')),
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    links: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
    text: document.body.innerText,
    a11y: [
      ...[...document.querySelectorAll('img:not([alt])')].map((el) => `img without alt: ${el.src}`),
      ...[...document.querySelectorAll('svg')]
        .filter((el) => el.getAttribute('aria-hidden') !== 'true' && !el.closest('[aria-hidden="true"]'))
        .filter((el) => !(el.getAttribute('role') === 'img' && (el.getAttribute('aria-label') || el.querySelector('title'))))
        .map((el) => `svg neither hidden nor labelled: ${el.outerHTML.slice(0, 80)}`),
      ...[...document.querySelectorAll('a[href], button')]
        .filter((el) => !name(el))
        .map((el) => `unnamed ${el.tagName.toLowerCase()}: ${el.outerHTML.slice(0, 80)}`),
      ...[...document.querySelectorAll('input, select, textarea')]
        .filter((el) => !(el.id && document.querySelector(`label[for="${el.id}"]`)) && !el.getAttribute('aria-label'))
        .map((el) => `unlabelled field: ${el.outerHTML.slice(0, 80)}`),
      ...headingJumps(),
      ...lowContrast(),
      ...smallTargets(),
    ],
  }

  // Headings never skip a level going down (h2 -> h4).
  function headingJumps() {
    const out = []
    let last = 0
    for (const h of document.querySelectorAll('main h1, main h2, main h3, main h4, main h5, main h6')) {
      const n = +h.tagName[1]
      if (last && n > last + 1) out.push(`heading jumps h${last} -> h${n}: ${h.textContent.trim().slice(0, 40)}`)
      last = n
    }
    return out
  }

  // WCAG AA text contrast against the nearest solid background. Text over a
  // photo, film or canvas is skipped (checked by eye; it sits on a scrim).
  function lowContrast() {
    const rgba = (s) => (s.match(/[\d.]+/g) || []).map(Number)
    const lum = ([r, g, b]) => {
      const c = [r, g, b].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 })
      return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
    }
    const blend = (fg, bg) => { const a = fg[3] ?? 1; return [0, 1, 2].map((i) => fg[i] * a + bg[i] * (1 - a)) }
    const media = [...document.querySelectorAll('img, video, canvas, picture')].filter((m) => m.getBoundingClientRect().width > 200)
    const overMedia = (r) => media.some((m) => { const b = m.getBoundingClientRect(); return r.left < b.right && r.right > b.left && r.top < b.bottom && r.bottom > b.top })
    const out = []
    const seen = new Set()
    const walker = document.createTreeWalker(document.querySelector('main') || document.body, NodeFilter.SHOW_TEXT)
    while (walker.nextNode()) {
      const t = walker.currentNode
      if (!t.textContent.trim()) continue
      const el = t.parentElement
      if (seen.has(el)) continue
      seen.add(el)
      const cs = getComputedStyle(el)
      if (cs.visibility === 'hidden' || +cs.opacity === 0 || el.closest('[aria-hidden="true"], .sr-only, svg')) continue
      const r = el.getBoundingClientRect()
      if (!r.width || !r.height) continue
      let bg = null
      let image = false
      for (let n = el; n; n = n.parentElement) {
        const s = getComputedStyle(n)
        if (s.backgroundImage !== 'none') { image = true; break }
        const c = rgba(s.backgroundColor)
        if (c.length >= 3 && (c[3] ?? 1) > 0.9) { bg = c; break }
      }
      if (image || !bg) continue
      // Positioned text laid over a photo or the 3D map.
      let positioned = false
      for (let n = el; n && n !== document.body; n = n.parentElement) if (['absolute', 'fixed'].includes(getComputedStyle(n).position)) { positioned = true; break }
      if (positioned && overMedia(r)) continue
      if (el.closest('.farm-scene, .valley, [data-over-media]')) continue
      const fg = blend(rgba(cs.color), bg)
      const [a, b] = [lum(fg), lum(bg)].sort((x, y) => y - x)
      const ratio = (a + 0.05) / (b + 0.05)
      const size = parseFloat(cs.fontSize)
      const large = size >= 24 || (size >= 18.66 && +cs.fontWeight >= 700)
      if (ratio < (large ? 3 : 4.5)) out.push(`contrast ${ratio.toFixed(2)} on "${t.textContent.trim().slice(0, 30)}" (${cs.color} on rgb(${bg.slice(0, 3).join(',')}))`)
    }
    return out
  }

  // Buttons and stand-alone links are at least 44 px tall (inline text links
  // inside a sentence are exempt, as WCAG 2.5.8 allows).
  function smallTargets() {
    const out = []
    for (const el of document.querySelectorAll('main button, main .btn, main [role=button], header button, header .btn')) {
      const r = el.getBoundingClientRect()
      if (r.width && r.height < 43.5) out.push(`target ${Math.round(r.width)}x${Math.round(r.height)}: ${el.textContent.trim().slice(0, 30)}`)
    }
    return out
  }
}

async function routeChecks(browser) {
  const internal = new Set()
  const external = new Set()
  const titles = new Map()
  for (const [vp, opts] of Object.entries(VIEWPORTS)) {
    const ctx = await newContext(browser, opts)
    for (const route of [...ROUTES, ...NOT_FOUND]) {
      const page = await ctx.newPage()
      const errors = watch(page)
      const res = await page.goto(BASE + route, { waitUntil: 'networkidle' })
      const info = await page.evaluate(inspect)
      const tag = `[${vp}] ${route}`
      if (res.status() !== 200) fail(`${tag} HTTP ${res.status()}`)
      if (info.path !== route) fail(`${tag} redirected to ${info.path}`)
      if (errors.length) fail(`${tag} ${errors.join(' | ')}`)
      if (info.overflow > 0) fail(`${tag} horizontal overflow ${info.overflow}px`)
      if (info.h1.length !== 1) fail(`${tag} expected one h1, found ${info.h1.length}`)
      const wantLang = /^\/hi(\/|$)/.test(route) ? 'hi' : 'en-IN'
      if (info.lang !== wantLang) fail(`${tag} html lang=${info.lang}, want ${wantLang}`)
      if (info.a11y.length) fail(`${tag} accessibility: ${info.a11y.join(' | ')}`)
      for (const re of FORBIDDEN_TEXT) if (re.test(info.text)) fail(`${tag} contains forbidden text ${re}`)
      const unlisted = info.links.filter((h) => /athletixgrid|famgrid/i.test(h))
      if (unlisted.length) fail(`${tag} links to an unlisted product or page: ${unlisted.join(', ')}`)
      for (const h of info.links) {
        if (h.startsWith('/downloads/')) downloadLinks.add(h)
        else if (h.startsWith('/')) internal.add(h)
        else if (/^https?:/.test(h)) external.add(h)
      }
      if (NOT_FOUND.includes(route)) {
        if (!/not found/i.test(info.title) || info.robots !== 'noindex') fail(`${tag} should be a noindex 404 (${info.title}, ${info.robots})`)
      } else if (vp === 'desktop') {
        const want = `https://kvinnovations.in${route === '/' ? '/' : route}`
        if (info.canonical !== want) fail(`${tag} canonical ${info.canonical} != ${want}`)
        if (!info.description || info.description.length < 50) fail(`${tag} weak meta description`)
        if (info.robots !== (['/insights', '/credits'].includes(route) ? 'noindex, follow' : 'index, follow')) fail(`${tag} robots=${info.robots}`)
        if (titles.has(info.title)) fail(`${tag} duplicate title with ${titles.get(info.title)}`)
        titles.set(info.title, route)
      }
      await page.close()
    }
    await ctx.close()
  }
  ok(`${ROUTES.length + NOT_FOUND.length} routes x ${Object.keys(VIEWPORTS).length} viewports loaded`)

  for (const h of [...internal].sort()) {
    const path = h.split(/[?#]/)[0] || '/'
    if (!KNOWN.has(path)) fail(`internal link to unknown route: ${h}`)
  }
  ok(`${internal.size} distinct internal link targets resolve to known routes`)
  const missing = LIVE_PRODUCT_LINKS.filter((u) => !external.has(u))
  check(missing.length === 0, `all ${LIVE_PRODUCT_LINKS.length} live product sites are linked (hrefs only, not fetched)`, `missing product links: ${missing.join(', ')}`)
  const unexpected = [...external].filter((u) => !LIVE_PRODUCT_LINKS.includes(u) && !u.startsWith('https://wa.me/') && !CREDIT_LINK.test(u) && !SOCIAL.includes(u))
  check(unexpected.length === 0, 'no other external links', `unexpected external links: ${unexpected.join(', ')}`)
}

// Download links point at real, complete files (fetched over HTTP, not via a click).
async function downloadChecks(browser) {
  const ctx = await newContext(browser, VIEWPORTS.desktop)
  for (const d of DOWNLOADS) {
    check(downloadLinks.has(d.href), `${d.name} ${d.version} download is linked (${d.href})`, `${d.href} is not linked from any page`)
    const res = await ctx.request.get(BASE + d.href)
    const body = await res.body()
    const type = res.headers()['content-type'] || ''
    check(
      res.status() === 200 && body.length === d.bytes && body.subarray(0, 4).toString('latin1') === 'PK\x03\x04' && /zip/.test(type),
      `${d.href} serves the ${d.bytes}-byte ZIP (${type})`,
      `${d.href}: HTTP ${res.status()}, ${body.length} bytes, type ${type}`,
    )
  }
  const unknown = [...downloadLinks].filter((h) => !DOWNLOADS.some((d) => d.href === h))
  check(unknown.length === 0, 'every download link is a published file', `unpublished download links: ${unknown.join(', ')}`)
  if (process.env.BASE_URL) {
    // nginx only (vite preview has no /downloads/ rules): attachment, no SPA fallback, no listing.
    const res = await ctx.request.get(BASE + DOWNLOADS[0].href)
    check(/attachment/.test(res.headers()['content-disposition'] || ''), 'downloads are sent as attachments', 'missing Content-Disposition: attachment')
    const missing = await ctx.request.get(`${BASE}/downloads/does-not-exist.zip`)
    const listing = await ctx.request.get(`${BASE}/downloads/`)
    check(missing.status() === 404 && listing.status() === 404, 'missing downloads and /downloads/ return 404 (no SPA fallback, no listing)', `missing=${missing.status()} listing=${listing.status()}`)
  }
  await ctx.close()
}

async function interactionChecks(browser) {
  const ctx = await newContext(browser, VIEWPORTS.desktop)
  const page = await ctx.newPage()

  await page.goto(BASE + '/farms', { waitUntil: 'networkidle' })
  check(new URL(page.url()).pathname === '/greens', '/farms -> /greens', `/farms ended at ${page.url()}`)

  await page.goto(BASE + '/businesses', { waitUntil: 'networkidle' })
  check(new URL(page.url()).pathname === '/about', '/businesses -> /about', `/businesses ended at ${page.url()}`)

  await page.goto(BASE + '/', { waitUntil: 'networkidle' })
  const primary = page.getByRole('navigation', { name: 'Primary' })
  const navItems = (await primary.locator('a, button').allTextContents()).map((t) => t.trim())
  const wantNav = ['Our farm', 'How we work', 'Products', 'Projects', 'Insights', 'Talk to us']
  check(wantNav.length === navItems.length && wantNav.every((n, i) => navItems[i] === n), 'primary nav lists the farm-first sections in order', `primary nav: ${navItems.join(' / ')}`)
  const navHrefs = await primary.locator('a').evaluateAll((els) => els.map((a) => a.getAttribute('href')))
  check(navHrefs.join(' ') === '/greens /#model /products /projects /insights /contact', 'primary nav links go to the right pages', `primary nav hrefs: ${navHrefs.join(' ')}`)

  // Every briefed homepage headline, in order.
  const headings = (await page.locator('main h2').allTextContents()).map((t) => t.toLowerCase())
  const wanted = ['farm first. everything else grows from it.', 'a year in kaimur.', ...(numbers.length ? ['kvi in numbers'] : []), 'our farm, in kaimur.', 'mokari gobindbhog rice', 'tested on our ground first.', 'work under way.', 'have land, a farm or an operation to plan?']
  check(wanted.length === headings.length && wanted.every((w, i) => headings[i] === w), 'homepage sections appear in the briefed order', `homepage h2s: ${headings.join(' / ')}`)
  const h1 = (await page.locator('main h1').innerText()).replace(/\s+/g, ' ').trim()
  check(h1 === 'It starts on the farm.', 'homepage H1 is "It starts on the farm."', `homepage h1: ${h1}`)

  // Model: Grow, Build, Run, Offer, in the Greens -> Infra -> Tech order.
  const model = await page.locator('#model ol a').evaluateAll((els) => els.map((a) => a.getAttribute('href')))
  check(model.join(' ') === '/greens /infra /tech /products', 'model columns link Greens, Infra, Tech, then products', `model links: ${model.join(' ')}`)

  await page.getByRole('link', { name: 'See how we work' }).click()
  await page.waitForTimeout(1400)
  const inView = await page.evaluate(() => {
    const r = document.getElementById('model')?.getBoundingClientRect()
    return Boolean(r) && r.top < innerHeight && r.bottom > 0
  })
  check(inView, 'hero "See how we work" scrolls to #model', '#model not in view after hero CTA')

  // KVI Tech band: FarmGrid featured, the rest linked to their pages.
  const techLinks = await page.locator('section[aria-labelledby="tech-title"] a').evaluateAll((els) => els.map((a) => a.getAttribute('href')))
  const wantTech = ['https://farmgrid.kvinnovations.in/', '/products/farmgrid', '/products/dinegrid', '/products/billgrid', '/products/campusgrid', '/products/bhattagrid', '/products/contractoros', '/products/buildgrid']
  check(wantTech.every((h) => techLinks.includes(h)), 'KVI Tech band links FarmGrid and every product', `tech band links: ${techLinks.join(' ')}`)

  // Work under way: existing project statuses, unchanged.
  const work = await page.locator('section[aria-labelledby="work-title"] li').allInnerTexts()
  const statusOk = [/Kaimur Farms - Madurna[\s\S]*In Development/, /Kaimur Farms - Dhangarha[\s\S]*In Development/, /Kaimur Farms - Kamta[\s\S]*In Development/, /Kaimur Farms - Betari[\s\S]*In Development/, /Mokari Gobindbhog Rice[\s\S]*In Development/, /FarmGrid[\s\S]*Operational/, /Partner farm development model[\s\S]*In Development/, /Integrated farm infrastructure practice[\s\S]*In Development/]
    .every((re, i) => re.test(work[i] || ''))
  check(work.length === 8 && statusOk, 'work under way shows all four Kaimur Farms farms and four more projects with their recorded statuses', `work rows: ${work.join(' | ')}`)

  // Mokari Gobindbhog Rice facts.
  await page.goto(BASE + '/greens', { waitUntil: 'networkidle' })
  const panel = await page.locator('#agri-products').innerText()
  const facts = [
    /Mokari Gobindbhog Rice/i.test(panel),
    /KVI Greens/.test(panel),
    /500 g/.test(panel) && /1 kg/.test(panel),
    /Pre-launch/i.test(panel) && /Not yet on sale/.test(panel),
  ]
  check(facts.every(Boolean), '/greens Mokari Gobindbhog Rice panel: KVI Greens product, 500 g / 1 kg, pre-launch', `Mokari panel checks ${facts}: ${panel.slice(0, 200)}`)
  await page.getByRole('link', { name: 'Register interest' }).click()
  await page.waitForURL(/\/contact/)
  const prefill = [await page.locator('#cf-type').inputValue(), await page.locator('#cf-message').inputValue()]
  check(prefill[0] === 'product-partnership' && prefill[1].includes('Mokari Gobindbhog Rice'), `register-interest CTA preselects product partnerships + "${prefill[1]}"`, `register-interest prefill: ${prefill}`)

  // Old enquiry links keep working.
  await page.goto(BASE + '/contact?enquiry=distribution', { waitUntil: 'networkidle' })
  check((await page.locator('#cf-type').inputValue()) === 'product-partnership', 'legacy enquiry value maps to a current one', 'legacy enquiry value not mapped')

  // Projects: every entry has a status; filter narrows the list.
  await page.goto(BASE + '/projects', { waitUntil: 'networkidle' })
  const before = await page.locator('main article').count()
  await page.getByRole('button', { name: 'KVI Tech' }).click()
  const after = await page.locator('main article').count()
  check(before === 10 && after === 2, 'projects filter narrows 10 entries to 2 for KVI Tech', `projects filter ${before} -> ${after}`)

  // Portfolio: BuildGrid has a product page; FamGrid is not shown anywhere.
  await page.goto(BASE + '/tech', { waitUntil: 'networkidle' })
  const tech = await page.locator('#portfolio').innerText()
  const portfolioLinks = await page.locator('#portfolio a').evaluateAll((as) => as.map((a) => a.getAttribute('href')))
  check(/BuildGrid/.test(tech) && portfolioLinks.includes('/products/buildgrid'), 'BuildGrid links to its product page', 'BuildGrid product page link missing')
  check(!/FamGrid/i.test(tech) && !portfolioLinks.some((h) => /famgrid/i.test(h)), 'FamGrid is not on the site', 'FamGrid still appears in the portfolio')
  check(/AthletixGrid/.test(tech) && /In development/.test(tech) && !/athletixgrid\.kvinnovations/.test(await page.content()), 'AthletixGrid is named as In development, with no invented link', 'AthletixGrid missing, mislabelled or linked')

  // Static per-route metadata for crawlers without JS (skipped if a host does not serve it).
  for (const [route, want] of [['/greens', 'KVI Greens'], ['/products/farmgrid', 'FarmGrid']]) {
    const html = await (await fetch(`${BASE}${route}/index.html`)).text()
    check(html.includes(`<title>${want}`) && html.includes(`rel="canonical" href="https://kvinnovations.in${route}"`), `${route} has static title and canonical`, `${route} static metadata missing`)
  }

  // Privacy text must match the deployed delivery mode and third parties.
  await page.goto(BASE + '/privacy', { waitUntil: 'networkidle' })
  const privacy = await page.locator('main').innerText()
  if (!/Google/.test(privacy) && /access logs/.test(privacy) && /KV Innovations/.test(privacy)) {
    ok('privacy notice covers access logs and the legal name, and no third-party fonts')
  } else fail('privacy notice is missing a disclosure')

  await ctx.close()
}

async function widthChecks(browser) {
  const widths = [360, 390, 430, 768, 1024, 1440, 1920]
  for (const width of widths) {
    const ctx = await newContext(browser, { viewport: { width, height: 900 } })
    const page = await ctx.newPage()
    for (const route of ROUTES) {
      await page.goto(BASE + route, { waitUntil: 'load' })
      await page.waitForTimeout(60)
      const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
      if (over > 0) fail(`[${width}px] ${route} horizontal overflow ${over}px`)
    }
    await ctx.close()
  }
  ok(`${ROUTES.length} routes have no horizontal overflow at ${widths.join(', ')}px`)
}

async function contactChecks(browser, vp) {
  const ctx = await newContext(browser, VIEWPORTS[vp])
  const page = await ctx.newPage()
  const errors = watch(page)
  await page.goto(BASE + '/contact?enquiry=technology&product=farmgrid#enquiry', { waitUntil: 'networkidle' })
  const tag = `[${vp}] contact`
  const type = await page.locator('#cf-type').inputValue()
  const msg = await page.locator('#cf-message').inputValue()
  check(type === 'technology' && msg.includes('FarmGrid'), `${tag} deep link preselects type and product`, `${tag} prefill type=${type} msg=${msg}`)

  const form = page.getByRole('form', { name: 'Enquiry form' })
  const note = await form.locator('p').last().innerText()
  if (/email app/.test(note)) ok(`${tag} explains before sending that an email draft opens`)
  else fail(`${tag} delivery note: ${note}`)

  await page.locator('#cf-message').fill('')
  await form.getByRole('button', { name: /Send enquiry/ }).click()
  const errs = await page.locator('[id^=cf-][id$=-err]').allTextContents()
  check(errs.length === 3, `${tag} empty submit flags name, email and message`, `${tag} validation errors: ${errs}`)
  await page.locator('#cf-name').fill('Acceptance Test')
  await page.locator('#cf-email').fill('not-an-email')
  await page.locator('#cf-phone').fill('+91 90000 00000')
  await page.locator('#cf-org').fill('Test Farm')
  await page.locator('#cf-message').fill('Testing the enquiry form flow.')
  await form.getByRole('button', { name: /Send enquiry/ }).click()
  if (/valid email/.test(await page.locator('#cf-email-err').innerText().catch(() => ''))) ok(`${tag} invalid email rejected`)
  else fail(`${tag} invalid email accepted`)
  await page.locator('#cf-email').fill('test@example.com')
  await form.getByRole('button', { name: /Send enquiry/ }).click()

  const status = await page.locator('[role=status]').innerText()
  const open = page.getByRole('link', { name: 'Open in email app' })
  const href = (await open.getAttribute('href')) || ''
  const [, query = ''] = href.split('?')
  const params = new URLSearchParams(query)
  const body = params.get('body') || ''
  const good =
    /One more step/.test(status) && !/has been sent/i.test(status) &&
    href.startsWith('mailto:kaimurvalleyinnovations@gmail.com?') &&
    params.get('subject') === '[Technology solutions] Website enquiry from Acceptance Test' &&
    ['Name: Acceptance Test', 'Email: test@example.com', 'Phone: +91 90000 00000', 'Organisation / farm: Test Farm', 'Testing the enquiry form flow.']
      .every((line) => body.includes(line))
  check(good, `${tag} mailto fallback: correct recipient, subject and body; no "sent" claim`, `${tag} done state: ${status} | ${href}`)

  const box = await open.boundingBox()
  const width = VIEWPORTS[vp].viewport.width
  check(Boolean(box) && box.x >= 0 && box.x + box.width <= width, `${tag} "Open in email app" fully on screen`, `${tag} button off screen ${JSON.stringify(box)}`)
  if (errors.length) fail(`${tag} ${errors.join(' | ')}`)
  await ctx.close()
}

// Product pages: demo on WhatsApp first, the product's own site second, and a
// placeholder (never an empty gallery) when there are no screens.
async function productChecks(browser) {
  const ctx = await newContext(browser, VIEWPORTS.desktop)
  const page = await ctx.newPage()
  const bad = []
  for (const p of allProducts.filter((x) => x.listed && x.page !== false)) {
    await page.goto(`${BASE}/products/${p.id}`, { waitUntil: 'networkidle' })
    const demo = page.getByRole('link', { name: new RegExp(`Book a demo of ${p.name} on WhatsApp`) })
    const href = (await demo.count()) ? await demo.first().getAttribute('href') : ''
    const url = href ? new URL(href) : null
    const text = url?.searchParams.get('text') || ''
    if (!url || url.origin + url.pathname !== 'https://wa.me/918755948184' || !text.includes(p.name)) bad.push(`${p.id} demo link ${href}`)
    const open = page.getByRole('link', { name: new RegExp(`Open ${p.name}`) })
    if ((await open.count()) === 0 || (await open.first().getAttribute('href')) !== p.url) bad.push(`${p.id} open link`)
    const shots = await page.locator('#screens-title').count()
    const imgs = await page.locator('section[aria-labelledby=screens-title] img').count()
    if (!shots || (p.screens?.length ? imgs === 0 : imgs !== 0)) bad.push(`${p.id} screens/placeholder`)
    if (p.features.length < 4 || p.features.length > 6) bad.push(`${p.id} has ${p.features.length} features`)
  }
  check(bad.length === 0, 'every product page books a demo on WhatsApp (918755948184, message names the product), opens the product, and shows screens or a placeholder', `product pages: ${bad.join('; ')}`)
  await ctx.close()
}

// Keyboard: the skip link comes first and works, and every focus stop is visible.
async function keyboardChecks(browser) {
  const bad = []
  for (const path of ['/', '/products/dinegrid', '/greens/mokari-gobindbhog-rice', '/contact']) {
    const ctx = await newContext(browser, VIEWPORTS.desktop)
    const page = await ctx.newPage()
    await page.goto(BASE + path, { waitUntil: 'networkidle' })
    await page.keyboard.press('Tab')
    const first = await page.evaluate(() => ({ text: document.activeElement.textContent.trim(), href: document.activeElement.getAttribute('href') }))
    if (!/skip/i.test(first.text)) bad.push(`${path} first Tab lands on "${first.text}"`)
    await page.keyboard.press('Enter')
    const inMain = await page.evaluate(() => !!document.activeElement.closest('main') || document.activeElement.id === document.querySelector('main')?.id)
    if (!inMain) bad.push(`${path} skip link does not move focus to main`)
    for (let i = 0; i < 30; i++) {
      await page.keyboard.press('Tab')
      const f = await page.evaluate(() => {
        const el = document.activeElement
        if (!el || el === document.body) return null
        // Focus inside a film's native controls: the browser draws that ring.
        if (el.tagName === 'VIDEO' && !el.matches(':focus')) return null
        const target = el.matches('input[type=radio]') ? el.nextElementSibling : el
        const s = getComputedStyle(target)
        const ring = (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none'
        return { ring, what: `${el.tagName.toLowerCase()} "${(el.textContent || el.value || '').trim().slice(0, 30)}"` }
      })
      if (f && !f.ring) bad.push(`${path} no focus ring on ${f.what}`)
    }
    await ctx.close()
  }
  check(bad.length === 0, 'keyboard: skip link first and working; every focus stop shows a ring (home, product, rice, contact)', `keyboard: ${[...new Set(bad)].join('; ')}`)
}

// Hindi: mostly Devanagari text, hreflang both ways, links stay in Hindi
// where a Hindi page exists, and the switch goes to the same page.
async function hindiChecks(browser) {
  const bad = []
  const ctx = await newContext(browser, VIEWPORTS.mobile)
  const page = await ctx.newPage()
  for (const path of HINDI) {
    await page.goto(BASE + path, { waitUntil: 'networkidle' })
    const r = await page.evaluate(() => {
      const text = document.querySelector('main').innerText
      const deva = (text.match(/[\u0900-\u097F]/g) || []).length
      const latin = (text.match(/[A-Za-z]/g) || []).length
      const alt = [...document.querySelectorAll('link[rel=alternate][hreflang]')].map((l) => `${l.hreflang}=${new URL(l.href).pathname}`)
      const links = [...document.querySelectorAll('main a[href^="/"]')].map((a) => a.getAttribute('href'))
      const sw = document.querySelector('header [data-lang-switch]')?.getAttribute('href')
      return { share: deva / Math.max(1, deva + latin), alt, links, sw }
    })
    const en = path.replace(/^\/hi/, '') || '/'
    if (r.share < 0.6) bad.push(`${path} only ${Math.round(r.share * 100)}% Devanagari`)
    if (!r.alt.includes(`hi-IN=${path}`) || !r.alt.includes(`en-IN=${en}`)) bad.push(`${path} hreflang ${r.alt.join(' ')}`)
    if (r.sw?.split(/[?#]/)[0] !== en) bad.push(`${path} switch goes to ${r.sw}`)
    const leaked = r.links.filter((h) => !h.startsWith('/hi') && hindiPages.includes(h.split(/[?#]/)[0] || '/'))
    if (leaked.length) bad.push(`${path} links to English ${[...new Set(leaked)].join(', ')}`)
  }
  await page.goto(BASE + '/products/dinegrid', { waitUntil: 'networkidle' })
  if ((await page.locator('header [data-lang-switch]').first().getAttribute('href')) !== '/hi/products/dinegrid') bad.push('English switch does not go to the Hindi page')
  await page.goto(BASE + '/about', { waitUntil: 'networkidle' })
  if ((await page.locator('header [data-lang-switch]').first().getAttribute('href')) !== '/hi') bad.push('switch on a page without Hindi should go to /hi')
  await page.goto(BASE + '/hi/products/dinegrid', { waitUntil: 'networkidle' })
  const demo = new URL(await page.locator('a[href^="https://wa.me/"]').first().getAttribute('href'))
  if (demo.pathname !== '/918755948184' || !/DineGrid/.test(demo.searchParams.get('text'))) bad.push(`Hindi demo link ${demo}`)
  const html = await (await fetch(BASE + '/hi/products/dinegrid')).text()
  if (!/<html lang="hi">/.test(html) || !/hreflang="en-IN" href="https:\/\/kvinnovations.in\/products\/dinegrid"/.test(html)) bad.push('prerendered Hindi page lacks lang or hreflang')
  const sitemap = await (await fetch(BASE + '/sitemap.xml')).text()
  if (!/<loc>https:\/\/kvinnovations.in\/hi<\/loc>/.test(sitemap) || !/xhtml:link rel="alternate" hreflang="hi-IN"/.test(sitemap)) bad.push('sitemap lacks Hindi pages or alternates')
  await ctx.close()
  check(bad.length === 0, `Hindi: ${HINDI.length} pages mostly in Devanagari, hreflang both ways, links and language switch stay paired, prerendered and in the sitemap`, `hindi: ${bad.join('; ')}`)
}

// Home "What brings you here?": four links to the right places.
async function audienceChecks(browser) {
  const want = ['/products/farmgrid', '/products', '/greens/mokari-gobindbhog-rice', '/contact?enquiry=general#enquiry']
  const bad = []
  for (const vp of ['desktop', 'mobile']) {
    const ctx = await newContext(browser, VIEWPORTS[vp])
    const page = await ctx.newPage()
    await page.goto(BASE + '/', { waitUntil: 'networkidle' })
    const nav = page.getByRole('navigation', { name: 'What brings you here?' })
    const hrefs = await nav.locator('a.audience-link').evaluateAll((els) => els.map((a) => a.getAttribute('href')))
    if (hrefs.join(' ') !== want.join(' ')) bad.push(`${vp} links ${hrefs.join(' ')}`)
    const boxes = await nav.locator('li').evaluateAll((els) => els.map((e) => e.getBoundingClientRect()).map((r) => Math.round(r.top)))
    const rows = new Set(boxes).size
    if ((vp === 'desktop' && rows !== 1) || (vp === 'mobile' && rows !== 2)) bad.push(`${vp} ${rows} rows`)
    await ctx.close()
  }
  check(bad.length === 0, 'home "What brings you here?" links farm, business, produce and work-with-us; one row on desktop, two on phones', `audience: ${bad.join('; ')}`)
}

// Proof sections stay hidden until they hold real, published entries.
async function proofChecks(browser) {
  const ctx = await newContext(browser, VIEWPORTS.desktop)
  const page = await ctx.newPage()
  const bad = []
  const hidden = ['/work/no-such-case', '/farms/nowhere/diary', ...(workExample.draft ? [`/work/${workExample.slug}`] : []), ...(caseStudies.length ? [] : ['/work']), ...Object.keys(diaries).filter((f) => !hasDiary(f)).map(diaryPath)]
  for (const path of hidden) {
    await page.goto(BASE + path, { waitUntil: 'networkidle' })
    const h1 = await page.locator('h1').first().textContent()
    if (!/not found|isn.t here|no page/i.test(h1 || '') && !(await page.locator('[data-not-found]').count())) bad.push(`${path} shows "${h1}"`)
  }
  await page.goto(BASE + '/', { waitUntil: 'networkidle' })
  if (!numbers.length && (await page.locator('#numbers-title').count())) bad.push('numbers strip shown while numbers.js is empty')
  if (!Object.keys(diaries).some(hasDiary) && (await page.locator('a[href*="/diary"]').count())) bad.push('diary link on home with no entries')
  await page.goto(BASE + '/infra', { waitUntil: 'networkidle' })
  if (!infraProjects.length && (await page.locator('#infra-projects-title').count())) bad.push('infra project list shown while empty')
  await page.goto(BASE + '/projects', { waitUntil: 'networkidle' })
  if (!caseStudies.length && (await page.locator('a[href="/work"]').count())) bad.push('case studies link with no case studies')
  const sitemap = await (await fetch(BASE + '/sitemap.xml')).text()
  if (/no-such-case|nowhere/.test(sitemap) || (!caseStudies.length && /\/work/.test(sitemap))) bad.push('sitemap lists hidden proof pages')
  check(bad.length === 0, 'proof sections (case studies, numbers, Infra projects, farm diaries) stay hidden and out of the sitemap while empty or draft', `proof: ${bad.join('; ')}`)
  await ctx.close()
}

// Rice: the pack chosen goes into the WhatsApp pre-order message.
async function riceChecks(browser) {
  const ctx = await newContext(browser, VIEWPORTS.mobile)
  const page = await ctx.newPage()
  const bad = []
  for (const path of ['/greens/mokari-gobindbhog-rice', '/']) {
    await page.goto(BASE + path, { waitUntil: 'networkidle' })
    const msg = async () => new URL(await page.getByRole('link', { name: /Pre-order the .* pack on WhatsApp/ }).first().getAttribute('href'))
    const first = await msg()
    await page.getByLabel('500 g').first().check()
    const second = await msg()
    if (first.origin + first.pathname !== 'https://wa.me/918755948184') bad.push(`${path} number ${first}`)
    if (!/1 kg pack/.test(first.searchParams.get('text')) || !/500 g pack/.test(second.searchParams.get('text'))) bad.push(`${path} message ${first.searchParams.get('text')} -> ${second.searchParams.get('text')}`)
  }
  const html = await (await fetch(BASE + '/greens/mokari-gobindbhog-rice')).text()
  if (!/"@type":"Product".*PreOrder/.test(html) || /"price"/.test(html)) bad.push('rice JSON-LD should be a Product with PreOrder offers and no price')
  check(bad.length === 0, 'rice pre-order: pack choice goes into the WhatsApp message (home and rice page); Product JSON-LD is PreOrder with no price', `rice: ${bad.join('; ')}`)
  await ctx.close()
}

// What crawlers see without JavaScript: the prerendered HTML of each route.
async function staticChecks() {
  const seen = { title: new Map(), description: new Map() }
  for (const route of ROUTES) {
    const html = await (await fetch(BASE + route)).text()
    const title = html.match(/<title>(.*?)<\/title>/s)?.[1]
    const description = html.match(/<meta\s+name="description"\s+content="([^"]*)"/)?.[1]
    for (const [k, v] of [['title', title], ['description', description]]) {
      if (!v) fail(`static ${route} has no ${k}`)
      else if (seen[k].has(v)) fail(`static ${route} repeats the ${k} of ${seen[k].get(v)}`)
      else seen[k].set(v, route)
    }
    const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map((m) => m[1])
    let parsed = []
    try {
      parsed = blocks.map((b) => JSON.parse(b))
    } catch (e) {
      fail(`static ${route} has JSON-LD that does not parse: ${e.message}`)
    }
    const orgs = parsed.filter((x) => [].concat(x['@type']).includes('Organization'))
    if (orgs.length !== 1) fail(`static ${route} has ${orgs.length} Organization JSON-LD nodes`)
    if (/^\/products\/./.test(route) && !parsed.some((x) => x['@type'] === 'SoftwareApplication')) fail(`static ${route} lacks SoftwareApplication JSON-LD`)
    if (!html.includes('kaimurvalleyinnovations@gmail.com') && !/<!--kvi:email-->/.test(html)) fail(`static ${route} lost the contact email`)
    if (html.includes('<!--kvi:')) fail(`static ${route} has an unfilled template marker`)
  }
  check(true, `${ROUTES.length} prerendered routes have unique titles and descriptions, valid JSON-LD and one Organization node`)
  const sitemap = await (await fetch(BASE + '/sitemap.xml')).text()
  const locs = [...sitemap.matchAll(/<loc>https:\/\/kvinnovations\.in([^<]*)<\/loc>/g)].map((m) => m[1])
  const indexable = ROUTES.filter((r) => !['/insights', '/credits'].includes(r))
  const missing = indexable.filter((r) => !locs.includes(r))
  const extra = locs.filter((l) => ['/insights', '/credits'].includes(l))
  check(missing.length === 0 && extra.length === 0, `sitemap lists all ${indexable.length} indexable routes and no noindex page`, `sitemap missing ${missing.join(', ')}; noindex listed ${extra.join(', ')}`)
}

async function mobileNavChecks(browser) {
  const ctx = await newContext(browser, VIEWPORTS.mobile)
  const page = await ctx.newPage()
  await page.goto(BASE + '/', { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: 'Open menu' }).click()
  const menu = page.locator('#mobile-menu')
  await menu.waitFor({ state: 'visible' })
  const locked = await page.evaluate(() => getComputedStyle(document.body).overflow)
  await menu.getByRole('link', { name: 'Projects' }).click()
  await page.waitForTimeout(600)
  const path = new URL(page.url()).pathname
  // Closed = aria-hidden + inert + opacity 0 (Playwright's isVisible ignores opacity).
  const closed = await menu.evaluate((el) => ({
    hidden: el.getAttribute('aria-hidden'),
    opacity: getComputedStyle(el).opacity,
    bodyOverflow: getComputedStyle(document.body).overflow,
  }))
  check(
    path === '/projects' && locked === 'hidden' && closed.hidden === 'true' && closed.opacity === '0' && closed.bodyOverflow !== 'hidden',
    'mobile menu opens (scroll locked), navigates, closes and unlocks scroll',
    `mobile menu path=${path} lockedWhileOpen=${locked} afterClose=${JSON.stringify(closed)}`,
  )
  await ctx.close()
}

try {
  if (!BASE) await startPreview()
  const browser = await chromium.launch()
  await routeChecks(browser)
  await downloadChecks(browser)
  await interactionChecks(browser)
  await widthChecks(browser)
  await contactChecks(browser, 'desktop')
  await contactChecks(browser, 'mobile')
  await mobileNavChecks(browser)
  await productChecks(browser)
  await riceChecks(browser)
  await audienceChecks(browser)
  await proofChecks(browser)
  await keyboardChecks(browser)
  await hindiChecks(browser)
  await staticChecks()
  await browser.close()
  const extra = [...thirdPartyHosts].filter((h) => !ALLOWED_THIRD_PARTY.has(h))
  check(
    extra.length === 0,
    `third-party requests limited to: ${[...thirdPartyHosts].sort().join(', ') || 'none'} (stubbed)`,
    `undisclosed third-party requests: ${extra.join(', ')}`,
  )
} catch (e) {
  fail(`suite aborted: ${e.stack || e}`)
} finally {
  preview?.kill()
}

console.log(`KVI acceptance suite against ${BASE}\n`)
console.log(results.join('\n'))
const failures = results.filter((r) => r.startsWith('FAIL')).length
console.log(`\n${failures ? `${failures} failure(s)` : 'all checks passed'}`)
process.exit(failures ? 1 : 0)
