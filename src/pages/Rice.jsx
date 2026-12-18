import GreensLogo from '../components/GreensLogo.jsx'
import Photo from '../components/Photo.jsx'
import PhotoSlot from '../components/PhotoSlot.jsx'
import { PhotoBand } from '../components/Scenes.jsx'
import { Button, Eyebrow, TextLink } from '../components/ui.jsx'
import RicePreorder from '../components/RicePreorder.jsx'
import { contactPath, featuredProduct as productEn, ricePack as packEn, ricePage as pageEn, scenes } from '../data/content.js'
import { seo as seoEn } from '../data/seo.js'
import * as hi from '../i18n/hi/rice.js'
import { seo as seoHi } from '../i18n/hi/ui.js'
import { useLocale, useT } from '../lib/locale.js'
import { riceLd } from '../lib/structuredData.js'
import useDocumentMeta from '../lib/useDocumentMeta.js'

const ENQUIRY = contactPath('product-partnership', { product: 'mokari' })

export default function Rice() {
  const locale = useLocale()
  const seo = useT(seoEn.rice, seoHi.rice, 'seo.rice')
  useDocumentMeta({ ...seo, jsonLd: riceLd(locale) })
  const c = useT(pageEn, hi.ricePage, 'ricePage')
  const featuredProduct = useT(productEn, hi.featuredProduct, 'featuredProduct')
  const ricePack = useT(packEn, hi.ricePack, 'ricePack')
  const harvest = useT(scenes.riceHarvest, hi.riceHarvest, 'scenes.riceHarvest')
  return (
    <>
      <section className="border-b border-line">
        <div className="shell grid gap-10 pb-16 pt-12 md:pb-24 md:pt-16 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <h1 className="h1 mt-6 text-balance">{featuredProduct.name}</h1>
            <p className="h3 mt-5 italic">{c.line}</p>
            <p className="lead mt-6 max-w-[42ch]">{featuredProduct.body}</p>
            <RicePreorder interestTo={ENQUIRY} className="mt-9" />
            <p className="mt-8"><TextLink to="/greens" arrow>{c.back}</TextLink></p>
          </div>
          <PhotoSlot photo={ricePack} eager captioned ratio="aspect-[814/1312]" sizes="(min-width:560px) 500px, 100vw" className="mx-auto w-full max-w-[500px] lg:col-span-6" />
        </div>
      </section>

      <PhotoBand scene={harvest} />

      <section aria-labelledby="facts-title" className="band bg-paper-2">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <GreensLogo tone="green" size={144} />
            <h2 id="facts-title" className="h2 mt-7">{c.factsTitle}</h2>
            <p className="mt-5">{featuredProduct.variety}</p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <dl className="ruled">
              {c.facts.map(([k, v]) => (
                <div key={k} className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-12 sm:items-baseline">
                  <dt className="eyebrow sm:col-span-4">{k}</dt>
                  <dd className="text-ink sm:col-span-8">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="small mt-5 text-muted">{featuredProduct.availability}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="uses-title" className="on-dark band bg-field text-bone">
        <div className="shell">
          <Eyebrow className="!text-gold-light">{c.usesEyebrow}</Eyebrow>
          <h2 id="uses-title" className="h2 mt-5 max-w-[14em] !text-bone">{c.usesTitle}</h2>
          <ul className="mt-10 grid gap-x-8 gap-y-8 md:grid-cols-3">
            {c.uses.map((u) => (
              <li key={u.title}>
                <Photo slot={u.slot} sizes="(min-width:768px) 33vw, 100vw" className="mb-5 aspect-[4/3] rounded-img" />
                <h3 className="h3 border-t border-bone/50 pt-4 !text-bone">{u.title}</h3>
                <p className="mt-3 text-bone/90">{u.body}</p>
              </li>
            ))}
          </ul>
          <p className="small mt-8 text-bone/75">{c.usesNote}</p>
        </div>
      </section>

      <section aria-labelledby="trade-title" className="band">
        <div className="shell flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="trade-title" className="h2 max-w-[16em]">{c.tradeTitle}</h2>
            <p className="lead mt-5 max-w-[44ch]">{c.tradeBody}</p>
            <p className="mt-6"><TextLink to="/greens#kaimur-farms" arrow>{c.farms}</TextLink></p>
          </div>
          <Button to={ENQUIRY} className="shrink-0 self-start lg:self-auto">{c.tradeCta}</Button>
        </div>
      </section>
    </>
  )
}
