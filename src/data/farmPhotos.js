// ---------------------------------------------------------------------------
// KVI's own photographs from Kaimur Farms, an integrated farm development
// project of KVI Greens in Kaimur, India. These are real KVI photographs, so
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
  landscape: photo('paddy-pond-hills', 'Green paddy fields, a pond and an irrigation line at Kaimur Farms, with the Kaimur hills on the horizon', 'Paddy, a pond and the Kaimur hills. Kaimur Farms, KVI Greens.'),
  pond: photo('pond-hill', 'A pond at Kaimur Farms below a hill of the Kaimur range', 'A pond at Kaimur Farms.'),
  mustard: photo('mustard-flooded-field', 'Mustard in flower beside a flooded field at Kaimur Farms, with a hill behind', 'Mustard in flower beside a flooded field.'),
  egrets: photo('egrets-fields', 'Egrets in the fields at Kaimur Farms, with mustard in flower and a hill behind', 'Egrets in the fields at Kaimur Farms.'),
  field: photo('field-and-hill', 'A field in flower at Kaimur Farms, with a hill of the Kaimur range behind', 'Kaimur Farms, KVI Greens. Kaimur, India.'),
  fishHarvest: photo('fish-harvest', 'Two freshly harvested fish on the bank of a pond at Kaimur Farms', 'Fish harvested from the ponds at Kaimur Farms.'),
  fishCatch: photo('fish-catch', 'Two large fish held up after the evening catch at Kaimur Farms', 'The evening catch at Kaimur Farms.'),
  poultryShed: photo('poultry-shed', 'Chickens on perches and on the floor of the poultry shed at Kaimur Farms', 'The poultry shed at Kaimur Farms.'),
  rooster: photo('rooster-shed', 'A rooster walking across the floor of the poultry shed at Kaimur Farms', 'A rooster in the poultry shed.'),
  poultryRun: photo('poultry-run', 'Hens and roosters around a feeder inside the netted poultry run at Kaimur Farms', 'Birds in the netted poultry run.'),
  chick: photo('chick', 'A young chick held in a hand at Kaimur Farms', 'A chick raised on the farm.'),
  dog: photo('farm-dog-fodder', 'The farm dog sitting in a green fodder field at Kaimur Farms', 'The farm dog in a fodder field.'),
}
