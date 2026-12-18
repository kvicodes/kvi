// Copy for the proof sections. Each one shows only when its data file
// (numbers.js, infraProjects.js, work/, diary/) has real, published entries.
export const proofCopy = {
  work: {
    title: 'Work for clients.',
    lead: 'What we set up for farms and businesses, and what changed for them.',
    problem: 'The problem',
    whatWeDid: 'What we did',
    results: 'What changed',
    all: 'All case studies',
    link: 'Case studies',
    divisions: { greens: 'KVI Greens', tech: 'KVI Tech', infra: 'KVI Infra' },
  },
  numbers: { title: 'KVI in numbers' },
  infra: {
    title: 'Projects built.',
    statuses: { completed: 'Completed', 'in-progress': 'In progress' },
  },
  diary: {
    title: (farm) => `${farm} farm diary`,
    lead: (farm) => `Dated notes and photographs from Kaimur Farms - ${farm}, one of KVI Greens’ farms in Kaimur, India. Newest first.`,
    link: 'Farm diary',
    back: 'Back to the farms',
  },
}

export const formatDate = (iso) => new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
