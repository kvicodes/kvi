import { useState } from 'react'
import PhotoSlot from '../components/PhotoSlot.jsx'
import { farmPhotos } from '../data/farmPhotos.js'
import { PageHero, Partnerships, ProjectEntry, StatusKey } from '../components/shared.jsx'
import { projects, projectsPage, verticals } from '../data/content.js'
import { seo } from '../data/seo.js'
import useDocumentMeta from '../lib/useDocumentMeta.js'
import { TextLink } from '../components/ui.jsx'
import { proofCopy } from '../data/proof.js'
import { caseStudies } from '../data/work/index.js'

const FILTERS = [{ id: 'all', name: projectsPage.all }, ...verticals]

export default function Projects() {
  useDocumentMeta(seo.projects)
  const [filter, setFilter] = useState('all')
  const shown = filter === 'all' ? projects : projects.filter((p) => p.vertical === filter)

  return (
    <>
      <PageHero title={projectsPage.title} lede={projectsPage.lead} art={<PhotoSlot photo={farmPhotos.landscape} eager captioned ratio="aspect-[4/3]" />} />
      <section className="band">
        <div className="shell">
          {caseStudies.length > 0 && <p className="mb-10"><TextLink to="/work" arrow>{proofCopy.work.link}</TextLink></p>}
          <StatusKey />
          <div className="mt-12 flex flex-wrap gap-2" role="group" aria-label={projectsPage.filterLabel}>
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`btn !px-5 !py-2.5 text-[15px] ${filter === f.id ? 'btn-primary' : 'btn-secondary'}`}
              >
                {f.name}
              </button>
            ))}
          </div>
          <h2 className="sr-only">{projectsPage.listTitle}</h2>
          <div className="ruled mt-8">
            {shown.map((p) => <ProjectEntry key={p.slug} project={p} />)}
          </div>
          <p className="small mt-6 max-w-prose text-muted">{projectsPage.note}</p>
        </div>
      </section>
      <Partnerships />
    </>
  )
}
