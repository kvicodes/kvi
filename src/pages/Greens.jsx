import Img from '../components/Img.jsx'
import FarmPin from '../components/FarmPin.jsx'
import GreensLogo from '../components/GreensLogo.jsx'
import PhotoSlot from '../components/PhotoSlot.jsx'
import { Button, Reveal, TextLink } from '../components/ui.jsx'
import { PageHero, Partnerships } from '../components/shared.jsx'
import {
  contactPath,
  featuredProduct,
  greens,
  greensChain,
  greensChainNote,
  greensScope,
  partnershipModels,
  ricePack,
} from '../data/content.js'
import { seo } from '../data/seo.js'
import useDocumentMeta from '../lib/useDocumentMeta.js'
import { diaryPath, hasDiary } from '../data/diary/index.js'
import { proofCopy } from '../data/proof.js'

export default function Greens() {
  useDocumentMeta(seo.greens)
  return (
    <>
      <PageHero
        eyebrow={
          <div className="flex items-center gap-5">
            <GreensLogo size={112} />
            <p className="eyebrow">{greens.tagline}</p>
          </div>
        }
        title={greens.title}
        lede={greens.intro}
        art={<PhotoSlot photo={greens.heroPhoto} eager captioned ratio="aspect-[4/3]" />}
      />

      <section className="band">
        <div className="shell">
          <h2 className="h2 max-w-[14em]">{greens.chainTitle}</h2>
          <ol className="ruled mt-10 grid md:grid-cols-5 md:[&>*]:border-b-0">
            {greensChain.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 60} className="py-5 md:border-r md:border-line md:px-5 md:first:pl-0 md:last:border-r-0">
                <span className="small index-no font-medium text-gold">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h3 mt-2">{step.title}</h3>
                <p className="small mt-2 text-muted">{step.body}</p>
              </Reveal>
            ))}
          </ol>
          <p className="small mt-6 max-w-prose text-muted">{greensChainNote}</p>
        </div>
      </section>

      <section id="kaimur-farms" aria-labelledby="kaimur-farms-title" className="band scroll-mt-16 bg-paper-2">
        <div className="shell">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="eyebrow">{greens.kaimurFarms.eyebrow}</p>
              <h2 id="kaimur-farms-title" className="h2 mt-5">{greens.kaimurFarms.title}</h2>
            </div>
            <p className="lead lg:col-span-5 lg:col-start-8">{greens.kaimurFarms.body}</p>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
            {greens.kaimurFarms.farms.map((f) => (
              <li key={f.id}><TextLink to={`/greens#kaimur-farms-${f.id}`} arrow>{f.title}</TextLink></li>
            ))}
          </ul>
          {greens.kaimurFarms.farms.map((farm) => (
            <div key={farm.id} id={`kaimur-farms-${farm.id}`} className="mt-16 scroll-mt-20 border-t border-line-strong pt-8">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
                <h3 className="h3 lg:col-span-6 !text-3xl">{farm.title}</h3>
                <div className="lg:col-span-5 lg:col-start-8">
                  <p className="lead">{farm.body}</p>
                  {hasDiary(farm.id) && <p className="mt-3"><TextLink to={diaryPath(farm.id)} arrow>{proofCopy.diary.link}</TextLink></p>}
                </div>
              </div>
              {farm.view && (
                <figure className="mt-8">
                  <div className="relative aspect-square overflow-hidden rounded-img sm:aspect-[16/9] lg:aspect-[21/9]">
                    <Img
                      src={farm.view.src}
                      srcSet={farm.view.srcSet}
                      sizes="100vw"
                      alt={farm.view.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                      style={{ objectPosition: farm.view.pin.join(' ') }}
                    />
                    <FarmPin name={farm.title.split(' - ')[1]} at={farm.view.pin} />
                  </div>
                  <figcaption className="small mt-2.5 text-muted">{farm.view.caption}</figcaption>
                </figure>
              )}
              {farm.photos && <ul className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
                {farm.photos.map((p, i) => (
                  <li key={p.src} className={i === 0 ? 'col-span-2 lg:col-span-4' : ''}>
                    <PhotoSlot
                      photo={p}
                      captioned
                      sizes={i === 0 ? '100vw' : '(min-width:1024px) 25vw, 50vw'}
                      ratio={i === 0 ? 'aspect-[16/9] lg:aspect-[21/9]' : 'aspect-[4/5]'}
                    />
                  </li>
                ))}
              </ul>}
              {farm.film && (
                <figure className="mt-8 max-w-3xl">
                  <video
                    controls
                    muted
                    playsInline
                    preload="none"
                    poster={farm.film.poster}
                    aria-label={farm.film.label}
                    className="aspect-video w-full rounded-img bg-field object-cover"
                  >
                    <source src={farm.film.src} type="video/mp4" />
                  </video>
                  <figcaption className="small mt-2.5 text-muted">{farm.film.caption}</figcaption>
                </figure>
              )}
              {farm.note && <p className="small mt-6 text-muted">{farm.note}</p>}
            </div>
          ))}
          <Button to={contactPath('farm-development')} className="mt-12">{greens.kaimurFarms.cta}</Button>
        </div>
      </section>

      <section id="agri-products" className="on-dark band scroll-mt-16 bg-field text-bone">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <PhotoSlot photo={ricePack} captioned ratio="aspect-[814/1312]" sizes="(min-width:520px) 420px, 100vw" className="mx-auto w-full max-w-[420px] lg:col-span-5 [&_figcaption]:!text-bone/70" />
          <div className="lg:col-span-6 lg:col-start-7 lg:self-center">
            <p className="eyebrow !text-gold-light">{greens.product.statusLine(featuredProduct)}</p>
            <h2 className="h2 mt-5 !text-bone">{featuredProduct.name}</h2>
            <p className="lead mt-6 max-w-[46ch]">{featuredProduct.body}</p>
            <p className="mt-6">{featuredProduct.variety}</p>
            <p className="mt-5">{greens.product.packs(featuredProduct)}</p>
            <p className="mt-5">{featuredProduct.availability}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to={contactPath('product-partnership', { product: 'mokari' })} variant="light">{greens.product.cta}</Button>
              <Button to="/greens/mokari-gobindbhog-rice" variant="secondary-light">{greens.product.more}</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="h2">{greens.scopeTitle}</h2>
            <p className="mt-5 text-muted">{greens.scopeNote}</p>
          </div>
          <div className="grid gap-x-10 gap-y-10 md:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {greensScope.map((group) => (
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

      <section className="band bg-paper-2">
        <div className="shell">
          <h2 className="h2 max-w-[14em]">{greens.partnersTitle}</h2>
          <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-4">
            {partnershipModels.map((m) => (
              <div key={m.title} className="border-t border-line-strong pt-4">
                <h3 className="text-lg font-medium">{m.title}</h3>
                <p className="small mt-2 text-muted">{m.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-10"><TextLink to={contactPath('agri-partnership')} arrow>{greens.partnersCta}</TextLink></p>
        </div>
      </section>

      <Partnerships />
    </>
  )
}
