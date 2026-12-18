// farmgrid: see src/data/products.js for the rules every product file follows.

export default {
  id: 'farmgrid',
  name: 'FarmGrid',
  category: 'Farm operations & management',
  sector: 'Agriculture',
  summary:
    'Manages and operates farms in one configurable system: units, activities, inventory, labour, finance and production records.',
  // One line for cards and the top of the product page.
  promise: 'Every field, orchard, shed and pond of a farm, run in one system.',
  audience:
    'Farm owners and farm businesses running crops, orchards, dairy, poultry, aquaculture, mushroom or other operations.',
  intro:
    'FarmGrid models a farm as configurable units — a field, an orchard block, a shed, a pond — so one platform can run very different kinds of farming. Each unit carries its own activities, inputs, labour, costs and production records, and rolls up into farm-level reporting.',
  features: [
    'Configurable unit types and custom fields, for a field, an orchard block, a shed or a pond',
    'Assets, batches and field activities',
    'Inventory, materials and labour',
    'Finance',
    'Production records: milk yield, egg count, weight, feed, mortality and more',
    'Reporting with farm, unit and batch P&L',
  ],
  connection:
    'FarmGrid is the product closest to KVI’s agricultural focus: software for the kind of farm operations KVI Greens works to develop.',
  url: 'https://farmgrid.kvinnovations.in/',
  // Pre-filled WhatsApp message for "Book a demo on WhatsApp".
  demoMessage: "Hi KVI, I'd like a demo of FarmGrid for my farm.",
  // TODO(content): pricingNote, e.g. 'Starting from ₹… a month' or 'Free trial'. Shown only when set.
  // TODO(content): faq, e.g. [{ q: '…', a: '…' }]. Shown only when set.
  status: 'live',
  listed: true,
}
