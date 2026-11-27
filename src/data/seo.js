// Per-page metadata. Used at runtime by useDocumentMeta and at build time by
// scripts/prerender-meta.mjs, so crawlers that do not run JavaScript see the
// same title, description and canonical URL as everyone else.

export const seo = {
  home: {
    path: '/',
    title: '',
    description:
      'Kaimur Valley Innovations builds businesses across agriculture, software and infrastructure: KVI Greens, KVI Tech and KVI Infra, three disciplines of one company.',
  },
  about: {
    path: '/about',
    title: 'About KVI',
    description:
      'Kaimur Valley Innovations began in agriculture and builds across software and infrastructure. Read our vision, mission and how KVI Greens, KVI Tech and KVI Infra work as one company.',
  },
  greens: {
    path: '/greens',
    title: 'KVI Greens: Integrated Farming and Agribusiness',
    description:
      'KVI Greens covers farm operations, partner farm development, poultry, aquaculture, horticulture, processing, value addition and agricultural supply chains.',
  },
  tech: {
    path: '/tech',
    title: 'KVI Tech: Software, ERP Platforms and Automation',
    description:
      'KVI Tech builds ERP platforms and digital products, including FarmGrid, BillGrid, CampusGrid, BhattaGrid, ContractorOS and BuildGrid, for agriculture and adjacent industries.',
  },
  infra: {
    path: '/infra',
    title: 'KVI Infra: Farm Architecture and Agricultural Infrastructure',
    description:
      'KVI Infra plans and develops farm master plans, poultry and livestock structures, aquaculture ponds, polyhouses, irrigation and farm utilities.',
  },
  projects: {
    path: '/projects',
    title: 'Projects and Initiatives',
    description:
      'KVI projects and initiatives across agricultural development, technology and farm infrastructure, each with a clear operational, in development, planned or research status.',
  },
  products: {
    path: '/products',
    title: 'Software Products',
    description:
      'The KVI Tech software portfolio: FarmGrid for farm operations, and products for billing, education, brick kilns, civil contractors, interior design and family finance.',
  },
  innovation: {
    path: '/innovation',
    title: 'Innovation: Software, Automation and Sustainable Agriculture',
    description:
      'How KVI approaches innovation: software built for real operations, agricultural development, automation and applied AI under research, and sustainable farm practice.',
  },
  contact: {
    path: '/contact',
    title: 'Contact',
    description:
      'Contact Kaimur Valley Innovations about agricultural partnerships, farm development, technology solutions, infrastructure projects or product partnerships.',
  },
  privacy: {
    path: '/privacy',
    title: 'Privacy Policy',
    description:
      'How the Kaimur Valley Innovations website handles your information: no cookies or trackers, server logs and enquiries.',
  },
  terms: {
    path: '/terms',
    title: 'Terms',
    description:
      'Terms for using the Kaimur Valley Innovations Pvt. Ltd. website: general information only, not an offer, commitment or professional advice.',
  },
  credits: {
    path: '/credits',
    title: 'Photo Credits',
    description: 'Attribution and licences for the free-licence photographs used on the Kaimur Valley Innovations website.',
    robots: 'noindex, follow',
  },
  insights: {
    path: '/insights',
    title: 'Insights',
    description: 'Articles and updates from Kaimur Valley Innovations on agriculture, technology and infrastructure.',
    robots: 'noindex, follow',
  },
}

export const BASE_TITLE = 'Kaimur Valley Innovations'
export const HOME_TITLE = `${BASE_TITLE} | Agriculture, Technology and Infrastructure`
export const fullTitle = (title) => (title ? `${title} | ${BASE_TITLE}` : HOME_TITLE)
