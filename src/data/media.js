// ---------------------------------------------------------------------------
// Photography and video slots.
//
// A slot with a `credit` has a photograph in src/assets/photos/<slot>-960.webp
// and -1920.webp, taken from Wikimedia Commons under the licence recorded here.
// CC BY and CC BY-SA require attribution and a note of changes, so every
// credited photograph is listed on /credits (src/pages/Credits.jsx reads this
// file). A slot with no credit has no photograph and shows a drawn plate.
//
// Rules: photographs are illustrative and never presented as KVI work. Before
// adding one, view it, check its licence on the Commons page (CC0, CC BY and
// CC BY-SA are acceptable; anything with NC or ND is not), and add its credit.
// To use a real KVI photograph, save it as <slot>-960.webp and <slot>-1920.webp,
// drop `credit` and update `alt`.
// ---------------------------------------------------------------------------

export const media = [
  {
    slot: 'aerial-farm',
    plate: 'parcels',
    alt: 'Aerial view of patchwork agricultural fields, farm buildings and a road in Punjab, India',
    credit: {
      title: 'Aerial view of agricultural fields in Punjab, India',
      author: 'Bhullargraphic',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Aerial_view_of_agricultural_fields_in_Punjab,_India.jpg',
      changes: 'resized and converted to WebP',
    },
  },
  {
    slot: 'crop-rows',
    plate: 'rows',
    alt: 'Bright green rice seedling beds on a farm in Raichur, Karnataka',
    credit: {
      title: 'Paddy nursery in Raichur, Karnataka',
      author: 'Nanditha Gogate, WELL Labs',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Paddy_nursery_in_Raichur,_Karnataka.jpg',
      changes: 'resized and converted to WebP',
    },
  },
  {
    slot: 'rice-field',
    plate: 'contours',
    alt: 'Green rice fields with trees and a power line near Darbhanga, Bihar',
    credit: {
      title: 'Rice fields near Darbhanga, Bihar 2',
      author: 'Suyash.dwivedi',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Rice_fields_near_Darbhanga,_Bihar_2.jpg',
      changes: 'resized and converted to WebP',
    },
  },
  {
    slot: 'field-pond',
    plate: 'ponds',
    alt: 'A farm pond beside a green field in Punjab, India',
    credit: {
      title: 'Farm pond',
      author: 'mvskapurthala (Wikimedia Commons user)',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Farm_pond.jpg',
      changes: 'resized and converted to WebP',
    },
  },
  {
    slot: 'orchard',
    plate: 'orchard',
    alt: 'Mango trees carrying green fruit in an orchard in Madhubani district, Bihar',
    credit: {
      title: 'Mango Orchard in Nazra Village, Benipatti Block, Madhubani District, Bihar, India',
      author: 'Mohammad Anees Qamar',
      licence: 'CC BY 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Mango_Orchard_in_Nazra_Village,_Benipatti_Block,_Madhubani_District,_Bihar,_India.jpg',
      changes: 'cropped, resized and converted to WebP',
    },
  },
  {
    slot: 'greenhouse',
    plate: 'ribs',
    alt: 'Rows of white gerbera flowers growing under a shade-net polyhouse',
    credit: {
      title: 'Gerbera Cultivation-in Poly-house',
      author: 'Neerajk.bit',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Gerbera_Cultivation-in_Poly-house.jpg',
      changes: 'resized and converted to WebP',
    },
  },
  {
    slot: 'kaimur-range',
    plate: 'contours',
    alt: 'Sandstone cliffs of the Kaimur Range under a monsoon sky',
    credit: {
      title: 'Kaimur Range',
      author: 'Indianvagabond (Subhadip Mukherjee)',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Kaimur_Range.jpg',
      changes: 'resized and converted to WebP',
    },
  },
  {
    slot: 'canal',
    plate: 'contours',
    alt: 'A wide concrete-lined irrigation canal fed by the Gandaki River at Valmiki Nagar, Bihar',
    credit: {
      title: 'The South Gandak Canal is an irrigation canal that originates from the Gandaki River at Valmiki Nagar, Bihar',
      author: 'Saddam19',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      source: 'https://commons.wikimedia.org/wiki/File:The_South_Gandak_Canal_is_an_irrigation_canal_that_originates_from_the_Gandaki_River_at_Valmiki_Nagar,_Bihar.jpg',
      changes: 'resized and converted to WebP',
    },
  },
  {
    slot: 'construction',
    plate: 'sheds',
    alt: 'A multi-storey building under construction in India, its walls of concrete masonry blocks and projecting window hoods',
    credit: {
      title: 'A building constructed with Concrete Masonry blocks',
      author: 'Salil Kumar Mukherjee',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      source: 'https://commons.wikimedia.org/wiki/File:A_building_constructed_with_Concrete_Masonry_blocks.jpg',
      changes: 'resized and converted to WebP',
    },
  },
  {
    slot: 'rice-harvest',
    plate: 'grains',
    alt: 'A farmer cutting ripe golden rice with a sickle in a field in Raichur, Karnataka',
    credit: {
      title: 'Farmer manually harvesting rice in Raichur, Karnataka',
      author: 'Nanditha Gogate, WELL Labs',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Farmer_manually_harvesting_rice_in_Raichur,_Karnataka.jpg',
      changes: 'resized and converted to WebP; shown cropped in some layouts',
    },
  },
  {
    slot: 'paddy-sunset',
    plate: 'contours',
    alt: 'The sun setting over newly planted, flooded paddy fields in Nadia district, West Bengal',
    credit: {
      title: 'End of Winter. New plantation. Paddy field. Sunset',
      author: 'Abhijit Kar Gupta',
      licence: 'CC BY 2.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/2.0',
      source: 'https://commons.wikimedia.org/wiki/File:End_of_Winter._New_plantation._Paddy_field._Sunset_(16527970625).jpg',
      changes: 'resized and converted to WebP; shown cropped in some layouts',
    },
  },
  {
    slot: 'kheer',
    plate: 'grains',
    alt: 'A bowl of rice kheer topped with raisins and slivered nuts',
    credit: {
      title: 'Kheer',
      author: 'stu spivack',
      licence: 'CC BY-SA 2.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
      source: 'https://commons.wikimedia.org/wiki/File:Kheer.jpg',
      changes: 'resized and converted to WebP; shown cropped in some layouts',
    },
  },
  {
    slot: 'pulao',
    plate: 'grains',
    alt: 'A mound of pulao on a banana leaf with a mutton curry, curd, chutney and cucumber',
    credit: {
      title: 'Pulao Mangsho (a classic indian dish)',
      author: 'Biprajitsen123',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Pulao_Mangsho_(a_classic_indian_dish).JPG',
      changes: 'resized and converted to WebP; shown cropped in some layouts',
    },
  },
  {
    slot: 'festive-kheer',
    plate: 'grains',
    alt: 'A plate of kheer decorated with rings of pomegranate seeds and pistachio',
    credit: {
      title: 'Pomegranate Kheer',
      author: 'Miansari66',
      licence: 'CC0',
      licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Pomegranate_Kheer_.JPG',
      changes: 'resized and converted to WebP; shown cropped in some layouts',
    },
  },
  {
    slot: 'thali',
    plate: 'grains',
    alt: 'A steel thali with bowls of dal and curry, rice, papad and a glass of buttermilk on a restaurant table',
    credit: {
      title: 'Marwadi thali, served in Delhi, India 2',
      author: 'Fredericknoronha',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Marwadi_thali,_served_in_Delhi,_India_2.jpg',
      changes: 'resized and converted to WebP; shown cropped in some layouts',
    },
  },
  {
    slot: 'tandoor',
    plate: 'ribs',
    alt: 'Naan cooking inside a tandoor oven in a kitchen in Meerut, Uttar Pradesh',
    credit: {
      title: 'Naan Flatbread inside Tandoor 03',
      author: 'Ravi Dwivedi',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Naan_Flatbread_inside_Tandoor_03.jpg',
      changes: 'resized and converted to WebP; shown cropped in some layouts',
    },
  },
  {
    slot: 'sprinklers',
    plate: 'contours',
    alt: 'A jet of irrigation water throwing a rainbow over fields at Bhigwan, Maharashtra',
    credit: {
      title: 'ArtificialRainbow',
      author: 'Godambesagar',
      licence: 'CC BY 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/4.0',
      source: 'https://commons.wikimedia.org/wiki/File:ArtificialRainbow.jpg',
      changes: 'resized and converted to WebP; shown cropped in some layouts',
    },
  },
  {
    slot: 'mustard-path',
    plate: 'rows',
    alt: 'A narrow path between green crops with mustard in flower in Ludhiana district, Punjab',
    credit: {
      title: 'Aloona Tola (mustard in wheat field)',
      author: 'D.aspis9394',
      licence: 'CC BY-SA 3.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
      source: 'https://commons.wikimedia.org/wiki/File:Aloona_Tola_(mustard_in_wheat_field_).JPG',
      changes: 'resized and converted to WebP; shown cropped in some layouts',
    },
  },
  { slot: 'fish-pond', plate: 'ponds', alt: 'Fish pond' },
  { slot: 'plantation', plate: 'orchard', alt: 'Plantation' },
  { slot: 'poultry', plate: 'sheds', alt: 'Poultry housing' },
  { slot: 'irrigation', plate: 'contours', alt: 'Irrigation' },
  { slot: 'farm-building', plate: 'sheds', alt: 'Farm building' },
  { slot: 'rice-grains', plate: 'grains', alt: 'Rice grains' },
  { slot: 'packaging', plate: 'grains', alt: 'Packaged goods' },
  { slot: 'mushroom', plate: 'grains', alt: 'Mushroom cultivation' },
  { slot: 'solar', plate: 'ribs', alt: 'Solar panels' },
]

export const credited = media.filter((m) => m.credit)

// Mixkit Free Stock Video: free for commercial use, no attribution required
// (https://mixkit.co/license/#videoFree). Listed on /credits as a courtesy.
export const video = {
  file: 'field-road.mp4',
  url: 'https://assets.mixkit.co/videos/827/827-720.mp4',
  page: 'https://mixkit.co/free-stock-video/a-road-between-a-big-green-agriculture-field-827/',
  poster: 'rice-field',
  alt: 'A road between green agricultural fields',
}
