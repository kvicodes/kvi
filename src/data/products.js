// ---------------------------------------------------------------------------
// KVI Tech product portfolio.
//
// These are PRODUCTS built by KVI Tech — not separate KVI businesses. Every
// surface that shows them carries the "KVI Tech product" attribution.
//
// Source of truth for product facts: each product's own repository README on
// the KVI host. Describe only what the product actually does today; scope
// notes call out what is explicitly NOT included yet.
//
// `url` — the product's live public site. Only set when the domain is routed
//         by kvi-proxy and responds. Never invent URLs.
// `listed: false` — named in the portfolio but with no link and no product page.
// `page: false` — listed (linked to its live site) but with no product page,
//         because the product's README gives no facts to describe it with.
// Fields: name, category, summary, promise (one line), audience, intro,
// features (4 to 6), screens (may be absent: the page then shows a
// placeholder), url, status, demoMessage (the pre-filled WhatsApp text), and
// optionally pricingNote, price ({ amount, currency }, adds a JSON-LD offer),
// faq ([{ q, a }]), surfaces, workflow, scope, connection, deviceApps,
// desktopApp. Unknown facts stay out, marked TODO(content).
//
// One file per product in src/data/products/. The order of `allProducts`
// below is the order shown everywhere.
// ---------------------------------------------------------------------------

import farmgrid from './products/farmgrid.js'
import dinegrid from './products/dinegrid.js'
import billgrid from './products/billgrid.js'
import campusgrid from './products/campusgrid.js'
import bhattagrid from './products/bhattagrid.js'
import contractoros from './products/contractoros.js'
import buildgrid from './products/buildgrid.js'
import athletixgrid from './products/athletixgrid.js'

export const allProducts = [farmgrid, dinegrid, billgrid, campusgrid, bhattagrid, contractoros, buildgrid, athletixgrid]


/** How each `status` reads on the site. */
export const statusLabels = { live: 'Live', beta: 'Beta', soon: 'Coming soon', development: 'In development' }

export const products = allProducts.filter((p) => p.listed && p.page !== false)

export const hasPage = (p) => p.listed && p.page !== false

/** KVI Tech products whose public sites are live. */
export const liveProductCount = allProducts.filter((p) => p.listed && p.status === 'live').length

export const productBySlug = (slug) => products.find((p) => p.id === slug)

export const productPath = (p) => `/products/${p.id}`

export const newProduct = allProducts.find((p) => p.id === 'dinegrid')

export const productsNote = 'More products are in active development.'

// FarmGrid is the agricultural platform; everything else serves adjacent
// industries and must not be described as an agricultural product.
export const agriProduct = allProducts.find((p) => p.id === 'farmgrid')
export const adjacentProducts = allProducts.filter((p) => p.id !== 'farmgrid')
