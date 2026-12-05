import { PageHero, Partnerships } from '../components/shared.jsx'
import { PhotoFigure } from '../components/Scenes.jsx'
import { Button, TextLink } from '../components/ui.jsx'
import { contactPath, innovation, sustainability, sustainabilityNote, techCapabilities } from '../data/content.js'
import { seo } from '../data/seo.js'
import useDocumentMeta from '../lib/useDocumentMeta.js'

// `techCapabilities` carries the Live / Research state of each software
// capability, so this page cannot claim more than the Tech page does.
const stateOf = (title) => techCapabilities.find((c) => c.title === title)?.state

const ROW = 'grid gap-x-8 gap-y-4 py-10 lg:grid-cols-12'

export default function Innovation() {
  useDocumentMeta(seo.innovation)
  const a = innovation.agriculture
  return (
    <>
      <PageHero title={innovation.title} lede={innovation.lead} art={<PhotoFigure slot="greenhouse" note="Flowers in a polyhouse." eager />} />

      <section className="band">
        <div className="shell"><div className="ruled">
          {innovation.areas.map((area) => (
            <article key={area.id} id={area.id} className={ROW}>
              <h2 className="h2 lg:col-span-5">{area.title}</h2>
              <div className="lg:col-span-6 lg:col-start-7">
                <p className="lead">{area.body}</p>
                <ul className="mt-6">
                  {area.items.map((i) => (
                    <li key={i} className="flex items-baseline justify-between gap-4 border-t border-line py-2.5">
                      <span className="text-ink">{i}</span>
                      <span className="small text-muted">{stateOf(i)}</span>
                    </li>
                  ))}
                </ul>
                {area.link && <p className="mt-6"><TextLink to={area.link.to} arrow>{area.link.label}</TextLink></p>}
              </div>
            </article>
          ))}

          <article id="agriculture" className={ROW}>
            <h2 className="h2 lg:col-span-5">{a.title}</h2>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="lead">{a.body}</p>
              <p className="mt-6"><TextLink to="/projects" arrow>{a.link}</TextLink></p>
            </div>
          </article>

          <article id="sustainability" className={ROW}>
            <h2 className="h2 lg:col-span-5">{innovation.sustainabilityTitle}</h2>
            <div className="lg:col-span-6 lg:col-start-7">
              <ul>
                {sustainability.map((s) => (
                  <li key={s.title} className="border-t border-line py-3">
                    <h3 className="font-medium">{s.title}</h3>
                    <p className="text-muted">{s.body}</p>
                  </li>
                ))}
              </ul>
              <p className="small mt-4 text-muted">{sustainabilityNote}</p>
            </div>
          </article>
        </div></div>
      </section>

      <section className="band bg-paper-2">
        <div className="shell flex flex-wrap items-center justify-between gap-6">
          <h2 className="h2 max-w-[18em]">{innovation.ctaTitle}</h2>
          <Button to={contactPath('technology')}>{innovation.cta}</Button>
        </div>
      </section>
      <Partnerships />
    </>
  )
}
