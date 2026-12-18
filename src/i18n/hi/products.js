// Stand-in for text/products.js. Its Hindi arrives with the Hindi chunk (see
// load.js); until then these are empty and pages show English.
// Generated with the other stand-ins; add an export here when text/products.js gains one.
export let productsPage = {}
export let productsNote = {}
export let portfolio = {}
export let productPage = {}
export let products = {}

export function fill(m) {
  productsPage = m.productsPage
  productsNote = m.productsNote
  portfolio = m.portfolio
  productPage = m.productPage
  products = m.products
}
