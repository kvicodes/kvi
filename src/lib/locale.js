// ---------------------------------------------------------------------------
// Hindi at /hi/, without an i18n library.
//
// English copy stays in src/data/. Hindi copy lives in src/i18n/hi/*.js in the
// same shape, and `useT(english, hindi)` lays the Hindi over the English: any
// string the Hindi file leaves out falls back to English (and is reported
// once in the browser console during development).
//
// Only the pages in `hindiPages` have a Hindi version. Links on a Hindi page
// go to the Hindi version of a page when there is one, and to the English page
// otherwise (see components/Link.jsx).
// ---------------------------------------------------------------------------

import { useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import { products } from '../data/products.js'

export const LANG = { en: 'en-IN', hi: 'hi' }

/** English paths that have a Hindi version at /hi<path>. */
export const hindiPages = [
  '/',
  '/products',
  ...products.map((p) => `/products/${p.id}`),
  '/greens/mokari-gobindbhog-rice',
  '/contact',
]
const HINDI = new Set(hindiPages)

const split = (to) => {
  const i = to.search(/[?#]/)
  return i < 0 ? [to, ''] : [to.slice(0, i), to.slice(i)]
}

export const localeOf = (pathname) => (/^\/hi(?:\/|$)/.test(pathname) ? 'hi' : 'en')

/** The English path of any path, Hindi or not. */
export const englishPath = (to) => {
  const [path, rest] = split(to)
  if (localeOf(path) !== 'hi') return to
  return (path.slice(3) || '/') + rest
}

export const hasHindi = (to) => HINDI.has(split(englishPath(to))[0] || '/')

/** The Hindi path for an English path, or the path unchanged if it has none. */
export const hindiPath = (to) => {
  const en = englishPath(to)
  const [path, rest] = split(en)
  if (!HINDI.has(path || '/')) return to
  return (path === '/' ? '/hi' : `/hi${path}`) + rest
}

/** Where a link should go from a page in `locale`. */
export const localize = (to, locale) =>
  locale === 'hi' && typeof to === 'string' && to.startsWith('/') ? hindiPath(to) : to

export function useLocale() {
  return localeOf(useLocation().pathname)
}

// Fields that are never words on the page: no warning when Hindi leaves them out.
const NOT_TEXT = new Set(['to', 'href', 'slot', 'key', 'tone', 'src', 'srcSet', 'value', 'id', 'url', 'layout', 'no', 'enquiry', 'installer', 'installerSha256', 'version', 'size', 'bytes', 'poster', 'name'])
const warned = new Set()

function missing(path) {
  if (!import.meta.env?.DEV || warned.has(path)) return
  warned.add(path)
  console.warn(`[hi] no Hindi for ${path}; showing English`)
}

/**
 * Lay `hi` over `en`. Strings and functions come from `hi` when it has them;
 * arrays and objects are merged item by item; anything else stays English.
 */
export function overlay(en, hi, path = '') {
  if (hi === undefined || hi === null) {
    if (typeof en === 'string' && en.trim() && !NOT_TEXT.has(path.split('.').pop())) missing(path)
    else if (en && typeof en === 'object' && !Array.isArray(en) && !(en instanceof Date)) {
      for (const k of Object.keys(en)) overlay(en[k], undefined, path ? `${path}.${k}` : k)
    } else if (Array.isArray(en)) en.forEach((x, i) => overlay(x, undefined, `${path}[${i}]`))
    return en
  }
  if (typeof en === 'string' || typeof en === 'function') return hi
  if (Array.isArray(en)) {
    if (!Array.isArray(hi)) return en
    // A list of plain strings may be rewritten whole.
    if (en.every((x) => typeof x === 'string')) return hi
    return en.map((x, i) => overlay(x, hi[i], `${path}[${i}]`))
  }
  if (en && typeof en === 'object') {
    const out = { ...en }
    for (const k of Object.keys(en)) out[k] = overlay(en[k], hi[k], path ? `${path}.${k}` : k)
    // Hindi-only helpers (such as a date written out in Hindi) are kept too.
    for (const k of Object.keys(hi)) if (!(k in en)) out[k] = hi[k]
    return out
  }
  return en
}

/** `en` on English pages; `hi` laid over `en` on Hindi pages. */
export function useT(en, hi, name = '') {
  const locale = useLocale()
  return useMemo(() => (locale === 'hi' ? overlay(en, hi, name) : en), [locale, en, hi, name])
}
