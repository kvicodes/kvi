// Structured data (schema.org JSON-LD), built from the data files so it always
// matches what the pages say. Used at runtime by pages and at build time by
// vite.config.js (the site-wide entry) and scripts/prerender-meta.mjs (each
// page's own entry, written into its static HTML).
//
// Only facts the site already states. No ratings, reviews, prices or opening
// hours unless KVI supplies them.

import { company } from '../data/company.js'
import { registration } from '../data/registration.js'
import { rice } from '../data/rice.js'

const ORG_ID = `${company.domain}/#organization`

/**
 * The one site-wide entry: KVI as an Organization and a LocalBusiness, so
 * there is never a second Organization node. In index.html on every page.
 */
export function organizationLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    '@id': ORG_ID,
    name: company.name,
    legalName: company.legalName,
    alternateName: [company.brandName, company.shortName],
    url: `${company.domain}/`,
    logo: `${company.domain}/logo.png`,
    image: `${company.domain}/og.png`,
    description:
      'KVI is a farm company from Kaimur, India. We grow on our own land, build farm infrastructure and write the software that runs it, then offer what works to other farms and businesses.',
    email: company.email,
    telephone: company.phoneE164,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bhabua',
      addressRegion: registration.state,
      addressCountry: 'IN',
    },
    areaServed: 'IN',
    sameAs: company.social.map((s) => s.href),
    disambiguatingDescription: `${registration.enterpriseName} is a Udyam Registered ${registration.constitution} Enterprise in ${registration.location}, working through the KVI Greens, KVI Tech and KVI Infra verticals.`,
    department: [
      { '@type': 'Organization', name: 'KVI Greens', url: `${company.domain}/greens` },
      { '@type': 'Organization', name: 'KVI Infra', url: `${company.domain}/infra` },
      { '@type': 'Organization', name: 'KVI Tech', url: `${company.domain}/tech` },
    ],
  }
}

export function websiteLd(lang = 'en-IN') {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: company.name,
    url: lang === 'hi' ? `${company.domain}/hi` : `${company.domain}/`,
    inLanguage: lang,
    publisher: { '@id': ORG_ID },
  }
}

/** A KVI Tech product page. `offers` only when the product data sets a price. */
export function softwareLd(p, path) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: p.name,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description: p.summary,
    url: p.url,
    mainEntityOfPage: `${company.domain}${path}`,
    image: `${company.domain}/og/${p.id}.jpg`,
    publisher: { '@id': ORG_ID },
    ...(p.price
      ? { offers: { '@type': 'Offer', price: String(p.price.amount), priceCurrency: p.price.currency || 'INR' } }
      : {}),
  }
}

/** An Insights article. */
export function articleLd(a, path) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.excerpt,
    datePublished: a.date,
    ...(a.updated ? { dateModified: a.updated } : {}),
    inLanguage: a.lang === 'hi' ? 'hi-IN' : 'en-IN',
    keywords: (a.tags || []).join(', '),
    mainEntityOfPage: `${company.domain}${path}`,
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    ...(a.image ? { image: `${company.domain}${a.image}` } : {}),
  }
}

/** Mokari Gobindbhog Rice: a pre-order product. Prices only once set in rice.js. */
export function riceLd(locale = 'en') {
  const url = `${company.domain}${locale === 'hi' ? '/hi' : ''}${rice.path}`
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: rice.name,
    brand: { '@type': 'Brand', name: rice.brand },
    description:
      'Gobindbhog, a short-grain aromatic rice, from KVI Greens. Named for Mokari village in Kaimur, India. In pre-launch, with 500 g and 1 kg packs planned.',
    image: `${company.domain}${rice.image}`,
    url,
    manufacturer: { '@id': ORG_ID },
    offers: rice.packs.map((p) => ({
      '@type': 'Offer',
      name: `${p.label} pack`,
      availability: 'https://schema.org/PreOrder',
      url,
      seller: { '@id': ORG_ID },
      ...(p.price ? { price: String(p.price), priceCurrency: rice.currency } : {}),
    })),
  }
}
