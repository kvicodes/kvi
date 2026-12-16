import PhotoSlot from '../components/PhotoSlot.jsx'
import { PhotoBand } from '../components/Scenes.jsx'
import { Eyebrow, Reveal, StatusLabel, TextLink } from '../components/ui.jsx'
import VerticalLogo from '../components/VerticalLogo.jsx'
import { PageHero, Partnerships } from '../components/shared.jsx'
import { about, operatingChain, projects, scenes, verticalById, verticals } from '../data/content.js'
import { registration, registrationRows, registrationText as reg } from '../data/registration.js'
import { seo } from '../data/seo.js'
import useDocumentMeta from '../lib/useDocumentMeta.js'

export default function About() {
  useDocumentMeta(seo.about)
  return (
    <>
      <PageHero title={about.title} lede={about.intro} />
      <PhotoBand scene={scenes.paddySunset} />

      <section className="band">
        <div className="shell grid gap-10 md:grid-cols-2">
          <div className="border-t border-line-strong pt-6">
            <Eyebrow as="h2">{about.visionLabel}</Eyebrow>
            <p className="h3 mt-4">{about.vision}</p>
          </div>
          <div className="border-t border-line-strong pt-6">
            <Eyebrow as="h2">{about.missionLabel}</Eyebrow>
            <p className="h3 mt-4">{about.mission}</p>
          </div>
        </div>
      </section>

      <section id="verticals" className="band scroll-mt-16 bg-paper-2">
        <div className="shell">
          <h2 className="h2 max-w-[14em]">{about.verticalsTitle}</h2>
          <div className="ruled mt-12">
            {verticals.map((v) => (
              <article key={v.id} className="grid gap-x-8 gap-y-3 py-8 lg:grid-cols-12">
                <div className="flex items-center gap-3 lg:col-span-3">
                  <span className="flex w-14 shrink-0 justify-center"><VerticalLogo id={v.id} height={44} /></span>
                  <h3 className="h3">{v.name}</h3>
                </div>
                <p className="font-medium text-ink lg:col-span-3">{v.role}</p>
                <p className="lg:col-span-4">{v.body}</p>
                <p className="lg:col-span-2 lg:text-right"><TextLink to={v.to}>{v.cta}</TextLink></p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="registrations" aria-labelledby="registrations-title" className="band scroll-mt-16">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="registrations-title" className="h2 max-w-[14em]">{reg.title}</h2>
            <p className="h3 mt-6">{registration.enterpriseName}</p>
            <p className="lead mt-2">{reg.summary}</p>
            <p className="small mt-6 max-w-prose text-muted">{reg.note}</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <dl className="ruled border-t border-line-strong">
              {registrationRows.map(([k, v]) => (
                <div key={k} className="grid gap-x-6 gap-y-1 border-b border-line py-3.5 sm:grid-cols-[13rem_1fr]">
                  <dt className="small font-medium text-muted">{k}</dt>
                  <dd className="text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <h3 className="h3 mt-12">{reg.structureTitle}</h3>
            <p className="mt-3">{reg.structureBody}</p>
            <ul className="mt-5 space-y-3">
              {reg.structure.map((v) => (
                <li key={v.name} className="border-t border-line pt-3">
                  <span className="font-medium text-ink">{v.name}</span>
                  <span className="text-muted"> · {v.body}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="shell">
          <h2 className="h2 max-w-[16em]">{about.chainTitle}</h2>
          <ol className="mt-12 grid grid-cols-2 border-t border-line-strong md:grid-cols-3 xl:grid-cols-6">
            {operatingChain.map((step, i) => (
              <Reveal as="li" key={step} delay={i * 60} className="border-b border-line py-5 pr-4">
                <span className="small index-no font-medium text-gold">{String(i + 1).padStart(2, '0')}</span>
                <p className="h3 mt-3">{step}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {about.founder.name && about.founder.body && (
        <section aria-labelledby="founder-title" className="band bg-paper-2">
          <div className={`shell grid gap-10 lg:grid-cols-12 lg:items-center`}>
            {about.founder.photo?.src && <PhotoSlot photo={about.founder.photo} className="aspect-[4/5] max-w-md lg:col-span-5" />}
            <div className={about.founder.photo?.src ? 'lg:col-span-6 lg:col-start-7' : 'lg:col-span-8'}>
              <Eyebrow>{about.founder.eyebrow}</Eyebrow>
              <h2 id="founder-title" className="h2 mt-5">{about.founder.name}</h2>
              <p className="lead mt-6 max-w-[40ch]">{about.founder.body}</p>
            </div>
          </div>
        </section>
      )}

      <section className="band">
        <div className="shell">
          <h2 className="h2 max-w-[14em]">{about.stateTitle}</h2>
          <p className="mt-5 max-w-prose">{about.stateLead}</p>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {about.state.map((s) => (
              <div key={s.status} className="border-t border-line-strong pt-6">
                <StatusLabel status={s.status} />
                <h3 className="h3 mt-4">{s.heading}</h3>
                <p className="mt-3">{s.body}</p>
              </div>
            ))}
          </div>

          <h3 className="h3 mt-16">{about.standsTitle}</h3>
          <ul className="ruled mt-4">
            <li className="grid gap-x-6 gap-y-2 py-4 sm:grid-cols-12 sm:items-baseline">
              <span className="text-ink sm:col-span-5">{about.standsSoftware.title}</span>
              <span className="sm:col-span-3"><StatusLabel status="operational" /></span>
              <span className="small text-muted sm:col-span-4">{about.standsSoftware.note}</span>
            </li>
            {projects.map((p) => (
              <li key={p.slug} className="grid gap-x-6 gap-y-2 py-4 sm:grid-cols-12 sm:items-baseline">
                <span className="text-ink sm:col-span-5">{p.title}</span>
                <span className="sm:col-span-3"><StatusLabel status={p.status} /></span>
                <span className="small text-muted sm:col-span-4">{verticalById(p.vertical).name}</span>
              </li>
            ))}
          </ul>
          <p className="small mt-4 max-w-prose text-muted">
            {about.standsNote} <TextLink to="/projects">{about.standsLink}</TextLink> for detail.
          </p>
        </div>
      </section>

      <section className="band border-t border-line">
        <div className="shell grid gap-6 lg:grid-cols-12">
          <h2 className="h2 lg:col-span-5">{about.rooted.heading}</h2>
          <p className="lead lg:col-span-6 lg:col-start-7">{about.rooted.body}</p>
        </div>
      </section>

      <Partnerships />
    </>
  )
}
