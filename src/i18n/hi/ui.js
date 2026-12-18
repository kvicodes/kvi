// Stand-in for text/ui.js. Its Hindi arrives with the Hindi chunk (see
// load.js); until then these are empty and pages show English.
// Generated with the other stand-ins; add an export here when text/ui.js gains one.
export let ui = {}
export let primaryNav = {}
export let navCta = {}
export let footerNav = {}
export let footer = {}
export let registrationText = {}
export let company = {}
export let statuses = {}
export let statusLabels = {}
export let notFound = {}
export let seo = {}

export function fill(m) {
  ui = m.ui
  primaryNav = m.primaryNav
  navCta = m.navCta
  footerNav = m.footerNav
  footer = m.footer
  registrationText = m.registrationText
  company = m.company
  statuses = m.statuses
  statusLabels = m.statusLabels
  notFound = m.notFound
  seo = m.seo
}
