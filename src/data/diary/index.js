// ---------------------------------------------------------------------------
// Farm diaries, at /farms/<farm>/diary, newest first.
//
// One list per farm. A farm's diary page and the link to it from its farm
// card appear only when that farm has at least one published entry. Photos are
// KVI's own, saved under public/diary/<farm>/ (WebP, about 1200 px wide).
// Entry shape:
//   { date: '2027-01-12', note: 'Pond refilled after the canal opened.',
//     photos: [{ src: '/diary/madurna/2027-01-12-pond.webp', alt: 'The east pond, full' }] }
// ---------------------------------------------------------------------------

import { isPublished } from '../publish.js'

const entries = {
  madurna: [],
  dhangarha: [],
  kamta: [],
  betari: [],
}

export const farmNames = { madurna: 'Madurna', dhangarha: 'Dhangarha', kamta: 'Kamta', betari: 'Betari' }

export const diaries = Object.fromEntries(
  Object.entries(entries).map(([farm, list]) => [farm, list.filter(isPublished).sort((a, b) => b.date.localeCompare(a.date))]),
)
export const hasDiary = (farm) => (diaries[farm] || []).length > 0
export const diaryPath = (farm) => `/farms/${farm}/diary`
