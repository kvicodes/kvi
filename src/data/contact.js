// Enquiry types. `value` is used in URLs (/contact?enquiry=<value>) so that
// every CTA on the site can open the form with the right type preselected.

export const enquiryTypes = [
  { value: 'general', label: 'General enquiries' },
  { value: 'agri-partnership', label: 'Agricultural partnerships' },
  { value: 'farm-development', label: 'Farm development' },
  { value: 'technology', label: 'Technology solutions' },
  { value: 'infrastructure', label: 'Infrastructure projects' },
  { value: 'product-partnership', label: 'Product partnerships' },
  { value: 'careers', label: 'Careers' },
]

// Values used by the previous site, so that old links keep preselecting sensibly.
const LEGACY = {
  'farm-partnership': 'agri-partnership',
  'producer-partnership': 'product-partnership',
  distribution: 'product-partnership',
}

export const normaliseEnquiry = (value) => {
  const v = LEGACY[value] || value
  return enquiryTypes.some((t) => t.value === v) ? v : 'general'
}

export const enquiryLabel = (value) =>
  (enquiryTypes.find((t) => t.value === value) || enquiryTypes[0]).label

export const contactPath = (enquiry, extra = {}) => {
  const params = new URLSearchParams({ enquiry, ...extra })
  return `/contact?${params.toString()}#enquiry`
}

// Kinds of collaboration KVI invites. Each opens the form with the matching
// enquiry type. These are invitations, not a list of existing partners.
export const partnerAudiences = [
  { title: 'Business collaboration', note: 'Ventures and joint work across the group', enquiry: 'general' },
  { title: 'Technology partnerships', note: 'Software, ERP and automation', enquiry: 'technology' },
  { title: 'Product enquiries', note: 'KVI Tech products and Mokari Gobindbhog Rice', enquiry: 'product-partnership' },
  { title: 'Agricultural initiatives', note: 'Farm partnerships and development', enquiry: 'agri-partnership' },
  { title: 'Infrastructure opportunities', note: 'Land, structures and site systems', enquiry: 'infrastructure' },
  { title: 'Project discussions', note: 'A farm, a site or a system to plan', enquiry: 'farm-development' },
]
