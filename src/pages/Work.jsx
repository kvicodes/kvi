import { Link } from '../components/Link.jsx'
import NotFound from './NotFound.jsx'
import { PageHero } from '../components/shared.jsx'
import { formatDate, proofCopy } from '../data/proof.js'
import { caseStudies, workPath } from '../data/work/index.js'
import useDocumentMeta from '../lib/useDocumentMeta.js'

const c = proofCopy.work

function WorkList() {
  useDocumentMeta({ title: 'Case studies', description: c.lead, path: '/work' })
  return (
    <>
      <PageHero title={c.title} lede={c.lead} />
      <section className="band">
        <ul className="shell ruled">
          {caseStudies.map((w) => (
            <li key={w.slug} className="py-7">
              <p className="eyebrow">{c.divisions[w.division]} · <time dateTime={w.date}>{formatDate(w.date)}</time></p>
              <h2 className="h3 mt-3"><Link to={workPath(w)} className="hover:text-forest">{w.title}</Link></h2>
              <p className="mt-2 text-muted">{w.clientType}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

/** /work: shown only once a published case study exists. */
export default function Work() {
  return caseStudies.length ? <WorkList /> : <NotFound />
}
