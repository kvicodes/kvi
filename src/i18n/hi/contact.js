// Stand-in for text/contact.js. Its Hindi arrives with the Hindi chunk (see
// load.js); until then these are empty and pages show English.
// Generated with the other stand-ins; add an export here when text/contact.js gains one.
export let contactPage = {}
export let contactForm = {}
export let enquiryTypes = {}

export function fill(m) {
  contactPage = m.contactPage
  contactForm = m.contactForm
  enquiryTypes = m.enquiryTypes
}
