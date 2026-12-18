// ---------------------------------------------------------------------------
// Site copy. Every heading, paragraph and button label shown on the site
// lives here; components only lay it out.
//
// Facts that several pages share stay in their own modules (products,
// projects, verticals, company, contact, media, seo) and are re-exported at
// the bottom, so a page can take everything it needs from this one file.
//
// Rules: no invented facts. Where something is missing, store `null` and the
// page hides that item; no placeholder text is ever rendered. Location is
// always "Kaimur, India".
//
// Photos: a `photo` entry with `src: null` renders a striped placeholder
// showing its `caption`. To use a real photograph, import it (or put it in
// public/) and set `src`, plus a real `alt`. That is the only change needed.
// ---------------------------------------------------------------------------

import { company, whatsappUrl } from './company.js'
import { contactPath } from './contact.js'
import { farmPhotos, dhangarhaPhotos } from './farmPhotos.js'
import { farmViews } from './valley.js'
import dhangarhaFilm from '../assets/video/dhangarha-tilling.mp4'
import dhangarhaFilmPoster from '../assets/video/dhangarha-tilling-poster.webp'
import ricePackSmall from '../assets/products/mokari-gobindbhog-1kg-480.webp'
import ricePackLarge from '../assets/products/mokari-gobindbhog-1kg-814.webp'
import { deliversDirectly } from '../lib/submitContact.js'

/* ---------------------------------------------------------------- Photos */

// KVI's own pack design (front of the 1 kg pack). It is a design render, and
// says so. Only the front is published: see docs/content-claims.md.
export const ricePack = {
  src: ricePackLarge,
  srcSet: `${ricePackSmall} 480w, ${ricePackLarge} 814w`,
  alt: 'Design of the 1 kg Mokari Gobindbhog Rice pack from KVI Greens: a kraft paper pouch with a window showing the short white grains, beside a bowl and a sack of rice',
  caption: 'Pack design, 1 kg. Not yet on sale; the final pack may differ.',
}

export const photos = {
  homeHero: farmPhotos.landscape,
  aboutFounder: null, // { src, alt } of the founder on the farm
}

/* ---------------------------------------------------------------- Shared */

export const ui = {
  skipLink: 'Skip to content',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  home: 'Home',
  whatsapp: 'WhatsApp',
  visitWebsite: 'Visit website',
  illustrativePhoto: 'Illustrative photograph, not a KVI project.',
  photoCredit: 'Photo credit',
  illustrativePhotos: 'Illustrative photographs, not KVI farms or projects.',
}

export const footer = {
  summary: company.summary,
  cta: 'Talk to us',
  columns: { company: 'Company', work: 'Our work', farms: 'Kaimur Farms', products: 'Products', contact: 'Contact' },
  farms: [
    { label: 'Madurna', to: '/greens#kaimur-farms-madurna' },
    { label: 'Dhangarha', to: '/greens#kaimur-farms-dhangarha' },
    { label: 'Kamta', to: '/greens#kaimur-farms-kamta' },
    { label: 'Betari', to: '/greens#kaimur-farms-betari' },
  ],
  allProducts: 'All products',
  photoNote:
    'Photographs captioned Kaimur Farms are KVI’s own, from our farms at Madurna and Dhangarha. Other photographs and site plans are illustrative and do not depict KVI projects.',
  legal: [
    { label: 'Privacy', to: '/privacy' },
    { label: 'Terms', to: '/terms' },
    { label: 'Credits', to: '/credits' },
  ],
}

export const partnerships = {
  eyebrow: 'Work with KVI',
  title: "Let's build something that lasts.",
  lead: 'Bring us land, a farm, a site or an operation, and we will tell you plainly whether and how KVI can help.',
  primary: 'Talk to us',
  secondary: 'Email KVI',
}

/* ---------------------------------------------------------------- Home */

export const home = {
  // "What brings you here?": one link per kind of visitor, at the foot of the hero.
  audience: {
    title: 'What brings you here?',
    options: [
      { label: 'I run a farm', note: 'FarmGrid', to: '/products/farmgrid', also: { label: 'or partner with KVI Greens', to: contactPath('agri-partnership') } },
      { label: 'I run a business', note: 'Our software', to: '/products' },
      { label: 'I want to buy produce', note: 'Mokari Gobindbhog Rice', to: '/greens/mokari-gobindbhog-rice' },
      { label: 'I want to work with KVI', note: 'Partner or get in touch', to: contactPath('general') },
    ],
  },
  hero: {
    eyebrow: 'A farm company · Kaimur, India',
    titleLines: ['It starts', 'on the farm.'],
    lead: 'KVI is a farm company from Kaimur. We grow on our own land, build the infrastructure our farm needs, and write the software that runs it. What works for us, we offer to other farms and businesses.',
    primary: { label: 'See how we work', to: '/#model' },
    secondary: { label: 'WhatsApp us', href: whatsappUrl },
  },
  model: {
    title: 'Farm first. Everything else grows from it.',
    side: "We don't run separate businesses. We run a farm, and solve what the farm needs, in the order it needs it.",
    steps: [
      {
        no: '1',
        label: 'Grow',
        tone: 'leaf',
        title: 'KVI Greens',
        body: 'Crops, orchards, ponds and livestock on our own and partner farms, and produce sold under our own name.',
        cta: 'See what we grow',
        to: '/greens',
      },
      {
        no: '2',
        label: 'Build',
        tone: 'clay',
        title: 'KVI Infra',
        body: 'The water, roads, power, sheds and structures a working farm stands on. Farm infrastructure, not general construction.',
        cta: 'See what we build',
        to: '/infra',
      },
      {
        no: '3',
        label: 'Run',
        tone: 'sky',
        title: 'KVI Tech',
        body: 'Software that keeps land, labour, inputs, stock and cash in one place, starting with FarmGrid, which manages and operates farms.',
        cta: 'See the software',
        to: '/tech',
      },
      {
        no: '4',
        label: 'Offer',
        tone: 'harvest',
        title: 'To others',
        body: 'What proves itself on our ground becomes a product or service for other farms and businesses.',
        cta: 'See the products',
        to: '/products',
      },
    ],
    about: { label: 'More about KVI', to: '/about' },
  },
  farm: {
    eyebrow: 'Kaimur Farms · KVI Greens',
    title: 'Our farm, in Kaimur.',
    body: 'Kaimur Farms is an integrated farm development project from KVI Greens in Kaimur, India, worked on four farms.',
    // Each farm fills a screen: one cover photograph and three smaller ones.
    scenes: [
      {
        name: 'Madurna',
        body: 'Fish ponds, poultry and field crops such as paddy and mustard, worked together on one farm.',
        cover: farmPhotos.landscape,
        focus: '50% 60%',
        photos: [farmPhotos.fishHarvest, farmPhotos.poultryRun, farmPhotos.mustard],
        cta: 'See Madurna',
        to: '/greens#kaimur-farms-madurna',
      },
      {
        name: 'Dhangarha',
        body: 'A pond below the hill, young plantings along a netted boundary, and fields being prepared.',
        cover: dhangarhaPhotos.pondHill,
        focus: '50% 55%',
        photos: [dhangarhaPhotos.mulchedRow, dhangarhaPhotos.plantsTractor, dhangarhaPhotos.pondShed],
        cta: 'See Dhangarha',
        to: '/greens#kaimur-farms-dhangarha',
      },
      {
        name: 'Kamta',
        body: 'Our third farm, on the open plain north-east of Bhabua.',
        view: farmViews.kamta,
        cta: 'See Kamta',
        to: '/greens#kaimur-farms-kamta',
      },
      {
        name: 'Betari',
        body: 'Our fourth farm, on the plain west of Bhabua. It is under development.',
        view: farmViews.betari,
        cta: 'See Betari',
        to: '/greens#kaimur-farms-betari',
      },
    ],
    cta: { label: 'See Kaimur Farms', to: '/greens#kaimur-farms' },
  },
  rice: {
    chip: 'Pre-launch · first harvest',
    title: 'Mokari Gobindbhog Rice',
    body: 'A fragrant, short-grain aromatic rice named for Mokari village in Kaimur. The first product our farm sends out under our own name.',
    // The pack picture. Set to null to show the drawn pouch instead.
    image: ricePack,
    drawn: { name: 'Gobindbhog Rice', weight: 'Net weight 1 kg' },
    // Pack choice and pre-order: data/rice.js.
    more: { label: 'See the rice', to: '/greens/mokari-gobindbhog-rice' },
  },
  tech: {
    eyebrow: 'KVI Tech',
    title: 'Tested on our ground first.',
    lead: 'FarmGrid manages and operates farms. The same way of working now runs other kinds of businesses too.',
    featured: {
      eyebrow: 'Born on the farm',
      title: 'FarmGrid',
      body: 'Runs a farm as units (a field, an orchard block, a shed, a pond), each with its own activities, inputs, labour, costs and output, rolling up into one farm view.',
      visit: 'Visit FarmGrid',
      visitLabel: 'Visit FarmGrid (opens the FarmGrid website)',
      details: { label: 'Product details', to: '/products/farmgrid' },
      units: ['Field', 'Orchard', 'Shed', 'Pond'],
      oneView: 'One farm view',
    },
    others: 'The same approach, on other businesses',
    // Products shown with a real screen (first screen in products.js), then the rest as a list.
    showcase: ['dinegrid', 'buildgrid', 'bhattagrid', 'billgrid'],
    // Products in the grid, in this order. Each card shows the product's own
    // one-line promise (data/products/<id>.js).
    products: ['dinegrid', 'billgrid', 'campusgrid', 'bhattagrid', 'contractoros', 'buildgrid'].map((id) => ({ id })),
  },
  work: {
    title: 'Work under way.',
    // Project slugs from projects.js, shown with their existing statuses.
    slugs: ['kaimur-farms-madurna', 'kaimur-farms-dhangarha', 'kaimur-farms-kamta', 'kaimur-farms-betari', 'mokari-gobindbhog-rice', 'farmgrid', 'greens-farm-model', 'infra-farm-development'],
    verticalLabel: { greens: 'Greens', infra: 'Infra', tech: 'Tech' },
    lead: 'What we are building now, with its real status.',
    all: { label: 'All projects and initiatives', to: '/projects' },
  },
  closing: {
    title: 'Have land, a farm or an operation to plan?',
    sub: "Let's start with the ground.",
    whatsapp: `WhatsApp ${company.phone}`,
    email: 'Email us',
  },
}

/* ---------------------------------------------- Illustrative photographs */

// Open-licence photographs (credits in media.js, listed on /credits). Each
// caption says where the picture was taken, so none can pass for KVI's own.
export const scenes = {
  kaimurRange: { slot: 'kaimur-range', line: 'Our name comes from these hills.', note: 'The Kaimur Range.' },
  riceHarvest: { slot: 'rice-harvest', line: 'Every grain starts as a harvest.', note: 'Rice harvest in Raichur, Karnataka.' },
  paddySunset: { slot: 'paddy-sunset', line: 'Start with the ground.', note: 'Newly planted paddy in Nadia district, West Bengal.' },
  sprinklers: { slot: 'sprinklers', line: 'Water decides what a field can do.', note: 'Irrigation at Bhigwan, Maharashtra.' },
  farmgrid: { slot: 'aerial-farm', line: 'Many plots, one record.', note: 'Farm plots in Punjab, seen from above.' },
  dinegrid: { slot: 'tandoor', line: 'From the counter to the tandoor.', note: 'A tandoor in Meerut, Uttar Pradesh.' },
}

/* ---------------------------------------------------------------- About */

export const about = {
  title: 'A farm company, building outward from the ground.',
  intro:
    'KV Innovations is a farm company based in Kaimur, India. We grow on our own and partner farms, build the infrastructure those farms need, and write the software that runs them. When something works on our ground, we turn it into a product or service for other farms and businesses.',
  visionLabel: 'Vision',
  vision: 'To build a working model of modern farming in rural India, and share what works.',
  missionLabel: 'Mission',
  mission:
    'To solve real farm problems on our own land first, with field experience, farm infrastructure and software, then make those solutions available to others.',
  chainTitle: 'We build capabilities, operate real projects and commercialize what works.',
  verticalsTitle: 'Three ways of working the same ground.',
  founder: {
    eyebrow: 'Founder',
    // The founder block on /about shows only when both name and body are set.
    name: null,
    body: null,
    photo: photos.aboutFounder,
  },
  stateTitle: 'Long-term direction, stated plainly.',
  stateLead: 'We separate what operates today from what we are still building, and we will keep this page up to date as that changes.',
  state: [
    {
      status: 'operational',
      heading: 'What runs today',
      body: 'KVI Tech software platforms, including FarmGrid and the wider product portfolio.',
    },
    {
      status: 'development',
      heading: 'What we are developing',
      body: 'The KVI Greens partner farm model, Mokari Gobindbhog Rice and the KVI Infra farm development practice.',
    },
    {
      status: 'planned',
      heading: 'What we plan to pursue',
      body: 'Carbon credit project development, wider value addition, and smart farming and automation research.',
    },
  ],
  standsTitle: 'Where each part stands today',
  standsSoftware: { title: 'Business software for other industries', note: 'DineGrid, BillGrid, CampusGrid, BhattaGrid, ContractorOS, BuildGrid' },
  standsNote: 'Anything not listed here, including processing, storage, traceability, energy and housing, is not something KVI offers today. See',
  standsLink: 'projects and initiatives',
  rooted: {
    heading: 'Rooted in Kaimur.',
    body: 'The name comes from Kaimur, where KVI began. It reflects where the work started and the ground-level, practical approach that shaped it.',
  },
}

/* ---------------------------------------------------------------- Greens */

export const greens = {
  title: 'What our farm grows.',
  intro:
    'KVI Greens is the farm itself: growing, producing, processing and selling what the land gives, on our own and partner farms.',
  heroPhoto: farmPhotos.field,
  kaimurFarms: {
    eyebrow: 'Integrated farm development',
    title: 'Kaimur Farms',
    body: 'Kaimur Farms is an integrated farm development project from KVI Greens in Kaimur, India. It is worked on four farms: Madurna, Dhangarha, Kamta and Betari.',
    cta: 'Talk to us about farm development',
    farms: [
      {
        id: 'madurna',
        title: 'Kaimur Farms - Madurna',
        body: 'The first farm. Fish ponds, poultry and field crops such as paddy and mustard are worked together on one farm.',
        note: 'All photographs in this section are from Kaimur Farms - Madurna.',
        photos: [
          farmPhotos.pond,
          farmPhotos.fishHarvest,
          farmPhotos.fishCatch,
          farmPhotos.poultryShed,
          farmPhotos.rooster,
          farmPhotos.poultryRun,
          farmPhotos.chick,
          farmPhotos.mustard,
          farmPhotos.egrets,
          farmPhotos.dog,
        ],
      },
      {
        id: 'dhangarha',
        title: 'Kaimur Farms - Dhangarha',
        body: 'The second farm, beside a hill in Kaimur. It has a pond with a shed on its bank, a netted boundary with young plants growing along it, and fields prepared by tractor. Work here is under way.',
        note: 'All photographs and the film in this section are from Kaimur Farms - Dhangarha.',
        photos: [
          dhangarhaPhotos.pondHill,
          dhangarhaPhotos.pondNet,
          dhangarhaPhotos.pondShed,
          dhangarhaPhotos.mulchedRow,
          dhangarhaPhotos.tilling,
          dhangarhaPhotos.tillingPlants,
          dhangarhaPhotos.plantsTractor,
        ],
        film: {
          src: dhangarhaFilm,
          poster: dhangarhaFilmPoster,
          label: 'A tractor preparing a field at Kaimur Farms - Dhangarha',
          caption: 'A tractor preparing a field beside the boundary net. Kaimur Farms - Dhangarha, 10 seconds, no sound.',
        },
      },
      {
        // No photographs or farm details supplied yet: say only where it is.
        id: 'kamta',
        title: 'Kaimur Farms - Kamta',
        body: 'The third farm, on the open plain north-east of Bhabua, the district town of Kaimur. Work here is under way.',
        view: farmViews.kamta,
      },
      {
        // No photographs or farm details supplied yet, as for Kamta.
        id: 'betari',
        title: 'Kaimur Farms - Betari',
        body: 'The fourth farm, on the plain west of Bhabua, the district town of Kaimur. It is under development.',
        view: farmViews.betari,
      },
    ],
  },
  chainTitle: 'From production to commercialization.',
  product: {
    statusLine: (p) => `${p.status}, offered by ${p.offeredBy}`,
    packs: (p) => `Planned retail packs: ${p.packSizes.join(' and ')}.`,
    cta: 'Register interest',
    more: 'About the rice',
  },
  tagline: 'Farms · Food · Sustainability',
  scopeTitle: 'What KVI Greens covers.',
  scopeNote: 'This is what the farm works on. Not every activity operates commercially today.',
  partnersTitle: 'Working with farm owners.',
  partnersCta: 'Discuss a farm partnership',
}

/* ---------------------------------------------------------------- Rice */

// Mokari Gobindbhog Rice page. Shared facts come from featuredProduct. No
// price, nutrition figures, licence numbers or temple claims.
export const ricePage = {
  eyebrow: 'KVI Greens · Pre-launch',
  line: 'The fragrance of Mokari.',
  back: 'All of KVI Greens',
  factsTitle: 'The product',
  facts: [
    ['Variety', 'Gobindbhog, a short-grain aromatic rice'],
    ['Grown in', 'Mokari, Kaimur, India'],
    ['Planned packs', '500 g and 1 kg'],
    ['Status', 'Pre-launch, not yet on sale'],
    ['Offered by', 'KVI Greens, part of KV Innovations'],
  ],
  usesEyebrow: 'In the kitchen',
  usesTitle: 'A small grain with a big fragrance.',
  usesNote: 'Illustrative photographs. The dishes shown were not cooked with Mokari Gobindbhog Rice.',
  uses: [
    { title: 'Kheer', slot: 'kheer', body: 'The preparation Gobindbhog is traditionally known for: the short grain cooks soft in milk.' },
    { title: 'Pulao', slot: 'pulao', body: 'An aromatic base where the rice is meant to be noticed.' },
    { title: 'Festive dishes', slot: 'festive-kheer', body: 'A fitting rice for special festive cooking.' },
  ],
  tradeTitle: 'Buying for a shop, kitchen or institution?',
  tradeBody: 'Distributors, retailers, restaurants and institutional buyers can register interest before launch.',
  tradeCta: 'Talk to KVI Greens',
  farms: 'Kaimur Farms',
}

/* ---------------------------------------------------------------- Infra */

export const infra = {
  title: 'Building the ground that work stands on.',
  lead: 'Farm infrastructure, not general construction: we plan and build what our own farm needs first, then do the same for others.',
  introTitle: 'Infrastructure designed around how a farm works.',
  intro: [
    'KVI Infra is not a general civil contractor or a real-estate business. Its focus is infrastructure made specifically for agricultural operations.',
    'Every plan starts from what the land will produce, then sets out water, access, power and structures to suit.',
  ],
  planTitle: 'An integrated farm master plan',
  planNote: 'Illustrative drawing, not a KVI project.',
  planTitleDesktop: 'Illustrative farm master plan with ponds, poultry sheds, a pack house, polyhouses, orchards, a nursery, roads and a canal',
  planTitleMobile: 'Illustrative farm master plan, cropped to ponds, poultry sheds, a pack house and polyhouses',
  onFarm: {
    eyebrow: 'On our own farm',
    title: 'Water first.',
    body: 'Ponds and irrigation lines at Kaimur Farms - Madurna and Dhangarha, the KVI Greens integrated farm development project in Kaimur, India.',
  },
  structuresTitle: 'Purpose-built agricultural structures.',
  structuresNote: 'Illustrative sections, not to scale.',
  scopeTitle: 'What KVI Infra covers.',
  scopeNote: 'This is the scope of the work. Completed projects will be listed under Projects as they are delivered.',
  stagesTitle: 'Planning a new farm, or expanding one?',
  stagesCta: 'Discuss a farm project',
}

/* ---------------------------------------------------------------- Tech */

export const tech = {
  title: 'Software built on our own farm first.',
  intro:
    'KVI Tech started with FarmGrid, which manages and operates farms. The same approach now powers products for restaurants, billing, schools and colleges, brick kilns, contractors and more.',
  recordsTitle: 'A farm is a business that needs its records in one place.',
  records: [
    'Land, labour, inputs, animals, stock and cash usually sit in separate notebooks. Agricultural digitalization starts by bringing them into one system.',
    'We build software for operations we understand, and test it against real farm and business work.',
  ],
  farmgrid: {
    visit: 'Visit FarmGrid',
    details: 'Product details',
    coversTitle: 'What it covers',
  },
  changesTitle: 'What software changes on a farm.',
  changesNote: 'What FarmGrid is built to do, as set out in its own documentation. It describes the design, not measured results.',
  problemLabel: 'The problem',
  answerLabel: 'In FarmGrid',
  // Source: the FarmGrid repository README. Describe design, never outcomes.
  changes: [
    {
      problem: 'Land, labour, inputs, animals and cash sit in separate notebooks.',
      answer: 'One structure: organization, farm, unit, batch, activity, resources and financials, so every record belongs to something.',
    },
    {
      problem: 'A mixed farm does not fit software built for one crop.',
      answer: 'Unit types and custom fields are configured by the client with no code deployment, so a field, an orchard block, a shed or a pond each keep the records that suit them.',
    },
    {
      problem: 'It is hard to see which part of the farm makes or loses money.',
      answer: 'Activities, inputs, labour and costs roll up into farm, unit and batch profit-and-loss reporting.',
    },
    {
      problem: 'Production is tracked differently on every unit.',
      answer: 'One production-records engine handles milk yield, egg count, weight, feed, mortality and other record types the farm defines.',
    },
  ],
  portfolioTitle: 'Beyond the farm.',
  portfolioNote: 'The same way of building now runs other kinds of businesses. These are software products, sold as software.',
  capabilitiesTitle: 'Technology capabilities.',
  capabilitiesNote: 'Live capabilities are in use in KVI products today. Research means we are studying the area and have not released it.',
  ctaTitle: 'Need software for a farm or a business?',
  cta: 'Talk to KVI Tech',
}

/* ---------------------------------------------------------------- Products */

export const productsPage = {
  newEyebrow: 'New',
  title: 'Software that started on the farm.',
  lead: 'FarmGrid runs farm operations. The rest of the portfolio carries the same approach to other industries.',
  details: 'Product details',
  portfolioTitle: 'Technology portfolio',
  why: 'Why a farm company builds billing and school software: KVI Tech is a software team first. Building and running products for other industries keeps the engineering practice real, and FarmGrid benefits from it. These products are sold as software, not as agricultural businesses.',
  aboutTech: 'About KVI Tech',
}

export const productPage = {
  attribution: (p) => `A KVI Tech product. ${p.category}.`,
  demo: 'Book a demo on WhatsApp',
  demoLabel: (p) => `Book a demo of ${p.name} on WhatsApp (opens WhatsApp)`,
  open: (p) => `Open ${p.name}`,
  openLabel: (p) => `Open ${p.name} (its own website, opens in a new tab)`,
  features: 'Key features',
  noScreensTitle: (p) => `${p.name} on screen.`,
  noScreens: (p) => `Screens from ${p.name} are being prepared. Open ${p.name} to see it as it is today, or ask us for a demo.`,
  faqTitle: 'Questions',
  builtFor: 'Built for',
  visit: (p) => `Visit ${p.name}`,
  ask: (p) => `Ask about ${p.name}`,
  windowsApp: 'Windows app',
  devicesLink: 'Desktop and mobile',
  devicesTitle: (p) => `${p.name} on your devices.`,
  devicesNote: (p) => `The Windows app and the installable screens are not store apps. They open the same ${p.name} web application, so they need an internet connection and your existing account.`,
  covers: 'What it covers',
  screensTitle: 'On screen.',
  surfacesTitle: (p) => `Where ${p.name} works.`,
  workflow: 'Workflow',
  all: 'All KVI Tech products',
  desktop: {
    intro: (d, p) =>
      `${d.name} gives ${p.name} its own Windows application window, with a desktop shortcut and a Start Menu entry. It opens the same ${p.name} web application, so it needs an internet connection, and you sign in with your existing ${p.name} account. Your data stays in ${p.name}.`,
    facts: (d) => [
      ['Version', `${d.version} · released ${d.released}`],
      ['Platform', d.platform],
      ['Download', d.format],
      ['File size', d.size],
    ],
    download: 'Download for Windows',
    downloadLabel: (d) => `Download ${d.name} ${d.version} for Windows (ZIP, ${d.size})`,
    meta: (d) => `ZIP · ${d.size} · Windows 64-bit`,
    installTitle: 'Install',
    steps: (d, p) => [
      'Download the ZIP.',
      'Extract the archive.',
      `Run ${d.installer}.`,
      'Follow the installer instructions.',
      `Launch ${d.name} and sign in with your existing ${p.name} account.`,
    ],
    warning:
      'The installer is not yet code-signed, so Windows SmartScreen may show a warning before it runs. Make sure the file came from kvinnovations.in, then choose More info and Run anyway. Keep Windows security features switched on.',
    sha: (d) => `SHA-256 of ${d.installer}:`,
  },
}

/* ---------------------------------------------------------------- Projects */

export const projectsPage = {
  listTitle: 'Project list',
  title: 'Work under way.',
  lead: 'Each entry carries a status, so it is always clear what runs today and what is still ahead.',
  all: 'All',
  filterLabel: 'Filter by part of KVI',
  note: 'Completed farm and infrastructure projects will be added here, with locations and photographs, as they are delivered.',
}

/* ---------------------------------------------------------------- Innovation */

export const innovation = {
  title: 'Innovation grounded in real operations.',
  lead: 'We build for real farm work first, and we say plainly what is live and what is still research.',
  areas: [
    {
      id: 'software',
      title: 'Software innovation',
      body: 'We build software for operations we understand, then test it against real farm and business work. Farm management, restaurant, billing, education, brick kiln and contractor products are live today.',
      items: ['Farm management software', 'Agricultural ERP solutions', 'Inventory and resource management'],
      link: { to: '/products', label: 'See the product portfolio' },
    },
    {
      id: 'automation',
      title: 'Automation',
      body: 'Farm automation and IoT-based smart farming are areas we are studying. They are research, not products, and nothing here is offered for sale.',
      items: ['Farm automation', 'IoT and smart farming', 'Digital farm monitoring'],
    },
    {
      id: 'ai',
      title: 'Applied AI',
      body: 'AI-powered agricultural applications are at the research stage. We will describe them as products only when they exist and work.',
      items: ['AI-powered agricultural applications', 'Agricultural supply-chain technology'],
    },
  ],
  agriculture: {
    title: 'Agricultural innovation',
    body: 'KVI Greens and KVI Infra develop integrated farms, from planning and structures to operations and value addition. Current work and its status is listed on the projects page.',
    link: 'Projects and initiatives',
  },
  sustainabilityTitle: 'Sustainable development',
  ctaTitle: 'Working on something that fits?',
  cta: 'Talk to KVI Tech',
}

/* ---------------------------------------------------------------- Insights */

export const insightsPage = {
  title: 'Insights',
  lead: 'Articles and updates from the KVI farm.',
  empty: 'No articles yet. For current work, see',
  emptyLink: 'projects and initiatives',
  filter: 'Filter articles by topic',
  all: 'All',
  hindi: 'हिंदी',
  back: 'All articles',
}

/* ---------------------------------------------------------------- Contact */

export const contactPage = {
  title: 'Talk to us.',
  lead: 'Tell us about your land, farm, project or idea, and we will reply by email or phone.',
  email: 'Email',
  phone: 'Phone and WhatsApp',
  companyLabel: 'Company',
}

export const contactForm = {
  formLabel: 'Enquiry form',
  type: 'Enquiry type',
  name: 'Name',
  email: 'Email',
  phone: 'Phone (optional)',
  organisation: 'Organisation or farm (optional)',
  message: 'Message',
  productMessage: (name) => `I'd like to know more about ${name}.`,
  errors: {
    name: 'Enter your name.',
    email: 'Enter your email.',
    emailInvalid: 'Enter a valid email address.',
    message: 'Add a little more detail (at least 10 characters).',
  },
  submit: 'Send enquiry',
  submitting: 'Sending…',
  failed: `The enquiry could not be sent. Try again, or email us at ${company.email}.`,
  sentTitle: 'Your enquiry has been sent.',
  sentBody: (email) => `We will reply to ${email}.`,
  draftTitle: 'One more step: send it from your email app.',
  draftBody: `Your message is ready as an email to ${company.email}. Open it in your email app and press send. You can also reach us by phone or WhatsApp.`,
  openEmail: 'Open in email app',
  whatsappInstead: 'WhatsApp instead',
  deliveryNote: deliversDirectly
    ? `Your enquiry is sent to the KVI team at ${company.email}. We reply by email or phone.`
    : `Sending prepares your enquiry as an email to ${company.email} in your email app. Press send there to deliver it. We reply by email or phone.`,
}

/* ---------------------------------------------------------------- Legal */

export const legal = {
  privacy: {
    title: 'Privacy Policy',
    // Interim notice. Keep every sentence literally true of the deployed site.
    body: [
      `This website is an informational site for ${company.legalName}. It does not set cookies and does not use advertising or analytics trackers.`,
      'Fonts, photographs and video are served from our own server. Our web server keeps standard access logs (IP address, page requested, browser) for security and operations.',
      deliversDirectly
        ? 'When you submit the enquiry form, your details are delivered to us by a form-processing service.'
        : 'The enquiry form does not send anything to our servers: it prepares an email in your own email app, and you decide whether to send it.',
      'When you contact us by email, phone, WhatsApp or the enquiry form, we use the details you provide only to respond to your enquiry. We do not sell them.',
      'A full privacy policy is being prepared. For any question about your information in the meantime, write to us at the address below.',
    ],
  },
  terms: {
    title: 'Terms',
    body: [
      `The content on this website is provided for general information about ${company.legalName} and its work. It may be updated or changed at any time.`,
      'Nothing on this site is an offer, a commitment, or professional advice.',
      'Full terms of use are being prepared. For any question in the meantime, write to us at the address below.',
    ],
  },
}

export const credits = {
  title: 'Credits.',
  dataTitle: 'Open data',
  dataLead: 'The 3D valley and the year on our home page are made from these open sources.',
  photosTitle: 'Photographs and film',
  lead: 'The open data behind our 3D valley, and the free-licence photographs we use. Photographs not captioned Kaimur Farms are images from Wikimedia Commons. They are illustrative and do not show KVI projects.',
  by: 'By',
  licence: 'Licence:',
  original: 'Original on Wikimedia Commons',
  changes: 'Changes:',
  videoTitle: 'A road between a big green agriculture field',
  videoBody: 'Video from Mixkit, free for commercial use without attribution.',
  source: 'Source',
  note: "Photographs under CC BY-SA remain under that licence in the form shown here. Drawings and plates on this site are KVI's own.",
}

export const notFound = {
  title: 'Page not found.',
  lead: 'This address does not exist on our site. It may have moved.',
  cta: 'Go to the homepage',
}

/* ---------------------------------------------------------------- Data */

export { company, whatsappUrl, operatingChain, buildStages, sustainability, sustainabilityNote } from './company.js'
export {
  verticals,
  verticalById,
  greensScope,
  greensChain,
  greensChainNote,
  techCapabilities,
  infraScope,
  infraTypologies,
  featuredProduct,
  partnershipModels,
} from './verticals.js'
export { allProducts, products, hasPage, productBySlug, productPath, productsNote, agriProduct, newProduct, adjacentProducts } from './products.js'
export { projects, statuses } from './projects.js'
export { partnerAudiences, contactPath } from './contact.js'
