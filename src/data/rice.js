// ---------------------------------------------------------------------------
// Mokari Gobindbhog Rice: packs and pre-order.
//
// The rice is in pre-launch and not yet on sale. A pre-order is a WhatsApp
// message to KVI; nothing is paid on the site. `price` stays null until KVI
// sets one: while it is null no price is shown and the structured data has no
// price (availability PreOrder only). To publish a price, set e.g.
//   price: 180   // rupees, for that pack
// ---------------------------------------------------------------------------

export const rice = {
  name: 'Mokari Gobindbhog Rice',
  brand: 'KVI Greens',
  path: '/greens/mokari-gobindbhog-rice',
  // A copy of the pack design under a fixed name, for structured data.
  image: '/products/mokari-gobindbhog-1kg.webp',
  currency: 'INR',
  packs: [
    { id: '500g', label: '500 g', price: null },
    { id: '1kg', label: '1 kg', price: null },
  ],
  defaultPack: '1kg',
}

export const riceCopy = {
  packLegend: 'Pack size',
  preorder: 'Pre-order on WhatsApp',
  preorderLabel: (pack) => `Pre-order the ${pack.label} pack on WhatsApp (opens WhatsApp)`,
  note: 'No payment now. We’ll message you when the first harvest is packed.',
  interest: 'Register interest instead',
  message: (pack) => `Hi KVI, I'd like to pre-order Mokari Gobindbhog Rice, ${pack.label} pack. Please message me when the first harvest is packed.`,
  price: (pack) => (pack.price ? `₹${pack.price}` : ''),
}
