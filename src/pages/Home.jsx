import { useState } from 'react'
import { Link } from 'react-router-dom'
import Photo from '../components/Photo.jsx'
import { ConnectionDiagram, InfraSection, TechGrid } from '../components/Visuals.jsx'
import { Button, Reveal, StatusLabel, TextLink, VerticalMark } from '../components/ui.jsx'
import { Partnerships, ProjectEntry } from '../components/shared.jsx'
import { approach, company, rooted, vision, visionNote } from '../data/company.js'
import { allProducts, hasPage, liveProductCount, productPath } from '../data/products.js'
import { projects } from '../data/projects.js'
import { verticalById } from '../data/verticals.js'
import { seo } from '../data/seo.js'
import useDocumentMeta from '../lib/useDocumentMeta.js'

const greens = verticalById('greens')
const tech = verticalById('tech')
const infra = verticalById('infra')

/* -------------------------------------------------------------------------
   1. Hero: three words, three panels. The panels are links into the
   verticals and widen on hover; on load they open like shutters.
   ------------------------------------------------------------------------- */

const PANELS = [
  { v: greens, art: <Photo slot="orchard" eager sizes="(min-width:1024px) 22vw, 33vw" className="drift h-full w-full" /> },
  {
    v: tech,
    art: (
      <div className="h-full w-full bg-ink-raised">
        <TechGrid labels={false} fill className="h-full w-full" />
      </div>
    ),
  },
  { v: infra, art: <Photo slot="construction" eager sizes="(min-width:1024px) 22vw, 33vw" className="drift h-full w-full" /> },
]

function Hero() {
  return (
    <section className="on-dark on-ink relative overflow-hidden bg-ink text-paper">
      <div className="shell grid min-h-[100svh] gap-8 pb-8 pt-28 lg:grid-cols-12 lg:gap-10 lg:pb-12 lg:pt-32">
        <div className="flex flex-col justify-end lg:col-span-6">
          <p className="label rise text-sage" style={{ '--d': '100ms' }}>Kaimur Valley Innovations · Bihar, India</p>
          <h1 className="display mt-6 text-[clamp(3.6rem,16vw,7rem)] leading-[0.86] lg:text-[clamp(4rem,8.4vw,9.5rem)]">
            {['Land.', 'Code.', 'Structure.'].map((w, i) => (
              <span key={w} className="line-mask">
                <span style={{ '--d': `${250 + i * 140}ms` }}>{w}</span>
              </span>
            ))}
          </h1>
          <p className="lede rise mt-8 max-w-[34ch] text-paper/90" style={{ '--d': '800ms' }}>
            KVI builds businesses across agriculture, software and infrastructure: three disciplines of one company, working from the same ground.
          </p>
          <div className="rise mt-9 flex flex-wrap gap-3" style={{ '--d': '950ms' }}>
            <Button to="/#verticals" variant="solid-light" className="max-sm:px-4">Explore the Verticals</Button>
            <Button to="/contact" variant="line-light" className="max-sm:px-4">Start a Conversation</Button>
          </div>
        </div>

        <div className="flex h-[46svh] gap-2 sm:h-[52svh] lg:col-span-6 lg:h-auto lg:min-h-[72svh] lg:gap-3">
          {PANELS.map(({ v, art }, i) => (
            <Link
              key={v.id}
              to={v.to}
              aria-label={`${v.name}: ${v.material.toLowerCase()}`}
              className="shutter group relative flex-1 overflow-hidden transition-[flex-grow] duration-slow ease-survey hover:flex-[1.7] focus-visible:flex-[1.7]"
              style={{ '--d': `${200 + i * 180}ms` }}
            >
              <div className="absolute inset-0">{art}</div>
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
                <p className="label index-no text-paper/70">0{i + 1}</p>
                <p className="mt-1 flex items-center gap-2 text-sm font-medium sm:text-base">
                  <VerticalMark id={v.id} size={13} className="hidden shrink-0 sm:block" />
                  <span className="truncate">{v.name.replace('KVI ', '')}</span>
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <p className="shell small -mt-4 pb-6 text-sage/70 lg:text-right">Photographs illustrative, not KVI projects.</p>
    </section>
  )
}

/* -------------------------------------------------------------------------
   2. Introduction: the intersection, said once in words and once in a diagram.
   ------------------------------------------------------------------------- */

function Introduction() {
  const facts = [
    ['3', 'verticals, one company'],
    [String(liveProductCount), 'KVI Tech products with live sites'],
    ['Kaimur', 'Bihar, where KVI began'],
  ]
  return (
    <section aria-labelledby="intro-title" className="band">
      <div className="shell grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="label text-muted">The company</p>
          <h2 id="intro-title" className="display display-l mt-5 max-w-[10em]">One company. Three disciplines.</h2>
          <div className="mt-10 max-w-[40ch] space-y-6 font-serif text-[clamp(1.6rem,2.4vw,2.35rem)] leading-[1.2]">
            <p>KVI works where agriculture, software and infrastructure meet.</p>
            <p className="text-muted">
              Greens decides what the land should produce. Infra builds what that work needs. Tech keeps it measured and managed, and its products serve industries well beyond the farm.
            </p>
          </div>
          <dl className="mt-14 grid grid-cols-3 border-t border-line">
            {facts.map(([n, label]) => (
              <div key={label} className="border-r border-line pr-3 pt-5 last:border-r-0 sm:pr-6 [&:not(:first-child)]:pl-3 sm:[&:not(:first-child)]:pl-6">
                <dt className="sr-only">{label}</dt>
                <dd>
                  <span className="block font-serif text-[clamp(2rem,4.4vw,4rem)] leading-none">{n}</span>
                  <span className="small mt-2 block text-muted">{label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <Reveal className="self-center lg:col-span-5">
          <ConnectionDiagram className="mx-auto w-full max-w-[520px]" />
        </Reveal>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------
   3. The verticals: three surfaces, three compositions.
   ------------------------------------------------------------------------- */

function Highlights({ items, rule }) {
  return (
    <ul className={`mt-8 border-b ${rule}`}>
      {items.map((h) => (
        <li key={h} className={`border-t py-3 text-base ${rule}`}>{h}</li>
      ))}
    </ul>
  )
}

function VerticalHead({ v, index, tone }) {
  return (
    <>
      <p className={`label flex items-center gap-3 ${tone}`}>
        <span className="index-no">0{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-current" />
        <span>{v.material}</span>
      </p>
      <h3 className="mt-6 flex items-center gap-3 text-xl font-medium">
        <VerticalMark id={v.id} size={20} />
        {v.name}
      </h3>
      <p className="display display-m mt-4 max-w-[11em]">{v.tagline}</p>
    </>
  )
}

function Verticals() {
  return (
    <section id="verticals" aria-labelledby="verticals-title">
      <div className="shell band-sm">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="verticals-title" className="display display-l lg:col-span-7">Three verticals.</h2>
          <p className="lede text-muted lg:col-span-4 lg:col-start-9">Each with its own ground, its own tools and its own way of working, and all of them one KVI.</p>
        </div>
      </div>

      {/* Greens: photograph-led, forest surface. */}
      <article className="on-dark surface-greens">
        <div className="grid lg:grid-cols-12">
          <div className="group relative min-h-[56svh] lg:col-span-7 lg:min-h-[88svh]">
            <Photo slot="aerial-farm" sizes="(min-width:1024px) 58vw, 100vw" className="zoom-frame absolute inset-0" />
            <p className="small absolute bottom-0 left-0 bg-field/80 px-4 py-2 text-sage">Illustrative photograph</p>
          </div>
          <Reveal className="shell flex flex-col justify-center py-16 lg:col-span-5 lg:max-w-none lg:px-14 xl:px-20">
            <VerticalHead v={greens} index={1} tone="text-rice" />
            <p className="mt-6 max-w-[42ch] text-paper/85">{greens.body}</p>
            <Highlights items={greens.highlights} rule="border-line-dark" />
            <div className="mt-10"><Button to={greens.to} variant="solid-light">{greens.cta}</Button></div>
          </Reveal>
        </div>
      </article>

      {/* Tech: ink surface, the product network as the picture. */}
      <article className="on-dark on-ink surface-tech">
        <div className="shell grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <Reveal className="flex flex-col justify-center lg:col-span-5">
            <VerticalHead v={tech} index={2} tone="text-signal" />
            <p className="mt-6 max-w-[42ch] text-paper/85">{tech.body}</p>
            <Highlights items={tech.highlights} rule="border-line-dark" />
            <div className="mt-10 flex flex-wrap gap-3">
              <Button to={tech.to} variant="solid-light">{tech.cta}</Button>
              <Button to="/products" variant="line-light">All Products</Button>
            </div>
          </Reveal>
          <div className="lg:col-span-7 lg:col-start-6 xl:col-span-6 xl:col-start-7">
            <TechGrid className="w-full" title={`KVI Tech product network: ${allProducts.filter((p) => p.listed).map((p) => p.name).join(', ')}`} />
          </div>
        </div>
      </article>

      {/* Infra: sand surface, drafting grid, photograph and section drawing. */}
      <article className="surface-infra drafting">
        <div className="shell grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <div className="order-2 grid grid-cols-6 gap-3 lg:order-1 lg:col-span-7">
            <div className="group col-span-6 sm:col-span-4">
              <Photo slot="construction" sizes="(min-width:1024px) 38vw, 66vw" className="zoom-frame aspect-[4/5]" />
            </div>
            <div className="col-span-6 grid grid-cols-2 gap-3 sm:col-span-2 sm:flex sm:flex-col">
              <Photo slot="canal" sizes="(min-width:1024px) 18vw, 33vw" className="aspect-square" />
              <div className="flex flex-col justify-between border-t border-graphite/25 pt-3 sm:mt-3">
                <p className="label text-copper">Section A</p>
                <InfraSection className="mt-3 w-full" title="Section drawing: a store, a channel and a structure on one ground line, with dimension marks" />
                <p className="small mt-4 text-muted">Illustrative photographs and drawing, not KVI projects.</p>
              </div>
            </div>
          </div>
          <Reveal className="order-1 flex flex-col justify-center lg:order-2 lg:col-span-5">
            <VerticalHead v={infra} index={3} tone="text-copper" />
            <div className="dimension mt-8 w-40 text-copper" aria-hidden="true" />
            <p className="mt-8 max-w-[42ch]">{infra.body}</p>
            <Highlights items={infra.highlights} rule="border-graphite/20" />
            <div className="mt-10"><Button to={infra.to}>{infra.cta}</Button></div>
          </Reveal>
        </div>
      </article>
    </section>
  )
}

/* -------------------------------------------------------------------------
   4. Products: an index with a detail pane. Every fact comes from products.js.
   ------------------------------------------------------------------------- */

const STATUS = { live: 'operational', development: 'development' }

function ProductDetail({ p }) {
  return (
    <div key={p.id} className="pane-in">
      <div className="flex flex-wrap items-center gap-3">
        <StatusLabel status={STATUS[p.status] || 'planned'} />
        <span className="small text-muted">{p.sector}</span>
      </div>
      <p className="title mt-6">{p.category}</p>
      <p className="lede mt-4 max-w-[40ch] text-muted">{p.summary}</p>
      {p.workflow && (
        <ol className="mt-8 flex flex-wrap gap-2 text-sm" aria-label={`${p.name} workflow`}>
          {p.workflow.map((l) => <li key={l} className="rounded-s bg-stone px-2.5 py-1">{l}</li>)}
        </ol>
      )}
      {!p.workflow && p.modules && (
        <ul className="mt-8 border-b border-line text-base">
          {p.modules.slice(0, 4).map((l) => <li key={l} className="border-t border-line py-2.5">{l.split(' — ')[0]}</li>)}
        </ul>
      )}
      <div className="mt-10 flex flex-wrap gap-3">
        {hasPage(p) && <Button to={productPath(p)}>About {p.name}</Button>}
        {p.listed && (
          <Button href={p.url} external variant="line-dark" aria-label={`${p.name} website`}>
            Visit website <span aria-hidden="true" className="ml-1">↗</span>
          </Button>
        )}
      </div>
    </div>
  )
}

function Products() {
  const [active, setActive] = useState(0)
  const current = allProducts[active]
  return (
    <section id="products" aria-labelledby="products-title" className="band">
      <div className="shell">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="label text-muted">KVI Tech products</p>
            <h2 id="products-title" className="display display-l mt-5 max-w-[10em]">Software in use today.</h2>
          </div>
          <p className="text-muted lg:col-span-4 lg:col-start-9">
            Products built by KVI Tech. Status reflects what is true today: live products have public sites; others are named as they stand.
          </p>
        </div>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12">
          <ol className="border-b border-line lg:col-span-6">
            {allProducts.map((p, i) => {
              const on = i === active
              return (
                <li key={p.id} className="border-t border-line">
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-pressed={on}
                    className="group flex w-full items-baseline gap-5 py-4 text-left max-lg:pointer-events-none lg:py-3"
                  >
                    <span className="small index-no w-6 shrink-0 text-muted">{String(i + 1).padStart(2, '0')}</span>
                    <span className={`flex-1 font-serif text-[clamp(1.9rem,3.4vw,3.4rem)] leading-none transition-colors duration-300 ${on ? 'lg:text-graphite' : 'lg:text-graphite/35'} group-hover:text-graphite`}>
                      {p.name}
                    </span>
                    <span className="small hidden text-right text-muted sm:block">{p.status === 'live' ? 'Live' : 'In development'}</span>
                  </button>
                  {/* Phones and tablets: the facts sit under each name. */}
                  <div className="pb-6 pl-11 lg:hidden">
                    <p className="small text-muted">{p.category}</p>
                    <p className="mt-2">{p.summary}</p>
                    <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-base">
                      {hasPage(p) && <TextLink to={productPath(p)}>About {p.name}</TextLink>}
                      {p.listed && <TextLink href={p.url} external>Visit website</TextLink>}
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>
          <div className="hidden lg:col-span-5 lg:col-start-8 lg:block">
            <div className="sticky top-28 border-t border-graphite pt-8">
              <ProductDetail p={current} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------
   5. Approach: six steps on a rule that fills as the reader arrives.
   ------------------------------------------------------------------------- */

function Approach() {
  return (
    <section aria-labelledby="approach-title" className="on-dark band surface-greens">
      <div className="shell">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="label text-rice">Our approach</p>
            <h2 id="approach-title" className="display display-l mt-5 max-w-[10em]">From idea to operation.</h2>
          </div>
          <p className="lede text-paper/85 lg:col-span-4 lg:col-start-9">
            KVI does not stop at the plan. The same six steps carry a farm, a structure or a software product from first look to daily use.
          </p>
        </div>
        <ol className="mt-16 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:mt-24 lg:grid-cols-6">
          {approach.map((s, i) => (
            <Reveal as="li" key={s.no} delay={i * 110}>
              <p className="index-no font-serif text-[clamp(3rem,5vw,4.6rem)] leading-none text-rice">{s.no}</p>
              <div className="step-rule mt-5" />
              <h3 className="title mt-5">{s.title}</h3>
              <p className="small mt-3 text-paper/75">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------
   6. Work under way: one featured initiative, then the ledger.
   ------------------------------------------------------------------------- */

function Initiatives() {
  // Lead with KVI Greens' product: FarmGrid already leads the product index.
  const lead = projects.find((p) => p.slug === 'mokari-gobindbhog-rice') || projects[0]
  const rest = projects.filter((p) => p !== lead)
  const v = verticalById(lead.vertical)
  return (
    <section aria-labelledby="work-title" className="band">
      <div className="shell">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="label text-muted">Projects and initiatives</p>
            <h2 id="work-title" className="display display-l mt-5">Work under way.</h2>
          </div>
          <p className="text-muted lg:col-span-4 lg:col-start-9">
            Each entry carries its real status. Nothing here is a client project or a completed case study unless it says so.
          </p>
        </div>

        <article className="group mt-14 grid gap-8 border-t border-graphite pt-8 lg:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <StatusLabel status={lead.status} />
            <h3 className="display display-m mt-6">{lead.title}</h3>
            <p className="small mt-3 inline-flex items-center gap-2 text-muted">
              <VerticalMark id={v.id} size={13} />
              {v.name} · {lead.category}
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="lede">{lead.description}</p>
            {lead.location && <p className="small mt-3 text-muted">{lead.location}</p>}
            {lead.link && <p className="mt-6"><TextLink to={lead.link.to}>{lead.link.label}</TextLink></p>}
          </div>
        </article>

        <div className="mt-10">
          {rest.slice(0, 3).map((p) => <ProjectEntry key={p.slug} project={p} />)}
        </div>
        <p className="mt-8"><TextLink to="/projects">All projects and initiatives</TextLink></p>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------
   7. The long view: Kaimur as the image, the directions as the text.
   ------------------------------------------------------------------------- */

function Vision() {
  return (
    <section aria-labelledby="vision-title" className="on-dark on-ink bg-ink text-paper">
      <div className="relative">
        <Photo slot="kaimur-range" sizes="100vw" className="aspect-[4/3] w-full sm:aspect-[16/10] lg:aspect-[21/9] [&_img]:object-[30%_85%]" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/10" />
        <div className="shell absolute inset-x-0 bottom-0 pb-10 lg:pb-16">
          <p className="label text-paper/80">The long view</p>
          <h2 id="vision-title" className="display display-l mt-5 max-w-[11em]">Built from Kaimur, for the long term.</h2>
        </div>
      </div>
      <div className="shell grid gap-12 pb-20 pt-12 lg:grid-cols-12 lg:pb-28 lg:pt-16">
        <div className="lg:col-span-4">
          <p className="lede text-paper/90">{rooted.body}</p>
          <p className="small mt-6 text-sage">{visionNote}</p>
          <p className="small mt-3 text-sage/70">The Kaimur Range, Bihar. Photograph: Indianvagabond, CC BY-SA 4.0.</p>
        </div>
        <ul className="lg:col-span-7 lg:col-start-6">
          {vision.map((d, i) => (
            <Reveal as="li" key={d.title} delay={i * 60} className="flex items-baseline gap-5 border-t border-line-dark py-4 last:border-b">
              <span className="small index-no w-6 shrink-0 text-sage">{String(i + 1).padStart(2, '0')}</span>
              <span className="flex-1 font-serif text-[clamp(1.6rem,2.8vw,2.7rem)] leading-tight">{d.title}</span>
              <VerticalMark id={d.vertical} size={14} className="shrink-0 text-sage" />
            </Reveal>
          ))}
        </ul>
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
      <Introduction />
      <Verticals />
      <Products />
      <Approach />
      <Initiatives />
      <Vision />
      <Partnerships />
    </>
  )
}
