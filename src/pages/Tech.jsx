import { PhotoFigure } from '../components/Scenes.jsx'
import { Button } from '../components/ui.jsx'
import { PageHero, Partnerships, Portfolio, VerticalEyebrow } from '../components/shared.jsx'
import { agriProduct, contactPath, productsNote, tech, techCapabilities } from '../data/content.js'
import { seo } from '../data/seo.js'
import useDocumentMeta from '../lib/useDocumentMeta.js'

export default function Tech() {
  useDocumentMeta(seo.tech)
  return (
    <>
      <PageHero
        eyebrow={<VerticalEyebrow id="tech" />}
        title={tech.title}
        lede={tech.intro}
        art={<PhotoFigure slot="aerial-farm" note="Farm plots in Punjab, seen from above." eager />}
      />

      <section className="band">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <h2 className="h2 lg:col-span-5">{tech.recordsTitle}</h2>
          <div className="lead space-y-5 lg:col-span-6 lg:col-start-7">
            <p>{tech.records[0]}</p>
            <p className="text-muted">{tech.records[1]}</p>
          </div>
        </div>
      </section>

      <section id="farmgrid" className="on-dark band scroll-mt-16 bg-ink text-paper">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow !text-gold-light">{agriProduct.category}</p>
            <h2 className="h2 mt-5 !text-paper">{agriProduct.name}</h2>
            <p className="lead mt-6 max-w-[46ch] text-paper/90">{agriProduct.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={agriProduct.url} external variant="light" aria-label="FarmGrid website">{tech.farmgrid.visit}</Button>
              <Button to="/products/farmgrid" variant="secondary-light">{tech.farmgrid.details}</Button>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h3 className="eyebrow !text-gold-light">{tech.farmgrid.coversTitle}</h3>
            <ul className="mt-4 border-t-2 border-paper">
              {agriProduct.modules.map((m) => <li key={m} className="border-b border-paper/20 py-2.5">{m}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section id="on-the-farm" className="band">
        <div className="shell">
          <h2 className="h2 max-w-[14em]">{tech.changesTitle}</h2>
          <p className="mt-5 max-w-prose text-muted">{tech.changesNote}</p>
          <dl className="ruled mt-10">
            {tech.changes.map((c) => (
              <div key={c.problem} className="grid gap-x-8 gap-y-2 py-6 lg:grid-cols-12">
                <dt className="lg:col-span-4">
                  <span className="eyebrow block">{tech.problemLabel}</span>
                  <span className="h3 mt-2 block">{c.problem}</span>
                </dt>
                <dd className="lg:col-span-7 lg:col-start-6">
                  <span className="eyebrow block">{tech.answerLabel}</span>
                  <span className="mt-2 block">{c.answer}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="portfolio" className="band bg-paper-2">
        <div className="shell">
          <h2 className="h2 max-w-[14em]">{tech.portfolioTitle}</h2>
          <p className="mt-5 max-w-prose text-muted">{tech.portfolioNote}</p>
          <div className="mt-10"><Portfolio /></div>
          <p className="small mt-4 text-muted">{productsNote}</p>
        </div>
      </section>

      <section className="band">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="h2">{tech.capabilitiesTitle}</h2>
            <p className="mt-5 text-muted">{tech.capabilitiesNote}</p>
          </div>
          <ul className="ruled lg:col-span-7 lg:col-start-6">
            {techCapabilities.map((c) => (
              <li key={c.title} className="flex items-baseline justify-between gap-6 py-3">
                <span className="text-ink">{c.title}</span>
                <span className={`small shrink-0 font-medium ${c.state === 'Live' ? 'text-forest' : 'text-muted'}`}>{c.state}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band border-t border-line">
        <div className="shell flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="h2 max-w-[14em]">{tech.ctaTitle}</h2>
          <Button to={contactPath('technology')} className="shrink-0 self-start lg:self-auto">{tech.cta}</Button>
        </div>
      </section>

      <Partnerships />
    </>
  )
}
