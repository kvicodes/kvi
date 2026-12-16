// ---------------------------------------------------------------------------
// Government registration and business identity.
//
// One place for every registration fact the site states. Components read from
// here, so a value added here appears everywhere it belongs.
//
// `udyamNumber` and `classification` are left empty on purpose. While empty,
// nothing is shown for them (no placeholder, no label). To publish them, copy
// them exactly from the Udyam certificate:
//   udyamNumber:    'UDYAM-XX-00-0000000'
//   classification: 'Micro' | 'Small' | 'Medium'
// Never guess either value, and never add a date or a certificate detail that
// is not on the certificate.
//
// KVI Greens, KVI Tech and KVI Infra are verticals (brands) of the one
// enterprise. They do not hold separate registrations. Do not state otherwise.
// ---------------------------------------------------------------------------

export const registration = {
  enterpriseName: 'KV Innovations',
  constitution: 'Proprietorship',
  state: 'Bihar',
  district: 'Kaimur',
  location: 'Bhabua, Kaimur, Bihar, India',
  gstRegistered: true,
  udyamRegistered: true,
  authority: 'Ministry of Micro, Small and Medium Enterprises, Government of India',
  authorityShort: 'Ministry of MSME, Government of India',
  udyamNumber: '',
  classification: '',
}

const r = registration

export const registrationText = {
  // Footer block.
  footerStatus: 'Udyam Registered Enterprise',
  footerAuthority: `Registered under the ${r.authority}.`,
  footerLine: `${r.gstRegistered ? 'GST Registered' : ''}${r.gstRegistered ? ' · ' : ''}${r.state}, India`,
  // About section.
  title: 'Government Registrations & Business Identity',
  summary: `A Udyam Registered ${r.constitution} Enterprise based in ${r.state}, India.`,
  structureTitle: 'One enterprise, three verticals',
  structureBody:
    'KV Innovations operates through three business verticals. They are brands under KV Innovations, not separate incorporated companies, and none of them holds a separate registration.',
  structure: [
    { name: 'KVI Greens', body: 'Agriculture, food products, sustainability and carbon-credit initiatives.' },
    { name: 'KVI Tech', body: 'Software development, SaaS platforms, AI and digital solutions.' },
    { name: 'KVI Infra', body: 'Infrastructure, construction and related project activities.' },
  ],
  note: 'Registration is a statutory record of the enterprise. It is not an endorsement by, or a partnership with, the Government of India.',
}

// Rows for the About section, in display order. Rows without a value are left out.
export const registrationRows = [
  ['Enterprise name', r.enterpriseName],
  ['Constitution', r.constitution],
  ['State', r.state],
  ['District', r.district],
  ['Principal location', r.location],
  ['GST status', r.gstRegistered ? 'Registered' : ''],
  ['MSME status', r.udyamRegistered ? 'Udyam Registered' : ''],
  ['Udyam registration number', r.udyamNumber],
  ['Enterprise classification', r.classification],
  ['Registering authority', r.authorityShort],
].filter(([, v]) => v)
