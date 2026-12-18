// ---------------------------------------------------------------------------
// Case studies, shown at /work and /work/<slug>.
//
// One file per case study in this folder, listed below. Nothing shows until a
// published entry exists: no /work page, no link from Projects, nothing in the
// sitemap. See _example.js for the fields and the rules.
// ---------------------------------------------------------------------------

import { isPublished } from '../publish.js'
import example from './_example.js'

const all = [example]

export const caseStudies = all.filter(isPublished).sort((a, b) => b.date.localeCompare(a.date))
export const workPath = (c) => `/work/${c.slug}`
export const caseStudyBySlug = (slug) => caseStudies.find((c) => c.slug === slug)
