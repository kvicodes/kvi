// ---------------------------------------------------------------------------
// KVI Tech product portfolio.
//
// These are PRODUCTS built by KVI Tech — not separate KVI businesses. Every
// surface that shows them carries the "KVI Tech product" attribution.
//
// Source of truth for product facts: each product's own repository README on
// the KVI host. Describe only what the product actually does today; scope
// notes call out what is explicitly NOT included yet.
//
// `url` — the product's live public site. Only set when the domain is routed
//         by kvi-proxy and responds. Never invent URLs.
// `listed: false` — named in the portfolio but with no link and no product page.
// `page: false` — listed (linked to its live site) but with no product page,
//         because the product's README gives no facts to describe it with.
// Order here is the order shown everywhere.
// ---------------------------------------------------------------------------

export const allProducts = [
  {
    id: 'farmgrid',
    name: 'FarmGrid',
    category: 'Farm operations & management',
    sector: 'Agriculture',
    summary:
      'Manages and operates farms in one configurable system: units, activities, inventory, labour, finance and production records.',
    audience:
      'Farm owners and farm businesses running crops, orchards, dairy, poultry, aquaculture, mushroom or other operations.',
    intro:
      'FarmGrid models a farm as configurable units — a field, an orchard block, a shed, a pond — so one platform can run very different kinds of farming. Each unit carries its own activities, inputs, labour, costs and production records, and rolls up into farm-level reporting.',
    modules: [
      'Configurable unit types and custom fields',
      'Assets and batches',
      'Field activities',
      'Inventory and materials',
      'Labour',
      'Finance',
      'Production records — milk yield, egg count, weight, feed, mortality and more',
      'Reporting with farm, unit and batch P&L',
    ],
    connection:
      'FarmGrid is the product closest to KVI’s agricultural focus: software for the kind of farm operations KVI Greens works to develop.',
    url: 'https://farmgrid.kvinnovations.in/',
    status: 'live',
    listed: true,
  },
  {
    // Source: the DineGrid repository (README, docs/development/backlog.md and
    // commit history as of 2026-12-05). Public site verified responding (HTTP
    // 200) on 2026-12-05. Claim only stories marked done or partly done there.
    id: 'dinegrid',
    name: 'DineGrid',
    category: 'Restaurant ERP, POS & hospitality',
    sector: 'Hospitality',
    summary:
      'Restaurant software for counter billing with GST, table service, the kitchen and online ordering, in English and Hindi.',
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
    modules: [
      'Menu with categories, variants and add-ons, and CSV import',
      'Counter billing with GST, credit notes and refunds',
      'Bill printing on 80 mm, 58 mm and A4',
      'Floors, tables, kitchen stations and kitchen display',
      'Online ordering for pickup and delivery, and table QR ordering',
      'Stock items, receipts, wastage, counts and own-farm produce',
      'Branches, staff roles, manager approvals and an activity log',
      'Sales, item, payment, tax and shift reports with CSV download',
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
    status: 'live',
    listed: true,
  },
  {
    id: 'billgrid',
    name: 'BillGrid',
    category: 'Billing, inventory & accounting',
    sector: 'Business & finance',
    summary:
      'Cloud billing, inventory and accounting for Indian small and medium businesses.',
    audience:
      'Small and medium businesses that need GST-ready invoicing, stock control and proper books in one place.',
    intro:
      'BillGrid covers the daily commercial cycle — customers, suppliers, products, invoices, purchase bills, receipts and payments — on top of a real stock ledger, with double-entry accounting generated automatically from every finalised document.',
    modules: [
      'GST-ready sales invoices and purchase bills',
      'Customers, suppliers and products with a stock ledger',
      'Receipts, supplier payments and expenses',
      'Sales and purchase returns, credit and debit notes',
      'Double-entry accounting — ledger, trial balance, P&L, balance sheet',
      'Reports with CSV export; invoice PDFs in A4 and 80 mm retail formats',
    ],
    scope:
      'GST return filing (GSTR-1/3B), e-invoicing and e-way bills are not part of the current release.',
    // Real screens from the demo account, cropped from browser screenshots.
    // Third-party names, phones and GSTIN in the supplier PDF are pixelated in
    // the image file itself. Files: src/assets/products/billgrid-*.webp.
    screens: [
      { key: 'bgDashboard', alt: 'BillGrid dashboard for a demo business: overdue invoices, out-of-stock items and a draft invoice to act on, then sales, receivables, payables and a sales trend chart.', caption: 'Dashboard: what needs action today, then sales, money owed, money due and stock.' },
      { key: 'bgInvoice', layout: 'full', alt: 'BillGrid new sales invoice with a barcode and product search box, two items with HSN codes, stock and GST, and CGST and SGST totals.', caption: 'Sales invoice with barcode or product search, HSN, stock on hand and GST worked out.' },
      { key: 'bgPurchases', layout: 'full', alt: 'BillGrid purchase bills list with purchased, paid and outstanding totals and a table of supplier bills marked unpaid or paid.', caption: 'Purchase bills: what was bought, what is paid and what is still outstanding.' },
      { key: 'bgImport', layout: 'full', alt: 'BillGrid import review: a supplier PDF invoice on the left with private details blurred, and the lines read from it matched to products on the right.', caption: 'Supplier invoice import: check what BillGrid read against the document, then approve it.' },
    ],
    screensNote: 'Screens from a demo account. Names, phone numbers and GSTIN on the supplier document are blurred.',
    url: 'https://billgrid.kvinnovations.in/',
    status: 'live',
    listed: true,
    // Windows launcher for the same web app (BillGrid repo, desktop/). The ZIP in
    // public/downloads/ is the CI artifact from kvicodes/BillGrid Actions run
    // 42763101377, published byte-for-byte; update every field together.
    desktopApp: {
      name: 'BillGrid Desktop',
      version: '0.1.0',
      released: '10 November 2026',
      platform: 'Windows 10 and Windows 11, 64-bit',
      format: 'ZIP archive containing an NSIS installer (.exe)',
      href: '/downloads/billgrid-desktop-0.1.0-x64-1.zip',
      size: '3.0 MB',
      bytes: 3137194,
      installer: 'BillGrid-Desktop-0.1.0-x64-setup.exe',
      installerSha256: '9a0d479ab918702d03ebc932fd3b246d09e22c3aa7cd182a04ebff55819dc2b7',
    },
  },
  {
    id: 'campusgrid',
    name: 'CampusGrid',
    category: 'Education & campus management',
    sector: 'Education',
    summary:
      'An operational ERP for schools and colleges: students, staff, attendance, fees and accounts.',
    audience: 'Schools and colleges. An institute registers as either a school or a college.',
    intro:
      'CampusGrid runs the operational core of a school or college: students and staff, the academic structure, attendance, fees and a full accounting ledger — with reports and exports for administrators.',
    modules: [
      'Students, faculty, staff, users and roles',
      'Departments, programmes, semesters, subjects, sections and timetable',
      'Attendance with audited changes and low-attendance tracking',
      'Fee structures, scholarships, invoicing, receipts and dues',
      'Double-entry accounting with the full statement set',
      'Reports with CSV and PDF export, bulk CSV import, documents and photos',
    ],
    scope:
      'Payroll processing, examinations, hostel, library, transport and online admissions are outside the current release.',
    url: 'https://campusgrid.kvinnovations.in/',
    status: 'live',
    listed: true,
  },
  {
    id: 'bhattagrid',
    name: 'BhattaGrid',
    category: 'Brick-kiln operations management',
    sector: 'Infrastructure & construction',
    summary:
      'An ERP for brick-kiln businesses — from production stages through sale, dispatch and collection.',
    audience: 'Brick-kiln owners and operators.',
    intro:
      'BhattaGrid follows a kiln season the way it actually runs — moulding, loading, firing and unloading, then grading, stock, sale, dispatch and collection — with labour, fuel, khata and cash managed around it.',
    workflow: ['Pathai', 'Bharai', 'Jalai', 'Nikasi', 'Grading', 'Stock', 'Sale', 'Dispatch', 'Collection'],
    modules: [
      'Season, kiln and location set-up',
      'Production stages from Pathai to Nikasi',
      'Grading and stock',
      'Sales, dispatch and collections',
      'Labour work, advances, settlements and balances',
      'Fuel',
      'Khata, cash, assets and compliance',
      'Notifications',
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
    status: 'live',
    listed: true,
  },
  {
    id: 'contractoros',
    name: 'ContractorOS',
    category: 'Contractor & construction operations',
    sector: 'Infrastructure & construction',
    summary:
      'An operations platform for Indian government civil contractors — from tender to completion.',
    audience:
      'Civil contractors working with PWD, Irrigation, NHAI, Rural Works and similar departments.',
    intro:
      'ContractorOS covers the full lifecycle of government civil contracts in one role-aware system, with a mobile-first experience for site staff.',
    workflow: [
      'Tender',
      'Bid',
      'Award',
      'Execution',
      'Measurement',
      'RA billing',
      'Deductions & SD',
      'Expenses',
      'Payments',
      'Cash flow',
      'Compliance',
      'Completion',
    ],
    modules: [
      'Tenders, bids and awards',
      'Project execution and measurement',
      'RA billing, deductions and security deposits',
      'Expenses, payments and cash flow',
      'Compliance and documentation',
      'Role-based access for owners, project managers, site staff and accounts',
    ],
    url: 'https://contractoros.kvinnovations.in/',
    status: 'live',
    listed: true,
  },
  {
    // Source: the BuildGrid repository README (v0.1.0, tagged 2026-11-14).
    // Public site verified responding (HTTP 200) on 2026-11-27.
    id: 'buildgrid',
    name: 'BuildGrid',
    category: 'Interior design & project management',
    sector: 'Business & finance',
    summary:
      'A multi-tenant ERP for interior design and interior execution companies, from lead through project profitability.',
    audience: 'Interior design and interior execution companies.',
    intro:
      'BuildGrid follows an interior project from the first lead to the final margin. An enquiry becomes a client, then a project with its areas, rooms and tasks. Designs are versioned and approved, a bill of quantities becomes a quotation and a signed contract, and the work is bought, built and billed in the same system, with role-based access for the team and a portal for the client.',
    surfaces: [
      { title: 'Sales', body: 'Leads move through new, contacted, qualified, site visit, proposal, negotiation and won or lost, then become clients with their projects.' },
      { title: 'Estimation', body: 'A versioned BOQ feeds quotations with discount, tax and payment stages. A quotation can be output as a PDF headed with the company name.' },
      { title: 'Supply', body: 'Vendors, purchase orders, goods receipts and a material catalogue whose stock is derived from a movement ledger.' },
      { title: 'Delivery', body: 'Design revisions, change orders, daily progress reports, snag lists, subcontractors, measurements, invoices and per-project profitability.' },
    ],
    workflow: [
      'Lead',
      'Client',
      'Design',
      'BOQ',
      'Quotation',
      'Contract',
      'Change orders',
      'Procurement',
      'Site execution',
      'Billing',
      'Profitability',
    ],
    modules: [
      'Lead-to-client CRM and the project, area, room and task hierarchy',
      'Versioned design revisions with an approval workflow',
      'BOQ and estimation, quotations and contracts with payment milestones',
      'Change orders, additional work and deductions',
      'Vendors, purchase orders, goods receipts and inventory',
      'Daily progress reports, snag lists, subcontractors and site measurements',
      'Invoices, payments, expenses and per-project profitability',
      'Client portal, documents, dashboards, CSV exports and an audit trail',
    ],
    scope:
      'BuildGrid is at its first release (v0.1.0). It is a web application and needs an internet connection. A consolidated list of known open issues is kept in the product’s own repository.',
    connection:
      'Built for firms that sell and deliver interiors: the same record that wins the quotation carries on through purchasing, site work and billing, so the margin on a project is visible while it runs.',
    // Real screens from the live demo account (sample data), cropped from
    // browser screenshots. Files: src/assets/products/buildgrid-*.webp. Test
    // text in the quotation PDF is whited out in the image file itself.
    screens: [
      { key: 'buDashboard', alt: 'BuildGrid dashboard for a demo interior firm: pipeline value, collected this month, outstanding and active projects, a needs-attention list of follow-ups, low stock and unpaid invoices, and a lead funnel by stage.', caption: 'Dashboard: what needs attention today, with the pipeline, collections and lead funnel beside it.' },
      { key: 'buLeads', layout: 'half', alt: 'BuildGrid leads list with open leads, negotiation and won counts, stage tabs from New to Lost, and a table of enquiries with budget, stage and assigned person.', caption: 'Leads, from first call to won, with budget, stage and owner.' },
      { key: 'buClients', layout: 'half', alt: 'BuildGrid clients list with total, active and live-project counts, and a table of clients with type, projects, contract value and status.', caption: 'Clients with their projects and contract value.' },
      { key: 'buProjects', layout: 'full', alt: 'BuildGrid projects list with stage tabs from Planning to Completed, and a table of projects with client, stage, manager, timeline and contract value.', caption: 'Projects by stage, each with its client, manager, timeline and contract value.' },
      { key: 'buQuotation', layout: 'wide', alt: 'BuildGrid quotation in draft with two sliding-window items shown as drawings with dimensions, quantities and prices, and subtotal, discount, tax and total.', caption: 'A quotation with the design drawing for each item, then subtotal, discount, tax and total.' },
      { key: 'buPdf', layout: 'narrow', alt: 'The quotation as a PDF: a letterhead, a table of two sliding windows with drawings and specifications, total area and windows, and subtotal, GST and grand total.', caption: 'The same quotation as a PDF, with specifications and GST.' },
    ],
    screensNote: 'Screens from a demo account with sample data. Test text in the quotation PDF has been removed.',
    url: 'https://buildgrid.kvinnovations.in/',
    status: 'live',
    listed: true,
  },
  {
    // Source: the AthletixGrid repository README (2026-11-17): "Phase 1 (project
    // foundation) complete ... No business features yet; nothing deployed."
    // No public URL, no product page. Update status/listed together once it
    // ships.
    id: 'athletixgrid',
    name: 'AthletixGrid',
    category: 'Sports organisation management',
    sector: 'Sports',
    summary:
      'A planned ERP for sports organisations in India: membership, fees, coaches, athlete performance and competitions.',
    status: 'development',
    listed: false,
  },
]

export const products = allProducts.filter((p) => p.listed && p.page !== false)

export const hasPage = (p) => p.listed && p.page !== false

/** KVI Tech products whose public sites are live. */
export const liveProductCount = allProducts.filter((p) => p.listed && p.status === 'live').length

export const productBySlug = (slug) => products.find((p) => p.id === slug)

export const productPath = (p) => `/products/${p.id}`

export const newProduct = allProducts.find((p) => p.id === 'dinegrid')

export const productsNote = 'More products are in active development.'

// FarmGrid is the agricultural platform; everything else serves adjacent
// industries and must not be described as an agricultural product.
export const agriProduct = allProducts.find((p) => p.id === 'farmgrid')
export const adjacentProducts = allProducts.filter((p) => p.id !== 'farmgrid')
