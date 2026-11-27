import Photo from '../components/Photo.jsx'
import { Reveal, StatusLabel, TextLink, VerticalMark } from '../components/ui.jsx'
import { PageHero, Partnerships } from '../components/shared.jsx'
import { company, operatingChain, rooted } from '../data/company.js'
import { verticals, verticalById } from '../data/verticals.js'
import { projects } from '../data/projects.js'
import { seo } from '../data/seo.js'
import useDocumentMeta from '../lib/useDocumentMeta.js'

const STATE = [
  {
    status: 'operational',
    heading: 'What runs today',
    body: 'KVI Tech software platforms, including FarmGrid and the wider product portfolio.',
  },
  {
    status: 'development',
    heading: 'What we are developing',
    body: 'The KVI Greens partner farm model, Mokari Gobindbhog Rice and the KVI Infra farm development practice.',
  },
  {
    status: 'planned',
    heading: 'What we plan to pursue',
    body: 'Carbon credit project development, wider value addition, and smart farming and automation research.',
  },
]

export default function About() {
  useDocumentMeta(seo.about)
  return (
    <>
      <PageHero
        tone="ink"
        title="One company, building from the ground up."
        lede={`${company.legalName} builds businesses across agriculture, software and infrastructure.`}
        art={<Photo slot="kaimur-range" eager sizes="100vw" className="h-full w-full [&_img]:object-[50%_80%]" />}
      />

      <section className="band">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <p className="title lg:col-span-7">
            KVI began in agriculture and has grown outward from it. We develop agricultural businesses, build the physical infrastructure they need, and create the software that runs them, and that now runs businesses in other industries too.
          </p>
          <div className="space-y-8 lg:col-span-4 lg:col-start-9">
            <div>
              <h2 className="text-sm text-muted">Vision</h2>
              <p className="mt-2 text-lg">To build enduring businesses across agriculture, technology and infrastructure, rooted in rural India.</p>
            </div>
            <div>
              <h2 className="text-sm text-muted">Mission</h2>
              <p className="mt-2 text-lg">To turn practical problems into working operations by combining field experience, software and purpose-built infrastructure.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="band bg-stone">
        <div className="shell">
          <h2 className="display display-m max-w-[14em]">We build capabilities, operate real projects and commercialize what works.</h2>
          <ol className="mt-12 grid grid-cols-2 border-l border-t border-graphite/25 md:grid-cols-3 xl:grid-cols-6">
            {operatingChain.map((step, i) => (
              <Reveal as="li" key={step} delay={i * 60} className="border-b border-r border-graphite/25 p-4 lg:p-6">
                <span className="small text-muted">{i + 1}</span>
                <p className="title mt-6 lg:mt-14">{step}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section id="verticals" className="band">
        <div className="shell">
          <h2 className="display display-m max-w-[14em]">Three capabilities, one integrated ecosystem.</h2>
          <div className="mt-12">
            {verticals.map((v) => (
              <article key={v.id} className="grid gap-x-8 gap-y-3 border-t border-line py-8 lg:grid-cols-12">
                <div className="flex items-center gap-3 lg:col-span-3">
                  <VerticalMark id={v.id} />
                  <h3 className="title">{v.name}</h3>
                </div>
                <p className="font-medium lg:col-span-3">{v.role}</p>
                <p className="lg:col-span-4">{v.body}</p>
                <p className="lg:col-span-2 lg:text-right"><TextLink to={v.to}>{v.cta}</TextLink></p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band bg-stone">
        <div className="shell">
          <h2 className="display display-m max-w-[14em]">Long-term direction, stated plainly.</h2>
          <p className="mt-5 max-w-prose text-muted">We separate what operates today from what we are still building, and we will keep this page up to date as that changes.</p>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {STATE.map((s) => (
              <div key={s.status}>
                <StatusLabel status={s.status} />
                <h3 className="title mt-4">{s.heading}</h3>
                <p className="mt-3">{s.body}</p>
              </div>
            ))}
          </div>

          <h3 className="title mt-16">Where each part stands today</h3>
          <ul className="mt-4 border-b border-line">
            <li className="grid gap-x-6 gap-y-2 border-t border-line py-4 sm:grid-cols-12 sm:items-baseline">
              <span className="sm:col-span-5">Business software for adjacent industries</span>
              <span className="sm:col-span-3"><StatusLabel status="operational" /></span>
              <span className="small text-muted sm:col-span-4">BillGrid, CampusGrid, BhattaGrid, ContractorOS</span>
            </li>
            {projects.map((p) => (
              <li key={p.slug} className="grid gap-x-6 gap-y-2 border-t border-line py-4 sm:grid-cols-12 sm:items-baseline">
                <span className="sm:col-span-5">{p.title}</span>
                <span className="sm:col-span-3"><StatusLabel status={p.status} /></span>
                <span className="small text-muted sm:col-span-4">{verticalById(p.vertical).name}</span>
              </li>
            ))}
          </ul>
          <p className="small mt-4 max-w-prose text-muted">
            Anything not listed here, including processing, storage, traceability, energy and housing, is not something KVI offers today. See <TextLink to="/projects">projects and initiatives</TextLink> for detail.
          </p>
        </div>
      </section>

      <section className="band-sm">
        <div className="shell grid gap-6 lg:grid-cols-12">
          <h2 className="display display-m lg:col-span-5">{rooted.heading}</h2>
          <p className="lede lg:col-span-6 lg:col-start-7">{rooted.body}</p>
        </div>
      </section>

      <Partnerships />
    </>
  )
}
