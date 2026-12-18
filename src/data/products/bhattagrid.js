// bhattagrid: see src/data/products.js for the rules every product file follows.

export default {
  id: 'bhattagrid',
  name: 'BhattaGrid',
  category: 'Brick-kiln operations management',
  sector: 'Infrastructure & construction',
  summary:
    'An ERP for brick-kiln businesses — from production stages through sale, dispatch and collection.',
  // One line for cards and the top of the product page.
  promise: 'A brick-kiln season from Pathai to collection, with labour and khata kept straight.',
  audience: 'Brick-kiln owners and operators.',
  intro:
    'BhattaGrid follows a kiln season the way it actually runs — moulding, loading, firing and unloading, then grading, stock, sale, dispatch and collection — with labour, fuel, khata and cash managed around it.',
  workflow: ['Pathai', 'Bharai', 'Jalai', 'Nikasi', 'Grading', 'Stock', 'Sale', 'Dispatch', 'Collection'],
  features: [
    'Season, kiln and location set-up',
    'Production stages from Pathai to Nikasi, then grading and stock',
    'Sales, dispatch and collections',
    'Labour work, advances, settlements and balances',
    'Fuel, khata, cash and assets',
    'Compliance documents and notifications',
  ],
  // Real screens from the demo account (BhattaGrid's seed_demo_bhatta data),
  // cropped from browser screenshots. Files: src/assets/products/bhattagrid-*.webp.
  screens: [
    { key: 'bhLabour', alt: 'BhattaGrid labour balances for a demo brick kiln: two Pathai teams, each with advance given, work earned, amount settled and what the business still owes them, with a hisab statement link and a Settle button.', caption: 'Labour balances: advance given, work earned and amount settled for each team, with a hisab statement.' },
    { key: 'bhCompliance', layout: 'full', alt: 'BhattaGrid compliance documents: vehicle insurance, soil mining permit, factory licence and pollution board consents, each with its number, expiry date and an Expired, Expiring soon or Active label.', caption: 'Compliance documents: permits, licences and consents, with what has expired and what is about to.' },
    { key: 'bhKilns', layout: 'half', alt: 'BhattaGrid kilns list: two zig-zag kilns, one at Bhabua and one at Mohania, both running, with the capacity of each in bricks per batch.', caption: 'Every kiln, with its type, capacity and whether it is running.' },
    { key: 'bhSeasons', layout: 'half', alt: 'BhattaGrid seasons list: season 2026-27 running, and seasons 2025-26 and 2024-25 closed.', caption: 'Work is kept season by season, and a finished season is closed.' },
    { key: 'bhStart', layout: 'half', alt: 'BhattaGrid get started list: add your location, add your kiln and start a production season are ticked, and add your team is still to do.', caption: 'Four steps to get started: location, kiln, season and team.' },
    { key: 'bhAssets', layout: 'half', alt: 'BhattaGrid assets list: a diesel generator, two induced draft fans and a JCB backhoe, each with its unit and an Operating label.', caption: 'Machinery and kiln equipment, by unit and condition.' },
  ],
  screensNote: 'Screens from a demo account with sample data.',
  url: 'https://bhattagrid.kvinnovations.in/',
  // Pre-filled WhatsApp message for "Book a demo on WhatsApp".
  demoMessage: "Hi KVI, I'd like a demo of BhattaGrid for my brick kiln.",
  // TODO(content): pricingNote, e.g. 'Starting from ₹… a month' or 'Free trial'. Shown only when set.
  // TODO(content): faq, e.g. [{ q: '…', a: '…' }]. Shown only when set.
  status: 'live',
  listed: true,
}
