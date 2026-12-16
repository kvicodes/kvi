// ---------------------------------------------------------------------------
// Open data behind the 3D valley on the home page, and its licences.
//
// Everything here is a copy stored in this repository. The page makes no
// request to any of these services, so visitors are not exposed to them.
//
// The area is about 36 x 36 km: 83.42-83.78 E, 24.855-25.18 N. To rebuild the
// files, see docs/VALLEY.md.
//
// The farms are marked at the positions KVI supplied (see `farms`). Never
// add or move a marker by guess.
// ---------------------------------------------------------------------------

import feb from '../assets/valley/kaimur-feb.webp'
import febSmall from '../assets/valley/kaimur-feb-1024.webp'
import may from '../assets/valley/kaimur-may.webp'
import maySmall from '../assets/valley/kaimur-may-1024.webp'
import oct from '../assets/valley/kaimur-oct.webp'
import octSmall from '../assets/valley/kaimur-oct-1024.webp'
import dec from '../assets/valley/kaimur-dec.webp'
import decSmall from '../assets/valley/kaimur-dec-1024.webp'
import kamta from '../assets/valley/kamta-oct.webp'
import kamtaSmall from '../assets/valley/kamta-oct-800.webp'
import betari from '../assets/valley/betari-oct.webp'
import betariSmall from '../assets/valley/betari-oct-800.webp'

/** Kaimur Farms, at the map pins supplied by KVI. */
export const farms = [
  { name: 'Madurna', lat: 25.025889, lon: 83.47775 },
  { name: 'Dhangarha', lat: 24.955406, lon: 83.579159 },
  { name: 'Kamta', lat: 25.07475, lon: 83.640167 },
  { name: 'Betari', lat: 25.042694, lon: 83.551472 },
]

/**
 * A farm from above, shown until KVI has photographs of it. The farm's pin is
 * at `pin` (percent across, percent down) of the picture. Using the same
 * numbers as object-position keeps the pin on the spot at any crop.
 * Pictures are made by scripts/valley/farm-view.sh.
 */
const view = (name, src, small, shows) => ({
  src,
  srcSet: `${small} 800w, ${src} 1600w`,
  pin: ['50%', '33%'],
  alt: `Satellite picture of ${shows} on the Kaimur plain, with a pin at Kaimur Farms - ${name}`,
  caption: `The fields around Kaimur Farms - ${name} from above, 26 October 2026. Contains modified Copernicus Sentinel data 2026.`,
})
export const farmViews = {
  kamta: view('Kamta', kamta, kamtaSmall, 'green fields, villages and a winding river'),
  betari: view('Betari', betari, betariSmall, 'green fields and villages'),
}

export const place = { lat: 25.04, lon: 83.61 }

/** Satellite pictures, each a single cloud-free pass on the date given. */
export const pictures = {
  feb: { src: feb, small: febSmall, date: '18 February 2026', note: 'The plain in its winter green.' },
  may: { src: may, small: maySmall, date: '14 May 2026', note: 'Dry, bare and waiting for rain.' },
  oct: { src: oct, small: octSmall, date: '26 October 2026', note: 'Green again after the monsoon.' },
  dec: { src: dec, small: decSmall, date: '15 December 2026', note: 'Mostly bare ground, with low winter light on the hills.' },
}

/**
 * Monthly averages for 2001-2025 at 25.04 N, 83.60 E, from NASA POWER.
 * `rain` is millimetres a day, `temp` is the mean air temperature in Celsius.
 * `picture` is the nearest clear satellite picture we hold for that month.
 */
export const months = [
  { name: 'January', rain: 0.42, temp: 16.2, picture: 'feb' },
  { name: 'February', rain: 0.51, temp: 20.4, picture: 'feb' },
  { name: 'March', rain: 0.34, temp: 26.4, picture: 'feb' },
  { name: 'April', rain: 0.37, temp: 32.3, picture: 'may' },
  { name: 'May', rain: 0.98, temp: 35.4, picture: 'may' },
  { name: 'June', rain: 4.43, temp: 34.6, picture: 'may' },
  { name: 'July', rain: 8.55, temp: 30.0, picture: 'oct' },
  { name: 'August', rain: 7.27, temp: 28.6, picture: 'oct' },
  { name: 'September', rain: 5.31, temp: 27.5, picture: 'oct' },
  { name: 'October', rain: 1.41, temp: 25.2, picture: 'oct' },
  { name: 'November', rain: 0.09, temp: 20.9, picture: 'dec' },
  { name: 'December', rain: 0.14, temp: 16.9, picture: 'dec' },
]

export const valleyCopy = {
  loading: 'The Kaimur hills in three dimensions',
  stageAlt:
    'A three-dimensional map of the Kaimur valley: a flat plain of fields to the north, and the steep edge of the Kaimur hills to the south. Kaimur Farms, Madurna, Dhangarha, Kamta and Betari, are marked.',
  hud: { place: 'Bhabua, Kaimur', up: 'Sun up', down: 'Sun down' },
  caption: {
    ground: 'Real ground: satellite elevation, height exaggerated.',
    farm: 'Kaimur Farms',
    grow: 'Satellite picture, 26 October 2026.',
    growPins: 'The pins are our farms.',
    build: 'Rivers, canals, roads and railway from OpenStreetMap.',
    run: 'Links are illustrative. Towns and villages from OpenStreetMap.',
  },
  year: {
    title: 'A year in Kaimur.',
    lead: 'This is the ground we farm on. Move through the year and watch the plain change colour as the rain comes and goes.',
    control: 'Month',
    rain: 'Average rain a day',
    temp: 'Average temperature',
    picture: 'Satellite picture',
    source: 'Averages for 2001 to 2025, NASA POWER. Each month shows the nearest clear satellite picture we hold.',
    sources: 'Data sources',
  },
}

export const dataCredits = [
  {
    title: 'Elevation of the Kaimur valley',
    body: 'Copernicus DEM GLO-30. © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018, provided under Copernicus by the European Union and ESA; all rights reserved. Cropped, resampled and height exaggerated.',
    href: 'https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM',
  },
  {
    title: 'Satellite pictures of the valley',
    body: `Contains modified Copernicus Sentinel data 2026 (Sentinel-2, ${Object.values(pictures).map((p) => p.date).join('; ')}). Cropped and resized.`,
    href: 'https://sentinels.copernicus.eu/documents/247904/690755/Sentinel_Data_Legal_Notice',
  },
  {
    title: 'Rivers, canals, roads, railway and places',
    body: '© OpenStreetMap contributors, available under the Open Database Licence. Simplified.',
    href: 'https://www.openstreetmap.org/copyright',
  },
  {
    title: 'Rain and temperature averages',
    body: 'Obtained from the NASA Langley Research Center (LaRC) POWER Project, funded through the NASA Earth Science/Applied Science Program. Climatology for 2001 to 2025.',
    href: 'https://power.larc.nasa.gov/',
  },
]
