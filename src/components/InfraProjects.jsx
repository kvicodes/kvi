import Img from './Img.jsx'
import { infraProjects } from '../data/infraProjects.js'
import { proofCopy } from '../data/proof.js'

const c = proofCopy.infra

/** KVI Infra's own project list. Renders nothing until data/infraProjects.js has an entry. */
export default function InfraProjects() {
  if (!infraProjects.length) return null
  return (
    <section aria-labelledby="infra-projects-title" className="band">
      <div className="shell">
        <h2 id="infra-projects-title" className="h2">{c.title}</h2>
        <ul className="ruled mt-8">
          {infraProjects.map((p) => (
            <li key={p.id} className="grid gap-6 py-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="eyebrow">{[c.statuses[p.status], p.year, p.location].filter(Boolean).join(' · ')}</p>
                <h3 className="h3 mt-3">{p.title}</h3>
                {p.client && <p className="mt-1 text-muted">{p.client}</p>}
                <p className="mt-3">{p.scope}</p>
              </div>
              {p.photos?.[0] && (
                <figure className="lg:col-span-6 lg:col-start-7">
                  <Img src={p.photos[0].src} alt={p.photos[0].alt} loading="lazy" decoding="async" className="w-full rounded-img" />
                  {p.photos[0].caption && <figcaption className="small mt-2 text-muted">{p.photos[0].caption}</figcaption>}
                </figure>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
