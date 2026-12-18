// Writes HINDI_REVIEW.md: every Hindi string beside its English.
import { writeFileSync } from 'node:fs'
// Run: docker run --rm -v "$PWD":/app -w /app/scripts/i18n node:22-alpine node --import ./reg.mjs review.mjs
const R = '/app/src/'
const c = await import(R + 'data/content.js')
const nav = await import(R + 'data/navigation.js')
const valley = await import(R + 'data/valley.js')
const reg = await import(R + 'data/registration.js')
const proj = await import(R + 'data/projects.js')
const prods = await import(R + 'data/products.js')
const rice = await import(R + 'data/rice.js')
const contact = await import(R + 'data/contact.js')
const seo = await import(R + 'data/seo.js')
const media = await import(R + 'data/media.js')
const verticals = await import(R + 'data/verticals.js')
const hiUi = await import(R + 'i18n/hi/text/ui.js')
const hiHome = await import(R + 'i18n/hi/text/home.js')
const hiP = await import(R + 'i18n/hi/text/products.js')
const hiR = await import(R + 'i18n/hi/text/rice.js')
const hiC = await import(R + 'i18n/hi/text/contact.js')
const hiM = await import(R + 'i18n/hi/text/media.js')

const sample = { name: 'DineGrid', category: 'Restaurant ERP', label: '1 kg', version: '0.1.0', released: '9 December 2026', size: '1.8 MB', installer: 'Setup.exe', rain: 0.4, temp: 16.2 }
const show = (v, args = [sample, sample]) => {
  const out = show1(v, args)
  return typeof out === 'string' && out.includes('[object Object]') ? show1(v, ['DineGrid']) : out
}
const show1 = (v, args) => (typeof v === 'function' ? (() => { try { const r = v(...args); return Array.isArray(r) ? r.map((x) => [].concat(x).join(': ')).join(' / ') : r } catch { return '(function)' } })() : v)
const cell = (s) => String(s).replaceAll('|', '\\|').replaceAll('\n', ' ')
const rows = []
const SKIP = new Set(['to', 'href', 'slot', 'key', 'tone', 'src', 'srcSet', 'value', 'id', 'url', 'layout', 'no', 'enquiry', 'installer', 'installerSha256', 'version', 'size', 'bytes', 'poster', 'pin', 'focus', 'small', 'plate'])
function walk(en, hi, path) {
  if (hi === undefined || hi === null) return
  if (typeof hi === 'string' || typeof hi === 'function') {
    if (SKIP.has(path.split('.').pop())) return
    rows.push([path, show(en ?? ''), show(hi)])
    return
  }
  if (Array.isArray(hi)) {
    if (hi.every((x) => typeof x === 'string')) return rows.push([path, (en || []).join(' · '), hi.join(' · ')])
    if (hi.every((x) => Array.isArray(x))) return hi.forEach((x, i) => rows.push([`${path}[${i}]`, (en?.[i] || []).join(': '), x.join(': ')]))
    return hi.forEach((x, i) => walk(en?.[i], x, `${path}[${i}]`))
  }
  for (const k of Object.keys(hi)) walk(en?.[k], hi[k], `${path}.${k}`)
}
const sections = []
const section = (title, file, pairs) => {
  rows.length = 0
  for (const [name, en, hi] of pairs) walk(en, hi, name)
  sections.push(`## ${title}\n\nFile: \`${file}\`\n\n| Where | English | Hindi |\n|---|---|---|\n${rows.map((r) => `| ${r.map(cell).join(' | ')} |`).join('\n')}\n`)
}
section('Header, footer and shared', 'src/i18n/hi/text/ui.js', [
  ['ui', c.ui, hiUi.ui], ['primaryNav', nav.primaryNav, hiUi.primaryNav], ['navCta', nav.navCta, hiUi.navCta],
  ['footerNav', nav.footerNav, hiUi.footerNav], ['footer', c.footer, hiUi.footer], ['registrationText', reg.registrationText, hiUi.registrationText],
  ['company', c.company, hiUi.company], ['statuses', proj.statuses, hiUi.statuses], ['statusLabels', prods.statusLabels, hiUi.statusLabels],
  ['notFound', c.notFound, hiUi.notFound], ['seo', seo.seo, hiUi.seo],
])
section('Home page', 'src/i18n/hi/text/home.js', [
  ['home', c.home, hiHome.home], ['projectTitles', Object.fromEntries(proj.projects.map((p) => [p.slug, p.title])), hiHome.projectTitles],
  ['valleyCopy', valley.valleyCopy, hiHome.valleyCopy], ['monthNames', valley.months.map((m) => m.name), hiHome.monthNames],
  ['pictures', valley.pictures, hiHome.pictures], ['films.Dhangarha', c.greens.kaimurFarms.farms.find((f) => f.film)?.film, hiHome.films.Dhangarha],
])
section('Products and product pages', 'src/i18n/hi/text/products.js', [
  ['productsPage', c.productsPage, hiP.productsPage], ['productsNote', c.productsNote, hiP.productsNote], ['productPage', c.productPage, hiP.productPage],
  ['portfolio', { website: (p) => `${p.name} website`, development: 'In development', notPublic: 'Site not currently public' }, hiP.portfolio],
  ...Object.keys(hiP.products).map((id) => [`products.${id}`, prods.allProducts.find((p) => p.id === id), hiP.products[id]]),
])
section('Rice page and pre-order', 'src/i18n/hi/text/rice.js', [
  ['ricePage', c.ricePage, hiR.ricePage], ['featuredProduct', verticals.featuredProduct, hiR.featuredProduct], ['ricePack', c.ricePack, hiR.ricePack],
  ['riceHarvest', c.scenes.riceHarvest, hiR.riceHarvest], ['riceCopy', rice.riceCopy, hiR.riceCopy], ['packs', rice.rice.packs, hiR.packs],
])
section('Contact page and form', 'src/i18n/hi/text/contact.js', [
  ['contactPage', c.contactPage, hiC.contactPage], ['contactForm', c.contactForm, hiC.contactForm], ['enquiryTypes', contact.enquiryTypes, hiC.enquiryTypes],
])
section('Photo descriptions', 'src/i18n/hi/text/media.js', [['mediaAlt', Object.fromEntries(media.media.map((m) => [m.slot, m.alt])), hiM.mediaAlt]])

writeFileSync('/app/HINDI_REVIEW.md', `# Hindi review

The Hindi pages at /hi, /hi/products, /hi/products/<product>,
/hi/greens/mokari-gobindbhog-rice and /hi/contact read their text from
\`src/i18n/hi/\`. This file lists every Hindi string beside its English, for a
native speaker to check. It is generated: after changing a Hindi file, ask for
it to be generated again rather than editing it by hand.

**How to correct a line:** find it under its file below, change the Hindi in
that file (same place, same quotes), and keep the English untouched. A Hindi
string that is removed falls back to English on the page; nothing breaks.

## Choices to confirm

- **Style:** plain everyday Hindi, as people speak it, with common English
  words kept where they are what people say (फ़ार्म, सॉफ़्टवेयर, प्रोडक्ट, डेमो, बिल, GST).
- **Kept in English letters:** product names (FarmGrid, DineGrid and the rest),
  KVI, KVI Greens / Tech / Infra, KV Innovations, WhatsApp, and the farm names
  **Madurna, Dhangarha, Kamta and Betari**. I was not sure of the farms' Hindi
  spelling. If you want them in Devanagari, give the spellings and they will be
  changed everywhere.
- **Written in Hindi:** कैमूर, भभुआ, मोकरी, and the rice as
  **मोकरी गोविंदभोग चावल**. Please confirm this is how the pack and your
  customers name it.
- **Brick-kiln stages** use the trade words पथाई, भराई, जलाई, निकासी.
- **"Live" product status** is चालू; "In Development" is काम जारी.
- **Not translated:** photo credits and licences, place names on the 3D map,
  the registration details on /about, and pages that have no Hindi version yet.
- **Dates and numbers** are copied from the English; check that each Hindi date
  matches.
- WhatsApp messages sent from Hindi pages are in Hindi (product demo and rice
  pre-order). Your team will receive them in Hindi.

${sections.join('\n')}`)
console.log('ok')
