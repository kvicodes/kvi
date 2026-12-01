import { verticals } from './verticals.js'

// Primary header navigation. `cta` renders as the pill button.
export const primaryNav = [
  { label: 'Our farm', to: '/greens' },
  { label: 'How we work', to: '/#model', hash: true },
  { label: 'Products', to: '/products' },
  { label: 'Projects', to: '/projects' },
  { label: 'Insights', to: '/insights' },
]

export const navCta = { label: 'Talk to us', to: '/contact' }

export const footerNav = [
  { label: 'Home', to: '/' },
  { label: 'About KVI', to: '/about' },
  { label: 'How we work', to: '/#model' },
  { label: 'Projects', to: '/projects' },
  { label: 'Innovation', to: '/innovation' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' },
]

// Greens → Infra → Tech, the order in verticals.js.
export const footerVerticals = verticals.map((v) => ({ id: v.id, label: v.name, to: v.to }))
