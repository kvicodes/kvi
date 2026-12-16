// ---------------------------------------------------------------------------
// KVI's own photographs from Kaimur Farms, an integrated farm development
// project of KVI Greens in Kaimur, India. Kaimur Farms has four farms: Madurna
// (the photos in `farmPhotos`), Dhangarha (`dhangarhaPhotos`), Kamta and Betari (no photos yet). These are real KVI photographs, so
// they carry no "illustrative" note and need no credit on /credits.
//
// Files live in src/assets/photos/kvi/<name>-720.webp and -1200.webp
// (metadata stripped). To add one: save both sizes, then add an entry here.
// ---------------------------------------------------------------------------

const files = import.meta.glob('../assets/photos/kvi/*.webp', { eager: true, query: '?url', import: 'default' })

const photo = (name, alt, caption) => {
  const small = files[`../assets/photos/kvi/${name}-720.webp`]
  const large = files[`../assets/photos/kvi/${name}-1200.webp`]
  return { src: large, srcSet: `${small} 720w, ${large} 1200w`, alt, caption }
}

export const farmPhotos = {
  landscape: photo('paddy-pond-hills', 'Green paddy fields, a pond and an irrigation line at Kaimur Farms - Madurna, with the Kaimur hills on the horizon', 'Paddy, a pond and the Kaimur hills. Kaimur Farms - Madurna, KVI Greens.'),
  pond: photo('pond-hill', 'A pond at Kaimur Farms - Madurna below a hill of the Kaimur range', 'A pond at Kaimur Farms - Madurna.'),
  mustard: photo('mustard-flooded-field', 'Mustard in flower beside a flooded field at Kaimur Farms - Madurna, with a hill behind', 'Mustard in flower beside a flooded field.'),
  egrets: photo('egrets-fields', 'Egrets in the fields at Kaimur Farms - Madurna, with mustard in flower and a hill behind', 'Egrets in the fields at Kaimur Farms - Madurna.'),
  field: photo('field-and-hill', 'A field in flower at Kaimur Farms - Madurna, with a hill of the Kaimur range behind', 'Kaimur Farms - Madurna, KVI Greens. Kaimur, India.'),
  fishHarvest: photo('fish-harvest', 'Two freshly harvested fish on the bank of a pond at Kaimur Farms - Madurna', 'Fish harvested from the ponds at Kaimur Farms - Madurna.'),
  fishCatch: photo('fish-catch', 'Two large fish held up after the evening catch at Kaimur Farms - Madurna', 'The evening catch at Kaimur Farms - Madurna.'),
  poultryShed: photo('poultry-shed', 'Chickens on perches and on the floor of the poultry shed at Kaimur Farms - Madurna', 'The poultry shed at Kaimur Farms - Madurna.'),
  rooster: photo('rooster-shed', 'A rooster walking across the floor of the poultry shed at Kaimur Farms - Madurna', 'A rooster in the poultry shed.'),
  poultryRun: photo('poultry-run', 'Hens and roosters around a feeder inside the netted poultry run at Kaimur Farms - Madurna', 'Birds in the netted poultry run.'),
  chick: photo('chick', 'A young chick held in a hand at Kaimur Farms - Madurna', 'A chick raised on the farm.'),
  dog: photo('farm-dog-fodder', 'The farm dog sitting in a green fodder field at Kaimur Farms - Madurna', 'The farm dog in a fodder field.'),
}

// Kaimur Farms - Dhangarha, the second farm. Captions say only what the
// photograph shows.
export const dhangarhaPhotos = {
  pondHill: photo('dhangarha-pond-hill', 'A pond at Kaimur Farms - Dhangarha in the evening, with a rock-topped hill behind and a thatched shed on the far bank', 'The pond at Kaimur Farms - Dhangarha, with the hill behind.'),
  pondNet: photo('dhangarha-pond-net', 'A netted fence in the foreground and a pond beyond it at Kaimur Farms - Dhangarha, with a shed and a hill on the far side', 'The netted boundary and the pond at Kaimur Farms - Dhangarha.'),
  pondShed: photo('dhangarha-pond-shed', 'The pond at Kaimur Farms - Dhangarha, with the shed on the bank and the hill behind', 'The pond and the shed on its bank.'),
  tilling: photo('dhangarha-tilling', 'A red tractor preparing a field beside a netted boundary at Kaimur Farms - Dhangarha', 'A tractor preparing the field beside the boundary net.'),
  tillingPlants: photo('dhangarha-tilling-plants', 'Young plants beside the netted boundary, with a tractor working the field and the Kaimur hills behind, at Kaimur Farms - Dhangarha', 'Young plants along the boundary while the field is prepared.'),
  plantsTractor: photo('dhangarha-plants-tractor', 'Young plants beside the boundary net with a tractor in the field beyond, at Kaimur Farms - Dhangarha', 'Young plants along the netted boundary.'),
  mulchedRow: photo('dhangarha-mulched-row', 'A mulched row of young plants beside a netted boundary at Kaimur Farms - Dhangarha, with the Kaimur hills in the evening light', 'A mulched row of young plants along the boundary.'),
}
