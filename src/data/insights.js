// ---------------------------------------------------------------------------
// Insights / articles.
//
// `articles` is empty until real pieces are written. The listing shows an
// empty notice and stays noindex until the first article is published, so
// nothing fabricated is published. Suggested topics: INSIGHTS_IDEAS.md.
//
// Write only from KVI's own work: what was done on the farms, in a build or in
// a product, with dates. No invented figures, customers or results.
//
// To publish, add an object of the shape below to `articles`. Body paragraphs
// are plain strings; `lang: 'hi'` marks an article written in Hindi. Articles
// with `draft: true` are never shown in a production build.
// ---------------------------------------------------------------------------

import { isPublished } from './publish.js'

/** Tags shown as filters on the listing, in this order. */
export const insightTags = ['Farming', 'Software', 'Infra']

// Reference shape (not rendered):
export const articleShape = {
  slug: 'example-slug',
  title: '',
  excerpt: '',
  date: '2027-01-01',
  updated: '',
  tags: ['Farming'],
  lang: 'en', // 'en' | 'hi'
  image: '', // optional, a path under public/, e.g. '/insights/example.webp'
  body: [''],
  draft: true,
}

/** @type {Array<typeof articleShape>} */
const all = []

export const articles = all
  .filter(isPublished)
  .sort((a, b) => b.date.localeCompare(a.date))

export const articlePath = (a) => `/insights/${a.slug}`
export const articleBySlug = (slug) => articles.find((a) => a.slug === slug)
