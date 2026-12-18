// buildgrid: see src/data/products.js for the rules every product file follows.

export default {
  // Source: the BuildGrid repository README (v0.1.0, tagged 2026-11-14).
  // Public site verified responding (HTTP 200) on 2026-11-27.
  id: 'buildgrid',
  name: 'BuildGrid',
  category: 'Interior design & project management',
  sector: 'Business & finance',
  summary:
    'A multi-tenant ERP for interior design and interior execution companies, from lead through project profitability.',
  // One line for cards and the top of the product page.
  promise: 'Interior projects, from the first lead to the final margin.',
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
  features: [
    'Lead-to-client CRM and the project, area, room and task hierarchy',
    'Versioned design revisions with an approval workflow',
    'BOQ and estimation, quotations and contracts with payment milestones, and change orders',
    'Vendors, purchase orders, goods receipts and inventory',
    'Daily progress reports, snag lists, subcontractors and site measurements',
    'Invoices, payments, expenses and per-project profitability, with a client portal and an audit trail',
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
  // Pre-filled WhatsApp message for "Book a demo on WhatsApp".
  demoMessage: "Hi KVI, I'd like a demo of BuildGrid for my interior design firm.",
  // TODO(content): pricingNote, e.g. 'Starting from ₹… a month' or 'Free trial'. Shown only when set.
  // TODO(content): faq, e.g. [{ q: '…', a: '…' }]. Shown only when set.
  status: 'live',
  listed: true,
}
