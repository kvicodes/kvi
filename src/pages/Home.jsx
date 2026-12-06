import { Link } from 'react-router-dom'
import GreensLogo from '../components/GreensLogo.jsx'
import Photo from '../components/Photo.jsx'
import PhotoSlot from '../components/PhotoSlot.jsx'
import { PhotoBand, PhotoFigure } from '../components/Scenes.jsx'
import { Button, Eyebrow, Reveal, TextLink } from '../components/ui.jsx'
import { agriProduct, allProducts, company, hasPage, home, homeDineGrid, modelPictures, newProduct, productPath, projects, scenes, statuses, whatsappUrl } from '../data/content.js'
import { seo } from '../data/seo.js'
import useDocumentMeta from '../lib/useDocumentMeta.js'

/* 1. Hero: the farm first. */
function Hero() {
  const c = home.hero
  return (
    <section className="border-b border-line">
      <div className="shell grid gap-10 pb-16 pt-12 md:pb-24 md:pt-20 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-6">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h1 className="h1 mt-6">
            {c.titleLines[0]}
            <br />
            {c.titleLines[1]}
          </h1>
          <p className="lead mt-7 max-w-[40ch]">{c.lead}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button to={c.primary.to}>{c.primary.label}</Button>
            <Button to={c.secondary.to} variant="secondary">{c.secondary.label}</Button>
          </div>
        </div>
        <PhotoSlot photo={c.photo} eager captioned sizes="(min-width:1024px) 50vw, 100vw" className="lg:col-span-6" ratio="aspect-[4/3] lg:aspect-[5/6]" />
      </div>
    </section>
  )
}

function StepPicture({ picture }) {
  const frame = 'aspect-[4/3] w-full overflow-hidden'
  return (
    <figure className="pt-6 md:px-7 md:pt-7">
      {picture.own ? (
        <div className={`rounded-img ${frame} ${picture.contain ? 'bg-paper' : ''}`}>
          <img src={picture.own.src} srcSet={picture.own.srcSet} sizes="(min-width:1024px) 25vw, (min-width:768px) 50vw, 100vw" alt={picture.own.alt} loading="lazy" decoding="async" className={`h-full w-full ${picture.contain ? 'object-contain' : 'object-cover'}`} />
        </div>
      ) : (
        <Photo slot={picture.slot} sizes="(min-width:1024px) 25vw, (min-width:768px) 50vw, 100vw" className={`rounded-img ${frame}`} />
      )}
      <figcaption className="small mt-2 text-muted lg:max-xl:min-h-[3.2em]">{picture.label}</figcaption>
    </figure>
  )
}

/* 2. The model: grow, build, run, offer. */
function Model() {
  const c = home.model
  return (
    <section id="model" aria-labelledby="model-title" className="band scroll-mt-16 bg-paper-2">
      <div className="shell">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="model-title" className="h2 max-w-[14em] lg:col-span-7">{c.title}</h2>
          <p className="lead lg:col-span-4 lg:col-start-9">{c.side}</p>
        </div>
        <ol className="mt-12 grid gap-px border-t-2 border-ink bg-line-strong md:mt-16 md:grid-cols-2 lg:grid-cols-4">
          {c.steps.map((s, i) => (
            <Reveal as="li" key={s.to} delay={i * 80} className="flex flex-col bg-paper-2">
              <StepPicture picture={modelPictures[s.to]} />
              <Link to={s.to} className="group flex flex-1 flex-col py-7 md:p-7">
                <span className="eyebrow index-no !text-gold">{s.label}</span>
                <span className="h3 mt-5 block">{s.title}</span>
                <span className="mt-3 block flex-1">{s.body}</span>
                <span aria-hidden="true" className="arrow mt-5 text-ink">→</span>
              </Link>
            </Reveal>
          ))}
        </ol>
        <p className="mt-10"><TextLink to={c.about.to} arrow>{c.about.label}</TextLink></p>
      </div>
    </section>
  )
}

/* 3. Kaimur Farms: the farm itself, in KVI's own photographs. */
function Farm() {
  const c = home.farm
  return (
    <section aria-labelledby="farm-title" className="band">
      <div className="shell">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <h2 id="farm-title" className="h2 mt-5">{c.title}</h2>
          </div>
          <p className="lead lg:col-span-5 lg:col-start-8">{c.body}</p>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-3 md:mt-12 lg:grid-cols-4">
          {c.photos.map((p) => (
            <li key={p.src}>
              <PhotoSlot photo={p} captioned sizes="(min-width:1024px) 25vw, 50vw" ratio="aspect-[4/5]" />
            </li>
          ))}
        </ul>
        <p className="mt-8"><TextLink to={c.cta.to} arrow>{c.cta.label}</TextLink></p>
      </div>
    </section>
  )
}

/* 4. From the farm: the first product under our own name. */
function Rice() {
  const c = home.rice
  return (
    <section aria-labelledby="rice-title" className="band border-t border-line">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
        <PhotoSlot photo={c.photo} captioned ratio="aspect-[814/1312]" sizes="(min-width:520px) 440px, 100vw" className="mx-auto w-full max-w-[440px] lg:col-span-5" />
        <div className="lg:col-span-6 lg:col-start-7">
          <GreensLogo size={120} className="mb-7" />
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 id="rice-title" className="h2 mt-5">{c.title}</h2>
          <p className="lead mt-6 max-w-[38ch]">{c.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to={c.cta.to}>{c.cta.label}</Button>
            <Button to={c.ask.to} variant="secondary">{c.ask.label}</Button>
          </div>
        </div>
      </div>
    </section>
  )
}

/* 4. KVI Tech: tested on our ground first. */
function Tech() {
  const c = home.tech
  const f = c.featured
  const items = c.products.map((x) => ({ ...allProducts.find((p) => p.id === x.id), line: x.line })).filter((p) => p.listed)
  return (
    <section aria-labelledby="tech-title" className="on-dark band bg-ink text-paper">
      <div className="shell">
        <Eyebrow className="!text-gold-light">{c.eyebrow}</Eyebrow>
        <h2 id="tech-title" className="h2 mt-5 !text-paper">{c.title}</h2>
        <p className="lead mt-6 max-w-[46ch] text-paper/85">{c.lead}</p>

        <div className="mt-12 grid gap-8 md:mt-16 lg:grid-cols-12">
          <article className="flex flex-col rounded-img bg-forest p-7 md:p-9 lg:col-span-5">
            <p className="eyebrow !text-gold-light">{f.eyebrow}</p>
            <h3 className="h2 mt-5 !text-paper">{f.title}</h3>
            <p className="mt-5 flex-1 text-paper/90">{f.body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={agriProduct.url} external variant="light" aria-label={`${f.visit} (opens the FarmGrid website)`}>
                {f.visit} <span aria-hidden="true" className="ml-1.5">→</span>
              </Button>
              <Button to={f.details.to} variant="secondary-light">{f.details.label}</Button>
            </div>
          </article>

          <ul className="grid gap-px self-start overflow-hidden border-y border-paper/20 bg-paper/20 sm:grid-cols-2 lg:col-span-7">
            {items.map((p) => {
              const inner = (
                <>
                  <span className="h3 block !text-paper">{p.name}</span>
                  <span className="mt-1.5 block text-paper/75">{p.line}</span>
                </>
              )
              const cls = 'block h-full bg-ink px-1 py-6 hover:bg-[#25332A] sm:px-6'
              return (
                <li key={p.id} className={`bg-ink ${p.id === 'dinegrid' ? 'sm:col-span-2' : ''}`}>
                  {hasPage(p) ? (
                    <Link to={productPath(p)} className={cls}>{inner}</Link>
                  ) : (
                    <a href={p.url} target="_blank" rel="noreferrer noopener" className={cls}>{inner}</a>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* 5. The newest product. */
function DineGrid() {
  const c = homeDineGrid
  return (
    <section aria-labelledby="dinegrid-title" className="band border-b border-line bg-paper-2">
      <div className="shell">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <h2 id="dinegrid-title" className="h2 mt-5">{c.title}</h2>
          </div>
          <p className="lead lg:col-span-4 lg:col-start-9">{c.lead}</p>
        </div>
        <div className="mt-10 grid gap-5 md:mt-12 md:grid-cols-2">
          <PhotoFigure slot="thali" note="A thali on a restaurant table in Delhi." />
          <PhotoFigure slot="tandoor" note="A tandoor in Meerut." />
        </div>
        <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 md:mt-12 lg:grid-cols-4">
          {newProduct.surfaces.map((x, i) => (
            <Reveal as="li" key={x.title} delay={i * 80} className="border-t-2 border-ink pt-4">
              <h3 className="h3">{x.title}</h3>
              <p className="mt-3">{x.body}</p>
            </Reveal>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button to={c.details.to}>{c.details.label}</Button>
          <Button href={newProduct.url} external variant="secondary" aria-label={`${c.visit} (opens the DineGrid website)`}>{c.visit}</Button>
        </div>
      </div>
    </section>
  )
}

/* 6. Work under way, from projects.js with its real statuses. */
function Work() {
  const c = home.work
  const rows = c.slugs.map((s) => projects.find((p) => p.slug === s)).filter(Boolean)
  return (
    <section aria-labelledby="work-title" className="band">
      <div className="shell">
        <h2 id="work-title" className="h2">{c.title}</h2>
        <ul className="ruled mt-10 md:mt-12">
          {rows.map((p) => (
            <li key={p.slug} className="grid gap-x-6 gap-y-1 py-6 md:grid-cols-12 md:items-baseline">
              <span className="small font-medium text-gold md:col-span-2">{c.verticalLabel[p.vertical]}</span>
              <span className="md:col-span-7">
                {p.link?.to ? (
                  <Link to={p.link.to} className="h3 underline-offset-4 hover:underline">{p.title}</Link>
                ) : (
                  <span className="h3">{p.title}</span>
                )}
              </span>
              <span className="small text-muted md:col-span-3 md:text-right">{statuses[p.status].label}</span>
            </li>
          ))}
        </ul>
        <p className="mt-8"><TextLink to={c.all.to} arrow>{c.all.label}</TextLink></p>
      </div>
    </section>
  )
}

/* 7. Closing call to action. */
function Closing() {
  const c = home.closing
  return (
    <section aria-labelledby="closing-title" className="band bg-paper-2">
      <div className="shell">
        <h2 id="closing-title" className="h2 max-w-[16em]">{c.title}</h2>
        <p className="lead mt-4">{c.sub}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href={whatsappUrl} external>{c.whatsapp}</Button>
          <Button href={`mailto:${company.email}`} variant="secondary" className="max-w-full break-all max-sm:text-[14px]">
            {company.email}
          </Button>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  useDocumentMeta({
    ...seo.home,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: company.name,
      url: `${company.domain}/`,
    },
  })
  return (
    <>
      <Hero />
      <Model />
      <Farm />
      <Rice />
      <Tech />
      <DineGrid />
      <Work />
      <PhotoBand scene={scenes.kaimurRange} />
      <Closing />
    </>
  )
}
