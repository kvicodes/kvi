import Img from '../components/Img.jsx'
import { useEffect, useRef, useState } from 'react'
import { Link } from '../components/Link.jsx'
import FarmPin from '../components/FarmPin.jsx'
import PouchMock from '../components/PouchMock.jsx'
import RicePreorder from '../components/RicePreorder.jsx'
import NumbersStrip from '../components/NumbersStrip.jsx'
import { diaryPath, hasDiary } from '../data/diary/index.js'
import { proofCopy } from '../data/proof.js'
import { SCREENS } from '../lib/screens.js'
import { Button, Eyebrow, Reveal, StatusLabel, TextLink } from '../components/ui.jsx'
import { agriProduct, allProducts, company, greens, hasPage, home as homeEn, productPath, projects, whatsappUrl } from '../data/content.js'
import { seo as seoEn } from '../data/seo.js'
import { valleyCopy as valleyCopyEn } from '../data/valley.js'
import * as hi from '../i18n/hi/home.js'
import { products as hiProducts } from '../i18n/hi/products.js'
import { seo as seoHi } from '../i18n/hi/ui.js'
import { LANG, useLocale, useT } from '../lib/locale.js'
import ValleyStage from '../components/valley/ValleyStage.jsx'
import YearPanel from '../components/valley/YearPanel.jsx'
import { kaimurMonth, kaimurTime, sunAltitude } from '../lib/kaimurSun.js'
import useDocumentMeta from '../lib/useDocumentMeta.js'
import { websiteLd } from '../lib/structuredData.js'

const useHome = () => useT(homeEn, hi.home, 'home')
const useValley = () => useT(valleyCopyEn, hi.valleyCopy, 'valleyCopy')

/** Kaimur's clock and whether its sun is up. Worked out in the browser; nothing is fetched. */
function KaimurNow() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 20000)
    return () => clearInterval(id)
  }, [])
  const alt = sunAltitude(now)
  const { place, up, down } = useValley().hud
  return (
    <p className="flex items-center gap-2.5 text-[15px] text-ink">
      <span aria-hidden="true" className={`h-2 w-2 rounded-full ${alt > 0 ? 'bg-gold-light' : 'bg-sky'}`} />
      <span>{place}, {kaimurTime(now)} IST. {alt > 0 ? up : down}</span>
    </p>
  )
}

/* "What brings you here?": four ways in, one row on desktop, 2 x 2 on phones. */
function Audience() {
  const c = useHome().audience
  return (
    <nav aria-labelledby="audience-title" className="shell relative pb-6">
      <p id="audience-title" className="eyebrow">{c.title}</p>
      <ul className="mt-3 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {c.options.map((o) => (
          <li key={o.label} className="audience-tile">
            <Link to={o.to} className="audience-link">
              <span className="block font-medium text-ink">{o.label}<span aria-hidden="true" className="arrow ml-1.5">→</span></span>
              <span className="small mt-0.5 block text-muted">{o.note}</span>
            </Link>
            {o.also && <Link to={o.also.to} className="audience-also">{o.also.label}</Link>}
          </li>
        ))}
      </ul>
    </nav>
  )
}

/* 1. Hero: the valley itself. */
function Hero() {
  const c = useHome().hero
  const valleyCopy = useValley()
  return (
    <section data-stage="0" className="on-dark relative flex min-h-[100svh] flex-col justify-end text-bone">
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,rgb(5_11_8)_0%,rgb(5_11_8/0.75)_38%,transparent_74%)] lg:bg-[linear-gradient(to_right,rgb(5_11_8/0.92)_0%,rgb(5_11_8/0.6)_38%,transparent_66%)]" />
      <div className="shell relative pb-8 pt-28 lg:flex lg:flex-1 lg:flex-col lg:justify-center lg:pb-4">
        <h1 className="h1 hero-title">
          <span className="hero-rise block" style={{ '--i': 1 }}>{c.titleLines[0]}</span>
          <span className="hero-rise block" style={{ '--i': 2 }}>{c.titleLines[1]}</span>
        </h1>
        <p className="lead hero-rise mt-6 max-w-[500px] text-ink-soft" style={{ '--i': 4 }}>{c.lead}</p>
        <div className="hero-rise mt-8 flex flex-wrap gap-3" style={{ '--i': 5 }}>
          <Button to={c.primary.to}>{c.primary.label}</Button>
          <Button href={c.secondary.href} external variant="secondary-light">{c.secondary.label}</Button>
        </div>
      </div>
      <Audience />
      <div className="shell relative flex flex-wrap items-center justify-between gap-x-8 gap-y-1 pb-7">
        <KaimurNow />
        <p className="ground-note small hidden md:block">{valleyCopy.caption.ground}</p>
      </div>
    </section>
  )
}

const TONES = { leaf: 'text-leaf-ink', clay: 'text-clay-ink', sky: 'text-sky-ink', harvest: 'text-gold-light' }
const STEP_CAPTION = ['grow', 'build', 'run', null]

/* 2. The model: grow, build, run, offer, each with its own view of the valley. */
function Model() {
  const c = useHome().model
  const valleyCopy = useValley()
  return (
    <section id="model" aria-labelledby="model-title">
      <div data-stage="1" className="relative flex min-h-[100svh] items-center">
        <div aria-hidden="true" className="absolute inset-0 bg-paper/60" />
        <div className="shell relative text-center">
          <h2 id="model-title" className="h1 mx-auto max-w-[13em] text-balance !text-[clamp(36px,5.6vw,80px)]">{c.title}</h2>
          <p className="lead mx-auto mt-7 max-w-[50ch]">{c.side}</p>
          <p className="mt-6"><TextLink to={c.about.to} arrow>{c.about.label}</TextLink></p>
        </div>
      </div>
      <ol className="shell">
        {c.steps.map((s, i) => (
          <li key={s.to} data-stage={i + 2} className="valley-scene">
            <div className="valley-panel">
              <p className={`text-lg font-medium ${TONES[s.tone]}`}>{s.label}</p>
              <h3 className="h2 mt-3">{s.title}</h3>
              <p className="mt-4">{s.body}</p>
              <Link to={s.to} className="btn btn-secondary mt-6" aria-label={`${s.label}: ${s.title}`}>
                {s.cta}<span aria-hidden="true" className="arrow ml-2">→</span>
              </Link>
              {STEP_CAPTION[i] && <p className="small mt-5 text-muted">{valleyCopy.caption[STEP_CAPTION[i]]}{i === 0 && <span className="ground-note"> {valleyCopy.caption.growPins}</span>}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

/* The opening: one sticky 3D stage, with the hero, the model and the year over it. */
function Valley() {
  const root = useRef(null)
  const [month, setMonth] = useState(kaimurMonth)
  return (
    <div ref={root} className="relative -mt-[4.5rem]">
      <ValleyStage root={root} month={month} />
      <div className="valley-over">
        <Hero />
        <Model />
        <section data-stage="6" aria-labelledby="year-title" className="shell valley-scene">
          <YearPanel month={month} onMonth={setMonth} />
        </section>
      </div>
    </div>
  )
}

/* 3. Kaimur Farms: each farm gets a whole screen of its own ground. */
function Farm() {
  const c = useHome().farm
  const locale = useLocale()
  const filmFor = (name) => {
    const film = greens.kaimurFarms.farms.find((x) => x.film && x.title.endsWith(name))?.film
    return film && locale === 'hi' && hi.films[name] ? { ...film, ...hi.films[name] } : film
  }
  const scenes = c.scenes.map((f) => ({ ...f, film: filmFor(f.name) }))
  return (
    <section aria-labelledby="farm-title" className="on-dark relative bg-paper text-bone">
      <div className="band shell">
        <h2 id="farm-title" className="h1 !text-[clamp(38px,6vw,84px)]">{c.title}</h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <p className="lead lg:col-span-7">{c.body}</p>
          <p className="lg:col-span-4 lg:col-start-9 lg:self-end lg:text-right"><TextLink to={c.cta.to} arrow>{c.cta.label}</TextLink></p>
        </div>
      </div>
      {scenes.map((f) => (
        <article key={f.name} className="farm-scene">
          <Img src={(f.cover ?? f.view).src} srcSet={(f.cover ?? f.view).srcSet} sizes="100vw" alt={(f.cover ?? f.view).alt} loading="lazy" decoding="async" style={{ objectPosition: f.focus ?? f.view.pin.join(' ') }} />
          {f.view && <FarmPin name={f.name} at={f.view.pin} />}
          <div className="shell pb-10 pt-[42vh] lg:pb-14">
            <h3 className="h1 !text-[clamp(44px,9vw,136px)]">{f.name}</h3>
            <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="lead max-w-[40ch]">{f.body}</p>
                <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                  <TextLink to={f.to} arrow>{f.cta}</TextLink>
                  {hasDiary(f.name.toLowerCase()) && <TextLink to={diaryPath(f.name.toLowerCase())} arrow>{proofCopy.diary.link}</TextLink>}
                </p>
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                {f.film && (
                  <figure className="mb-2.5">
                    <video controls muted playsInline preload="none" poster={f.film.poster} aria-label={f.film.label} className="aspect-video w-full rounded-xl bg-field object-cover">
                      <source src={f.film.src} type="video/mp4" />
                    </video>
                    <figcaption className="small mt-2 text-ink-soft">{f.film.caption}</figcaption>
                  </figure>
                )}
                {f.view && <p className="small text-ink-soft lg:text-right">{f.view.caption}</p>}
                {f.photos && <ul className="grid grid-cols-3 gap-2.5">
                  {f.photos.map((p) => (
                    <li key={p.src} className="overflow-hidden rounded-xl">
                      <Img src={p.src} srcSet={p.srcSet} sizes="(min-width:1024px) 16vw, 32vw" alt={p.alt} loading="lazy" decoding="async" className="aspect-square w-full object-cover" />
                    </li>
                  ))}
                </ul>}
              </div>
            </div>
          </div>
        </article>
      ))}
    </section>
  )
}

/* 4. From the farm: the first product under our own name. */
function Rice() {
  const c = useHome().rice
  return (
    <section aria-labelledby="rice-title" className="band relative bg-paper-2">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
        <Reveal className="flex h-[520px] items-center justify-center overflow-hidden rounded-[28px] bg-[radial-gradient(circle_at_50%_45%,rgb(240_196_106/0.30),rgb(15_29_21)_68%)] lg:col-span-6">
          {c.image ? (
            <Img
              src={c.image.src}
              srcSet={c.image.srcSet}
              sizes="(min-width:1024px) 280px, 60vw"
              alt={c.image.alt}
              loading="lazy"
              decoding="async"
              className="h-full w-auto max-w-full rounded-[40px] object-contain py-6"
            />
          ) : (
            <PouchMock name={c.drawn.name} weight={c.drawn.weight} className="h-[400px] w-auto" />
          )}
        </Reveal>
        <Reveal delay={150} className="lg:col-span-6">
          <p className="inline-block rounded-full bg-harvest-tint px-3.5 py-1.5 text-sm font-medium text-gold-light">{c.chip}</p>
          <h2 id="rice-title" className="h2 mt-5">{c.title}</h2>
          <p className="lead mt-5 max-w-[40ch]">{c.body}</p>
          <RicePreorder className="mt-7" />
          <p className="mt-6"><TextLink to={c.more.to} arrow>{c.more.label}</TextLink></p>
        </Reveal>
      </div>
    </section>
  )
}

/* 5. KVI Tech: tested on our ground first. */

function ShowcaseCard({ p }) {
  const shot = SCREENS[p.screens[0].key]
  return (
    <Link to={productPath(p)} className="deck-card">
      <Img src={shot.src} srcSet={shot.srcSet} sizes="(min-width:1024px) 480px, 100vw" width={shot.w} height={shot.h} alt="" loading="lazy" decoding="async" className="aspect-[16/11] w-full object-cover object-top" />
      <span className="block border-t border-line p-5">
        <span className="h3 block">{p.name}</span>
        <span className="small mt-1.5 block text-muted">{p.line}</span>
      </span>
    </Link>
  )
}

function Tech() {
  const c = useHome().tech
  const f = c.featured
  const locale = useLocale()
  const byId = (id) => allProducts.find((p) => p.id === id)
  // Each product's one-line promise, from its own file in data/products/.
  const promise = (id) => (locale === 'hi' && hiProducts[id]?.promise) || byId(id).promise
  const showcase = c.showcase.map((id) => ({ ...byId(id), line: promise(id) })).filter((p) => p.listed && p.screens)
  const rest = c.products.filter((x) => !c.showcase.includes(x.id)).map((x) => ({ ...byId(x.id), line: promise(x.id) })).filter((p) => p.listed)
  return (
    <section aria-labelledby="tech-title" className="band overflow-hidden">
      <div className="shell">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow className="!text-sky-ink">{c.eyebrow}</Eyebrow>
            <h2 id="tech-title" className="h2 mt-5">{c.title}</h2>
          </div>
          <p className="lead lg:col-span-4 lg:col-start-9">{c.lead}</p>
        </div>

        <Reveal as="article" className="on-dark mt-12 grid gap-8 rounded-[20px] bg-field p-7 text-bone md:mt-14 md:p-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <p className="eyebrow">{f.eyebrow}</p>
            <h3 className="h2 mt-4">{f.title}</h3>
            <p className="mt-5 max-w-[52ch] text-bone/90">{f.body}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href={agriProduct.url} external variant="light" aria-label={f.visitLabel}>
                {f.visit} <span aria-hidden="true" className="ml-1.5">→</span>
              </Button>
              <TextLink to={f.details.to} arrow>{f.details.label}</TextLink>
            </div>
          </div>
          <div aria-hidden="true" className="lg:col-span-5 lg:col-start-8">
            <div className="grid grid-cols-2 gap-2.5">
              {f.units.map((u) => (
                <span key={u} className="rounded-lg bg-field-2 px-3 py-5 text-center text-sm font-medium text-bone">{u}</span>
              ))}
            </div>
            <div className="mt-2.5 rounded-lg bg-harvest-light py-3 text-center text-sm font-semibold text-night">{f.oneView}</div>
          </div>
        </Reveal>

        <p className="eyebrow mt-14">{c.others}</p>
        <ul className="deck mt-5">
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
            const cls = 'block border-b border-line py-4 hover:border-forest'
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
  const c = useHome().work
  const locale = useLocale()
  const rows = c.slugs
    .map((s) => projects.find((p) => p.slug === s))
    .filter(Boolean)
    .map((p) => (locale === 'hi' && hi.projectTitles[p.slug] ? { ...p, title: hi.projectTitles[p.slug] } : p))
  return (
    <section aria-labelledby="work-title" className="band bg-paper-2">
      <div className="shell grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="work-title" className="h2">{c.title}</h2>
          <p className="lead mt-5">{c.lead}</p>
        </div>
        <div className="lg:col-span-8">
          <ul className="border-t border-line">
            {rows.map((p, i) => (
              <Reveal as="li" delay={i * 90} key={p.slug} className="grid grid-cols-[1fr_auto] items-center gap-x-5 gap-y-1 border-b border-line py-5 sm:grid-cols-[6rem_1fr_auto]">
                <span className={`small col-span-2 font-semibold sm:col-span-1 ${VERTICAL_INK[p.vertical]}`}>{c.verticalLabel[p.vertical]}</span>
                {p.link?.to ? (
                  <Link to={p.link.to} className="font-display text-[22px] leading-tight text-ink underline-offset-4 hover:underline">{p.title}</Link>
                ) : (
                  <span className="font-display text-[22px] leading-tight text-ink">{p.title}</span>
                )}
                <StatusLabel status={p.status} />
              </Reveal>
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
  const c = useHome().closing
  return (
    <section aria-labelledby="closing-title" className="band bg-harvest text-night">
      <div className="shell">
        <h2 id="closing-title" className="h1 max-w-[12em] !text-[clamp(38px,6vw,84px)] !text-night">{c.title}</h2>
        <p className="lead mt-5 text-night">{c.sub}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href={whatsappUrl} external className="!border-night !bg-night !text-bone hover:!bg-field">{c.whatsapp}</Button>
          <Button href={`mailto:${company.email}`} variant="secondary" className="max-w-full !border-[#1F2A1F] !text-[#1F2A1F] hover:!bg-[#1F2A1F] hover:!text-bone">
            {c.email}
          </Button>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const locale = useLocale()
  const seo = useT(seoEn.home, seoHi.home, 'seo.home')
  useDocumentMeta({
    ...seo,
    jsonLd: websiteLd(LANG[locale]),
  })
  return (
    <>
      <Valley />
      <NumbersStrip />
      <Farm />
      <Rice />
      <Tech />
      <Work />
      <Closing />
    </>
  )
}
