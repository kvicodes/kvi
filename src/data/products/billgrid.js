// billgrid: see src/data/products.js for the rules every product file follows.

export default {
  id: 'billgrid',
  name: 'BillGrid',
  category: 'Billing, inventory & accounting',
  sector: 'Business & finance',
  summary:
    'Cloud billing, inventory and accounting for Indian small and medium businesses.',
  // One line for cards and the top of the product page.
  promise: 'GST invoices, stock and proper books, in one place.',
  audience:
    'Small and medium businesses that need GST-ready invoicing, stock control and proper books in one place.',
  intro:
    'BillGrid covers the daily commercial cycle — customers, suppliers, products, invoices, purchase bills, receipts and payments — on top of a real stock ledger, with double-entry accounting generated automatically from every finalised document.',
  features: [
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
  // Pre-filled WhatsApp message for "Book a demo on WhatsApp".
  demoMessage: "Hi KVI, I'd like a demo of BillGrid for my business.",
  // TODO(content): pricingNote, e.g. 'Starting from ₹… a month' or 'Free trial'. Shown only when set.
  // TODO(content): faq, e.g. [{ q: '…', a: '…' }]. Shown only when set.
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
}
