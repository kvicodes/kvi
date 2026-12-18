// Stand-in for text/rice.js. Its Hindi arrives with the Hindi chunk (see
// load.js); until then these are empty and pages show English.
// Generated with the other stand-ins; add an export here when text/rice.js gains one.
export let ricePage = {}
export let featuredProduct = {}
export let ricePack = {}
export let riceHarvest = {}
export let riceCopy = {}
export let packs = {}

export function fill(m) {
  ricePage = m.ricePage
  featuredProduct = m.featuredProduct
  ricePack = m.ricePack
  riceHarvest = m.riceHarvest
  riceCopy = m.riceCopy
  packs = m.packs
}
