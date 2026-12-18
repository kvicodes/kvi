// EXAMPLE ONLY. `draft: true` keeps it out of every production build: it shows
// only in development (npm run dev) so the layout can be checked. Copy this
// file to <slug>.js, fill it with real, checkable facts, set `draft: false`
// (or delete the line) and add it to src/data/work/index.js.
//
// Rules: a client is named only with their written go-ahead; otherwise use
// `clientType` alone. Results are what actually happened. Numbers are
// optional and must come from the client's or KVI's own records.

export default {
  draft: true,
  slug: 'example-restaurant-dinegrid',
  title: 'Example: a restaurant moves its counter to DineGrid',
  clientType: 'A restaurant in Kaimur', // or the client's name, with permission
  date: '2027-01-15',
  division: 'tech', // 'greens' | 'tech' | 'infra'
  products: ['dinegrid'], // ids from src/data/products/
  problem: 'What was hard for them before, in their words if possible.',
  whatWeDid: ['What KVI set up or built, step by step.', 'Keep each step short.'],
  results: [
    { text: 'What changed for them.' },
    // { value: '40%', text: 'fewer billing errors (from their records, Jan to Mar 2027)' },
  ],
  // Files under public/work/<slug>/, e.g. '/work/example-restaurant-dinegrid/counter.webp'
  photos: [],
}
