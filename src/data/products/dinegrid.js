// dinegrid: see src/data/products.js for the rules every product file follows.

export default {
  // Source: the DineGrid repository (README, docs/development/backlog.md and
  // commit history as of 2026-12-05). Public site verified responding (HTTP
  // 200) on 2026-12-05. Claim only stories marked done or partly done there.
  id: 'dinegrid',
  name: 'DineGrid',
  category: 'Restaurant ERP, POS & hospitality',
  sector: 'Hospitality',
  summary:
    'Restaurant software for counter billing with GST, table service, the kitchen and online ordering, in English and Hindi.',
  // One line for cards and the top of the product page.
  promise: 'Counter, tables, kitchen and online orders on one order book.',
  audience: 'Restaurants, cafés, bakeries and quick-service counters, starting in India.',
  intro:
    'DineGrid keeps a restaurant on one order book. A bill rung up at the counter, a round taken at a table, a guest’s QR order and an order from the restaurant’s own website all reach the same menu, kitchen, billing and reports.',
  surfaces: [
    { title: 'Counter', body: 'Fast billing with GST, discounts with approval limits, cash, UPI and card recorded, and cashier shifts.' },
    { title: 'Tables', body: 'Floor plans, rounds, table moves and joins, split bills, and a waiter screen for the phone.' },
    { title: 'Kitchen', body: 'Orders routed to stations, a kitchen display with timers, and printed kitchen tickets.' },
    { title: 'Guests', body: 'An ordering website for each restaurant and table QR codes, with staff accepting every order.' },
  ],
  workflow: ['Menu', 'Order', 'Kitchen', 'Serve', 'Bill', 'Payment', 'Reports'],
  features: [
    'Menu with categories, variants and add-ons, and CSV import',
    'Counter billing with GST, credit notes and refunds, printed on 80 mm, 58 mm or A4',
    'Floors, tables, kitchen stations and kitchen display',
    'Online ordering for pickup and delivery, and table QR ordering',
    'Stock items, receipts, wastage, counts and own-farm produce',
    'Branches, staff roles, manager approvals, an activity log and reports with CSV download',
  ],
  scope:
    'DineGrid is new and still being completed. It needs an internet connection, has no online payment gateway (online orders are paid on delivery or pickup) and does not file GST returns. The waiter, kitchen display and stock features are early versions.',
  connection:
    'Farm to table: a restaurant that grows its own food can receive that harvest into DineGrid stock.',
  // Real screens from the live demo restaurant (sample data), cropped from
  // browser screenshots. Files: src/assets/products/dinegrid-*.webp.
  screens: [
    { key: 'counter', alt: 'DineGrid counter billing screen: dishes with photos and prices, and a current bill holding Dal Tadka and Tandoori Roti with an items total and a charge button.', caption: 'Counter billing: one tap adds a dish, quantities change on the bill, and the total is ready to charge.' },
    { key: 'store', alt: 'The ordering website for a demo restaurant, with pickup and home delivery choices and a menu grouped into Starters and Biryani.', caption: 'The restaurant’s own ordering website, with pickup or home delivery.' },
    { key: 'shift', alt: 'DineGrid bill panel with counter sale, takeaway, dine-in and home delivery tabs, and a shift and cash drawer box with a Close shift button.', caption: 'Bill types, hold and resume, and cashier shifts with a cash count.' },
  ],
  screensNote: 'Screens from the demo restaurant with sample data. Dish photos are samples, credited on the screen.',
  // Source: DineGrid repo, frontend/src/components/device-apps.tsx and backlog
  // DG-802, DG-1003, DG-1004 (2026-12-09). The Windows app is the Tauri shell in the
  // DineGrid repo's desktop/ folder; the kitchen tablet and waiter phone have no
  // store app, only installable web screens.
  deviceApps: [
    { title: 'Windows counter', kind: 'Desktop', body: 'Install the Windows app below. It opens DineGrid Billing and DineGrid Kitchen full screen and prints without a print window. Without the app, a setup file from Your account adds the same two desktop icons using Chrome or Edge.', status: 'Not yet tried on a Windows counter.' },
    { title: 'Kitchen tablet', kind: 'Tablet', body: 'The kitchen screen installs from the browser menu with its own icon and keeps the screen on while it is open.', status: 'Not yet tried on a real tablet.' },
    { title: 'Waiter’s phone', kind: 'Mobile', body: 'The waiter screen installs on a phone’s home screen: tables, orders with notes and ready-to-serve. It needs an internet connection.', status: 'Not yet tried on a real phone.' },
  ],
  // Built from the DineGrid repo (commit 1d8bfb2, desktop/) on 2026-12-09 and
  // published byte-for-byte; update every field together.
  desktopApp: {
    name: 'DineGrid Desktop',
    version: '0.1.0',
    released: '9 December 2026',
    platform: 'Windows 10 and Windows 11, 64-bit',
    format: 'ZIP archive containing an NSIS installer (.exe)',
    href: '/downloads/dinegrid-desktop-0.1.0-x64-1.zip',
    size: '1.8 MB',
    bytes: 1882024,
    installer: 'DineGrid-Desktop-0.1.0-x64-setup.exe',
    installerSha256: 'e3b7319c5f5a91936264c21cc002e0e8fd41175de6da3054c07f2e678edca220',
    note: 'Early version, not yet tried on a Windows counter or with a receipt printer. Bills and kitchen tickets still print through the browser’s printing; direct printer and cash drawer support is built into the app but not yet used by DineGrid.',
  },
  url: 'https://dinegrid.kvinnovations.in/',
  // Pre-filled WhatsApp message for "Book a demo on WhatsApp".
  demoMessage: "Hi KVI, I'd like a demo of DineGrid for my restaurant.",
  // TODO(content): pricingNote, e.g. 'Starting from ₹… a month' or 'Free trial'. Shown only when set.
  // TODO(content): faq, e.g. [{ q: '…', a: '…' }]. Shown only when set.
  status: 'live',
  listed: true,
}
