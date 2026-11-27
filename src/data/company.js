// ---------------------------------------------------------------------------
// Company-level facts and positioning.
//
// Keep claims measured and verifiable. No invented history, headcount, revenue,
// acreage, clients, certifications, awards or market position. Contact details
// here are the verified ones already published; do not replace them.
// ---------------------------------------------------------------------------

export const company = {
  name: 'Kaimur Valley Innovations',
  legalName: 'Kaimur Valley Innovations Pvt. Ltd.',
  shortName: 'KVI',
  tagline: 'Land. Code. Structure.',
  positioning: 'A company building across agriculture, technology and infrastructure',
  summary:
    'Kaimur Valley Innovations (KVI) builds businesses across agriculture, software and infrastructure. KVI Greens, KVI Tech and KVI Infra are three disciplines of one company, working from the same ground.',
  email: 'kaimurvalleyinnovations@gmail.com',
  phone: '+91 87559 48184',
  phoneE164: '+918755948184',
  origin: 'Kaimur',
  // Identity is the place, Kaimur, never the state.
  region: 'India',
  domain: 'https://kvinnovations.in',
}

export const whatsappUrl = `https://wa.me/${company.phoneE164.replace('+', '')}`

export const operatingChain = ['Develop', 'Build', 'Operate', 'Digitize', 'Optimize', 'Scale']

export const valueChain = [
  { word: 'Land', note: 'Where every agricultural business starts' },
  { word: 'Infrastructure', note: 'Water, roads, power and purpose-built structures' },
  { word: 'Operations', note: 'Production run with discipline, season after season' },
  { word: 'Technology', note: 'Records, monitoring and decisions in one system' },
  { word: 'Value', note: 'Processed, branded and sold beyond the farm gate' },
]

export const buildStages = [
  { no: '01', title: 'Plan', body: 'Identify opportunities and develop an agricultural project strategy.' },
  { no: '02', title: 'Design', body: 'Plan the farm layout, infrastructure and operational requirements.' },
  { no: '03', title: 'Build', body: 'Develop physical infrastructure and essential farm facilities.' },
  { no: '04', title: 'Operate', body: 'Establish agricultural operations and commercial activities.' },
  { no: '05', title: 'Connect', body: 'Integrate technology, monitoring and management systems.' },
  { no: '06', title: 'Scale', body: 'Improve productivity, develop value-added products and expand operations.' },
]

export const focusAreas = [
  { title: 'Integrated Farming', slot: 'aerial-farm', vertical: 'greens' },
  { title: 'Poultry & Livestock', slot: 'poultry', vertical: 'greens' },
  { title: 'Aquaculture', slot: 'fish-pond', vertical: 'greens' },
  { title: 'Horticulture & Agroforestry', slot: 'orchard', vertical: 'greens' },
  { title: 'Farm Infrastructure', slot: 'farm-building', vertical: 'infra' },
  { title: 'Smart Farming', slot: 'irrigation', vertical: 'tech' },
  { title: 'Agricultural Technology', slot: 'crop-rows', vertical: 'tech' },
  { title: 'Processing & Value Addition', slot: 'rice-grains', vertical: 'greens' },
  { title: 'Carbon Credit Projects', slot: 'plantation', vertical: 'greens' },
  { title: 'Agricultural Supply Chains', slot: 'packaging', vertical: 'greens' },
]

export const sustainability = [
  { title: 'Responsible land development', body: 'Plan around slope, drainage and existing vegetation before anything is built.' },
  { title: 'Efficient water management', body: 'Design irrigation, storage and drainage as one system.' },
  { title: 'Resource optimization', body: 'Use farm records to see where inputs, feed and labour go.' },
  { title: 'Agroforestry', body: 'Bring trees into farm layouts where they suit the land and the business.' },
  { title: 'Plantations', body: 'Develop plantation and nursery work as long-term assets.' },
  { title: 'Carbon credit project development', body: 'Explore projects that could qualify under recognised standards.' },
  { title: 'Agricultural waste utilization', body: 'Look for productive uses for residues and by-products.' },
  { title: 'Sustainable farm operations', body: 'Run farms so that they stay productive year after year.' },
]

export const sustainabilityNote =
  'These are the principles we plan and build by. KVI does not publish environmental impact figures, and has not issued or claimed carbon credits.'

export const rooted = {
  heading: 'Rooted in Kaimur.',
  body: 'The name comes from Kaimur, where KVI began. It reflects where the work started and the ground-level, practical approach that shaped it.',
}

export const photoNote =
  'Photographs and site plans on this website are illustrative. They do not depict KVI projects unless stated.'

// How KVI builds, in any of the three verticals. A method, not a record of
// results: no outcomes, timelines or figures are implied.
export const approach = [
  { no: '01', title: 'Identify', body: 'Start from a real problem on the ground: a farm, a business or a site that is not working as it could.' },
  { no: '02', title: 'Research', body: 'Study the operation, the land or the workflow before deciding what to build.' },
  { no: '03', title: 'Design', body: 'Set out the plan, the structure or the software around how the work is actually done.' },
  { no: '04', title: 'Build', body: 'Develop it: infrastructure on site, products in code, operations on the farm.' },
  { no: '05', title: 'Operate', body: 'Run what has been built, and keep the records that show whether it works.' },
  { no: '06', title: 'Grow', body: 'Improve it, add value, and carry what works into the next venture.' },
]

// Long-term directions. Stated as direction, not as current operations.
export const vision = [
  { title: 'Rural and agricultural development', vertical: 'greens' },
  { title: 'Digital systems for real operations', vertical: 'tech' },
  { title: 'Business automation', vertical: 'tech' },
  { title: 'Land and infrastructure', vertical: 'infra' },
  { title: 'Product innovation', vertical: 'tech' },
  { title: 'Sustainable business development', vertical: 'greens' },
]

export const visionNote =
  'These are the directions KVI is building towards over the long term. They describe intent, not operations or results today.'
