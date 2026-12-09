import { Link } from 'react-router-dom'
import PouchMock from '../components/PouchMock.jsx'
import { SCREENS } from '../lib/screens.js'
import { Button, Eyebrow, Reveal, StatusLabel, TextLink } from '../components/ui.jsx'
import { agriProduct, allProducts, company, hasPage, home, productPath, projects, whatsappUrl } from '../data/content.js'
import { seo } from '../data/seo.js'
import useDocumentMeta from '../lib/useDocumentMeta.js'

/* 1. Hero: the farm first, in KVI's own photographs. */
function Hero() {
  const c = home.hero
  return (
    <section className="on-dark bg-field text-paper">
      <div className="shell grid gap-12 pb-12 pt-12 md:pt-20 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-16">
        <div className="lg:col-span-6">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h1 className="h1 mt-6">
            {c.titleLines[0]}
            <br />
            {c.titleLines[1]}
          </h1>
          <p className="lead mt-7 max-w-[560px] text-[#DCE5D6]">{c.lead}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button to={c.primary.to} variant="gold">{c.primary.label}</Button>
            <Button href={c.secondary.href} external variant="secondary-light">{c.secondary.label}</Button>
          </div>
        </div>
        <div className="relative pb-10 lg:col-span-6 lg:col-start-7 lg:pb-12 lg:pl-6">
          <figure className="overflow-hidden rounded-[20px] bg-field-2">
            <img
              src={c.photo.src}
              srcSet={c.photo.srcSet}
              sizes="(min-width:1024px) 46vw, 100vw"
              alt={c.photo.alt}
              loading="eager"
              decoding="async"
              className="aspect-[4/3] w-full object-cover lg:aspect-[5/4]"
            />
          </figure>
          <figure className="absolute -bottom-0 left-4 w-[44%] overflow-hidden rounded-2xl border-[6px] border-field bg-field-2 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.6)] lg:-left-2">
            <img
              src={c.inset.src}
              srcSet={c.inset.srcSet}
              sizes="(min-width:1024px) 20vw, 44vw"
              alt={c.inset.alt}
              loading="eager"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
          </figure>
        </div>
      </div>
      <div className="border-t border-white/15">
        <dl className="shell grid gap-x-8 gap-y-5 py-7 sm:grid-cols-3">
          {c.facts.map((f) => (
            <div key={f.k}>
              <dt className="eyebrow !text-gold-light">{f.k}</dt>
              <dd className="mt-1.5 text-[#DCE5D6]">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* Stats: the numbers KVI can state. A tile with no value is not drawn. */
function Stats() {
  const tiles = home.stats.filter((s) => s.value)
  if (tiles.length < 2) return null
  return (
    <section aria-label="KVI in numbers" className="bg-sand">
      <div className="shell grid grid-cols-2 gap-x-6 gap-y-8 py-10 md:py-12 lg:grid-cols-4">
        {tiles.map((s) => (
          <div key={s.label}>
            <p className="font-display text-[44px] font-medium leading-none tracking-[-0.02em] text-ink md:text-[56px]">{s.value}</p>
            <p className="small mt-2 text-ink-soft">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

// Each step has its own colour. Fills carry the number (white on the darker
// three, field green on the gold); `ink` is the shade safe for small text.
const TONES = {
  leaf: { fill: 'bg-leaf-ink text-white', ink: 'text-leaf-ink' },
  clay: { fill: 'bg-clay text-white', ink: 'text-clay-ink' },
  sky: { fill: 'bg-sky text-white', ink: 'text-sky-ink' },
  harvest: { fill: 'bg-harvest text-[#1F2A1F]', ink: 'text-harvest-ink' },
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
        <ol className="mt-12 grid border-t-2 border-field md:mt-16 md:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-line">
          {c.steps.map((s, i) => {
            const tone = TONES[s.tone]
            return (
              <Reveal as="li" key={s.to} delay={i * 80} className="border-b border-line lg:border-b-0 lg:px-8 lg:first:pl-0 lg:last:pr-0">
                <Link to={s.to} className="group flex h-full flex-col py-7">
                  <span className="flex items-center gap-3">
                    <span aria-hidden="true" className={`flex h-9 w-9 items-center justify-center rounded-full text-[15px] font-semibold ${tone.fill}`}>{s.no}</span>
                    <span className={`eyebrow !font-semibold ${tone.ink}`}>{s.label}</span>
                  </span>
                  <span className="h3 mt-5 block">{s.title}</span>
                  <span className="mt-3 block flex-1">{s.body}</span>
                  <span aria-hidden="true" className="arrow mt-5 text-ink">→</span>
                </Link>
              </Reveal>
            )
          })}
        </ol>
        <p className="mt-10"><TextLink to={c.about.to} arrow>{c.about.label}</TextLink></p>
      </div>
    </section>
  )
}

/* 3. Kaimur Farms: the farm itself, in KVI's own photographs. */
function FarmPhoto({ photo, ratio, sizes }) {
  return (
    <figure className="relative overflow-hidden rounded-2xl bg-field-2">
      <div className={ratio}>
        <img
          src={photo.src}
          srcSet={photo.srcSet}
          sizes={sizes}
          alt={photo.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
      <figcaption aria-hidden="true" className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-night/90 to-transparent px-4 pb-3 pt-10 text-sm leading-snug text-paper">
        {photo.caption}
      </figcaption>
    </figure>
  )
}

function Farm() {
  const c = home.farm
  const [wide, ...pair] = c.photos
  return (
    <section aria-labelledby="farm-title" className="on-dark band bg-field text-paper">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-5">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 id="farm-title" className="h2 mt-5">{c.title}</h2>
          <p className="lead mt-6 text-[#DCE5D6]">{c.body}</p>
          <p className="mt-8"><TextLink to={c.cta.to} arrow className="!text-gold-light">{c.cta.label}</TextLink></p>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:col-span-7">
          <div className="col-span-2">
            <FarmPhoto photo={wide} ratio="aspect-[16/9]" sizes="(min-width:1024px) 58vw, 100vw" />
          </div>
          {pair.map((p) => (
            <FarmPhoto key={p.src} photo={p} ratio="aspect-[4/3]" sizes="(min-width:1024px) 29vw, 50vw" />
          ))}
        </div>
      </div>
    </section>
  )
}

/* 4. From the farm: the first product under our own name. */
function Rice() {
  const c = home.rice
  const message = `${whatsappUrl}?text=${encodeURIComponent(c.cta.message)}`
  return (
    <section aria-labelledby="rice-title" className="band">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
        <div className="flex h-[460px] items-center justify-center overflow-hidden rounded-2xl bg-sand lg:col-span-6">
          {c.image ? (
            <img
              src={c.image.src}
              srcSet={c.image.srcSet}
              sizes="(min-width:1024px) 280px, 60vw"
              alt={c.image.alt}
              loading="lazy"
              decoding="async"
              className="h-full w-auto max-w-full object-contain py-6"
            />
          ) : (
            <PouchMock name={c.drawn.name} weight={c.drawn.weight} className="h-[400px] w-auto" />
          )}
        </div>
        <div className="lg:col-span-6">
          <p className="inline-block rounded-full bg-harvest-tint px-3.5 py-1.5 text-sm font-medium text-[#5E400B]">{c.chip}</p>
          <h2 id="rice-title" className="h2 mt-5">{c.title}</h2>
          <p className="lead mt-5 max-w-[40ch]">{c.body}</p>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {c.chips.map((x) => (
              <li key={x} className="rounded-full border border-field/40 px-3.5 py-1.5 text-sm font-medium text-ink">{x}</li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href={message} external>{c.cta.label}</Button>
            <TextLink to={c.more.to} arrow>{c.more.label}</TextLink>
          </div>
        </div>
      </div>
    </section>
  )
}

/* 5. KVI Tech: tested on our ground first. */
const FARM_UNITS = ['Field', 'Orchard', 'Shed', 'Pond']

function ShowcaseCard({ p }) {
  const shot = SCREENS[p.screens[0].key]
  return (
    <Link to={productPath(p)} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-[#FBF8F1] hover:border-field">
      <div className="overflow-hidden bg-[#0D0D0D]">
        <img
          src={shot.src}
          srcSet={shot.srcSet}
          sizes="(min-width:1024px) 380px, (min-width:640px) 33vw, 100vw"
          width={shot.w}
          height={shot.h}
          alt=""
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="eyebrow !text-sky-ink">{p.sector}</span>
        <span className="h3 mt-2 block text-[24px]">{p.name}</span>
        <span className="small mt-2 block flex-1 text-muted">{p.line}</span>
        <span aria-hidden="true" className="arrow mt-4 text-ink">→</span>
      </div>
    </Link>
  )
}

function Tech() {
  const c = home.tech
  const f = c.featured
  const byId = (id) => allProducts.find((p) => p.id === id)
  const lines = Object.fromEntries(c.products.map((x) => [x.id, x.line]))
  const showcase = c.showcase.map((id) => ({ ...byId(id), line: lines[id] })).filter((p) => p.listed && p.screens)
  const rest = c.products.filter((x) => !c.showcase.includes(x.id)).map((x) => ({ ...byId(x.id), line: x.line })).filter((p) => p.listed)
  return (
    <section aria-labelledby="tech-title" className="band bg-paper-2">
      <div className="shell">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow className="!text-sky-ink">{c.eyebrow}</Eyebrow>
            <h2 id="tech-title" className="h2 mt-5">{c.title}</h2>
          </div>
          <p className="lead lg:col-span-4 lg:col-start-9">{c.lead}</p>
        </div>

        <article className="on-dark mt-12 grid gap-8 rounded-[20px] bg-field p-7 text-paper md:mt-14 md:p-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <p className="eyebrow">{f.eyebrow}</p>
            <h3 className="h2 mt-4">{f.title}</h3>
            <p className="mt-5 max-w-[52ch] text-paper/90">{f.body}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href={agriProduct.url} external variant="light" aria-label={`${f.visit} (opens the FarmGrid website)`}>
                {f.visit} <span aria-hidden="true" className="ml-1.5">→</span>
              </Button>
              <TextLink to={f.details.to} arrow>{f.details.label}</TextLink>
            </div>
          </div>
          <div aria-hidden="true" className="lg:col-span-5 lg:col-start-8">
            <div className="grid grid-cols-2 gap-2.5">
              {FARM_UNITS.map((u) => (
                <span key={u} className="rounded-lg bg-field-2 px-3 py-5 text-center text-sm font-medium text-paper">{u}</span>
              ))}
            </div>
            <div className="mt-2.5 rounded-lg bg-harvest-light py-3 text-center text-sm font-semibold text-field">One farm view</div>
          </div>
        </article>

        <p className="eyebrow mt-14">The same approach, on other businesses</p>
        <ul className="mt-4 grid gap-5 md:grid-cols-3">
          {showcase.map((p) => (
            <li key={p.id}><ShowcaseCard p={p} /></li>
          ))}
        </ul>

        <ul className="mt-8 grid border-t border-line sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4">
          {rest.map((p) => {
            const inner = (
              <>
                <span className="font-display text-[20px] leading-tight text-ink">{p.name}{!hasPage(p) && <span aria-hidden="true" className="ml-1.5">↗</span>}</span>
                <span className="small mt-1 block text-muted">{p.line}</span>
              </>
            )
            const cls = 'block border-b border-line py-4 hover:text-field'
            return (
              <li key={p.id}>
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
    </section>
  )
}

/* 6. Work under way, from projects.js with its real statuses. */
const VERTICAL_INK = { greens: 'text-leaf-ink', infra: 'text-clay-ink', tech: 'text-sky-ink' }

function Work() {
  const c = home.work
  const rows = c.slugs.map((s) => projects.find((p) => p.slug === s)).filter(Boolean)
  return (
    <section aria-labelledby="work-title" className="band">
      <div className="shell grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="work-title" className="h2">{c.title}</h2>
          <p className="lead mt-5">{c.lead}</p>
        </div>
        <div className="lg:col-span-8">
          <ul className="border-t border-line">
            {rows.map((p) => (
              <li key={p.slug} className="grid grid-cols-[1fr_auto] items-center gap-x-5 gap-y-1 border-b border-line py-5 sm:grid-cols-[6rem_1fr_auto]">
                <span className={`small col-span-2 font-semibold sm:col-span-1 ${VERTICAL_INK[p.vertical]}`}>{c.verticalLabel[p.vertical]}</span>
                {p.link?.to ? (
                  <Link to={p.link.to} className="font-display text-[22px] leading-tight text-ink underline-offset-4 hover:underline">{p.title}</Link>
                ) : (
                  <span className="font-display text-[22px] leading-tight text-ink">{p.title}</span>
                )}
                <StatusLabel status={p.status} />
              </li>
            ))}
          </ul>
          <p className="mt-8"><TextLink to={c.all.to} arrow>{c.all.label}</TextLink></p>
        </div>
      </div>
    </section>
  )
}

/* 7. Closing call to action. */
function Closing() {
  const c = home.closing
  return (
    <section aria-labelledby="closing-title" className="band bg-harvest text-[#1F2A1F]">
      <div className="shell">
        <h2 id="closing-title" className="h2 max-w-[16em] !text-[#1F2A1F]">{c.title}</h2>
        <p className="lead mt-4 text-[#1F2A1F]">{c.sub}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href={whatsappUrl} external>{c.whatsapp}</Button>
          <Button href={`mailto:${company.email}`} variant="secondary" className="max-w-full !border-[#1F2A1F] !text-[#1F2A1F] hover:!bg-[#1F2A1F] hover:!text-paper">
            {c.email}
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
      <Stats />
      <Model />
      <Farm />
      <Rice />
      <Tech />
      <Work />
      <Closing />
    </>
  )
}
