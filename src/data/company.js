// ---------------------------------------------------------------------------
// Company-level facts and positioning.
//
// Keep claims measured and verifiable. No invented history, headcount, revenue,
// acreage, clients, certifications, awards or market position. Contact details
// here are the verified ones already published; do not replace them.
// ---------------------------------------------------------------------------

export const company = {
  name: 'Kaimur Valley Innovations',
  // The name as the logo writes it.
  brandName: 'KV Innovations',
  legalName: 'KV Innovations',
  shortName: 'KVI',
  positioning: 'A farm company from Kaimur, India',
  summary:
    'KVI is a farm company from Kaimur. We grow, build what the farm needs, and write the software that runs it.',
  // The one place the email address is set. Everything (pages, structured
  // data, the no-JavaScript notice in index.html) reads it from here. To move
  // to a domain address such as hello@kvinnovations.in, change it here only.
  email: 'kaimurvalleyinnovations@gmail.com',
  phone: '+91 87559 48184',
  phoneE164: '+918755948184',
  origin: 'Kaimur',
  // Identity is the place, Kaimur, never the state.
  region: 'India',
  domain: 'https://kvinnovations.in',
  // Social accounts, as supplied by KVI.
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/kvinnovations' },
    { label: 'YouTube', href: 'https://www.youtube.com/@kvinnovations' },
  ],
}

export const whatsappUrl = `https://wa.me/${company.phoneE164.replace('+', '')}`

export const operatingChain = ['Develop', 'Build', 'Operate', 'Digitize', 'Optimize', 'Scale']

export const buildStages = [
  { no: '01', title: 'Plan', body: 'Identify opportunities and develop an agricultural project strategy.' },
  { no: '02', title: 'Design', body: 'Plan the farm layout, infrastructure and operational requirements.' },
  { no: '03', title: 'Build', body: 'Develop physical infrastructure and essential farm facilities.' },
  { no: '04', title: 'Operate', body: 'Establish agricultural operations and commercial activities.' },
  { no: '05', title: 'Connect', body: 'Integrate technology, monitoring and management systems.' },
  { no: '06', title: 'Scale', body: 'Improve productivity, develop value-added products and expand operations.' },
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

