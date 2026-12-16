import { place } from '../data/valley.js'

const RAD = Math.PI / 180

/** Height of the sun above the horizon at Kaimur, in degrees, to within about a degree. */
export function sunAltitude(date = new Date()) {
  const d = date.getTime() / 86400000 - 10957.5 // days since 2000-01-01 12:00 UT
  const g = (357.529 + 0.98560028 * d) * RAD
  const l = (280.459 + 0.98564736 * d + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * RAD
  const e = 23.439 * RAD
  const ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l))
  const dec = Math.asin(Math.sin(e) * Math.sin(l))
  const sidereal = ((280.46061837 + 360.98564736629 * d + place.lon) % 360) * RAD
  const ha = sidereal - ra
  const lat = place.lat * RAD
  return Math.asin(Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(ha)) / RAD
}

/** Kaimur clock time, e.g. "18:04". */
export const kaimurTime = (date = new Date()) =>
  new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(date)

export const kaimurMonth = (date = new Date()) =>
  Number(new Intl.DateTimeFormat('en-GB', { month: 'numeric', timeZone: 'Asia/Kolkata' }).format(date)) - 1
