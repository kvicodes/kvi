import InfraProjects from '../components/InfraProjects.jsx'
import SitePlan from '../components/SitePlan.jsx'
import { Typology } from '../components/Drawings.jsx'
import Photo from '../components/Photo.jsx'
import PhotoSlot from '../components/PhotoSlot.jsx'
import { PhotoBand } from '../components/Scenes.jsx'
import { farmPhotos, dhangarhaPhotos } from '../data/farmPhotos.js'
import { Button } from '../components/ui.jsx'
import { PageHero, Partnerships, VerticalEyebrow } from '../components/shared.jsx'
import { buildStages, contactPath, infra, infraScope, infraTypologies, scenes, ui } from '../data/content.js'
import { seo } from '../data/seo.js'
import useDocumentMeta from '../lib/useDocumentMeta.js'

export default function Infra() {
  useDocumentMeta(seo.infra)
  return (
    <>
      <PageHero
        eyebrow={<VerticalEyebrow id="infra" />}
        title={infra.title}
        lede={infra.lead}
        art={
          <figure>
            <Photo slot="construction" eager sizes="(min-width:1024px) 50vw, 100vw" className="aspect-[4/3] rounded-img" />
            <figcaption className="small mt-3 text-muted">{ui.illustrativePhoto}</figcaption>
          </figure>
        }
      />

      <section className="band">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <h2 className="h2 lg:col-span-6">{infra.introTitle}</h2>
          <div className="lead space-y-5 lg:col-span-5 lg:col-start-8">
            <p>{infra.intro[0]}</p>
            <p className="text-muted">{infra.intro[1]}</p>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper-2">
        <div className="shell pt-12 md:pt-16">
          <h2 className="h3">{infra.planTitle}</h2>
          <p className="small mt-1 text-muted">{infra.planNote}</p>
        </div>
        <div className="shell mt-6 pb-12 md:pb-16">
          <div className="hidden aspect-[16/10] w-full lg:block">
            <SitePlan tone="light" labels title={infra.planTitleDesktop} slice={false} />
          </div>
          <div className="aspect-[4/3] w-full lg:hidden">
            <SitePlan tone="light" labels title={infra.planTitleMobile} viewBox="100 170 860 640" />
          </div>
        </div>
      </section>

      <section className="band">
        <div className="shell">
          <h2 className="h2 max-w-[14em]">{infra.structuresTitle}</h2>
          <div className="mt-10 grid gap-x-10 gap-y-12 md:grid-cols-2">
            {infraTypologies.map((t) => (
              <article key={t.kind}>
                <div className="rounded-img border border-line bg-paper-2 p-4 lg:p-8">
                  <Typology kind={t.kind} title={t.title} />
                </div>
                <h3 className="h3 mt-4">{t.title}</h3>
                <p className="mt-1">{t.body}</p>
              </article>
            ))}
          </div>
          <p className="small mt-8 text-muted">{infra.structuresNote}</p>
        </div>
      </section>

      <section aria-labelledby="on-farm-title" className="shell pb-16 md:pb-24">
        <div className="grid grid-cols-1 gap-6 border-t border-line-strong pt-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">{infra.onFarm.eyebrow}</p>
            <h2 id="on-farm-title" className="h2 mt-4">{infra.onFarm.title}</h2>
            <p className="mt-4">{infra.onFarm.body}</p>
          </div>
          <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8">
            <PhotoSlot photo={farmPhotos.landscape} captioned sizes="(min-width:1024px) 33vw, 100vw" ratio="aspect-[4/3]" />
            <PhotoSlot photo={dhangarhaPhotos.pondHill} captioned sizes="(min-width:1024px) 33vw, 100vw" ratio="aspect-[4/3]" />
          </div>
        </div>
      </section>

      <PhotoBand scene={scenes.sprinklers} />

      <section className="band bg-paper-2">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="h2">{infra.scopeTitle}</h2>
            <p className="mt-5 text-muted">{infra.scopeNote}</p>
          </div>
          <div className="grid gap-x-10 gap-y-10 md:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {infraScope.map((group) => (
              <div key={group.heading} className="border-t border-line-strong pt-4">
                <h3 className="h3">{group.heading}</h3>
                <ul className="mt-3 space-y-1.5">
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="shell">
          <h2 className="h2 max-w-[14em]">{infra.stagesTitle}</h2>
          <ol className="mt-10 grid grid-cols-2 border-t border-line-strong md:grid-cols-3 xl:grid-cols-6">
            {buildStages.map((s) => (
              <li key={s.no} className="border-b border-line py-5 pr-4">
                <p className="small index-no font-medium text-gold">{s.no}</p>
                <p className="h3 mt-2">{s.title}</p>
              </li>
            ))}
          </ol>
          <Button to={contactPath('infrastructure')} className="mt-10">{infra.stagesCta}</Button>
        </div>
      </section>

      <InfraProjects />

      <Partnerships />
    </>
  )
}
