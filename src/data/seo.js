import { riceLd } from '../lib/structuredData.js'

// Per-page metadata. Used at runtime by useDocumentMeta and at build time by
// scripts/prerender-meta.mjs, so crawlers that do not run JavaScript see the
// same title, description and canonical URL as everyone else.

export const seo = {
  home: {
    path: '/',
    title: '',
    description:
      'KVI is a farm company from Kaimur, India. We grow on our own land, build farm infrastructure and write the software that runs it, then offer what works to other farms and businesses.',
  },
  about: {
    path: '/about',
    title: 'About KVI',
    description:
      'Kaimur Valley Innovations is a farm company from Kaimur, India. KV Innovations is a Udyam Registered Proprietorship Enterprise in Bhabua, Kaimur, Bihar, working through KVI Greens, KVI Infra and KVI Tech.',
  },
  greens: {
    path: '/greens',
    title: 'KVI Greens: What Our Farm Grows',
    description:
      'KVI Greens is the farm itself, including Kaimur Farms, an integrated farm development project on four farms, Madurna, Dhangarha, Kamta and Betari, in Kaimur, India.',
  },
  rice: {
    path: '/greens/mokari-gobindbhog-rice',
    title: 'Mokari Gobindbhog Rice from KVI Greens',
    description:
      'Mokari Gobindbhog Rice is a short-grain aromatic rice from KVI Greens, grown in Mokari, Kaimur, India. In pre-launch, with 500 g and 1 kg packs planned.',
    jsonLd: riceLd(),
  },
  tech: {
    path: '/tech',
    title: 'KVI Tech: Software Built on Our Own Farm First',
    description:
      'KVI Tech started with FarmGrid, which manages and operates farms. The same approach now powers DineGrid, BillGrid, CampusGrid, BhattaGrid, ContractorOS and BuildGrid.',
  },
  infra: {
    path: '/infra',
    title: 'KVI Infra: Farm Infrastructure',
    description:
      'KVI Infra plans and builds farm infrastructure, not general construction: master plans, livestock and poultry structures, ponds, polyhouses, irrigation and farm utilities.',
  },
  projects: {
    path: '/projects',
    title: 'Projects and Initiatives',
    description:
      'Work under way at KVI, on the farm, in farm infrastructure and in software, each with a clear operational, in development, planned or research status.',
  },
  products: {
    path: '/products',
    title: 'Software Products',
    description:
      'The KVI Tech software portfolio: FarmGrid for farm operations, DineGrid for restaurants, and products for billing, schools and colleges, brick kilns, civil contractors, interior design and family finance.',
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
      'Terms for using the KV Innovations website: general information only, not an offer, commitment or professional advice.',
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
    description: 'Articles and updates from KVI in Kaimur, India: farming, software and farm infrastructure.',
    robots: 'noindex, follow',
  },
}

export const BASE_TITLE = 'Kaimur Valley Innovations'
export const HOME_TITLE = `${BASE_TITLE} | A farm company from Kaimur, India`
export const fullTitle = (title) => (title ? `${title} | ${BASE_TITLE}` : HOME_TITLE)
