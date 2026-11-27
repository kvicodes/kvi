import { Link } from 'react-router-dom'
import { Button, StatusLabel, TextLink, VerticalMark } from './ui.jsx'
import { adjacentProducts, hasPage, productPath } from '../data/products.js'
import { partnerAudiences, contactPath } from '../data/contact.js'
import { statuses } from '../data/projects.js'
import { verticalById } from '../data/verticals.js'
import { company, whatsappUrl } from '../data/company.js'

const HERO_TONE = {
  dark: { cls: 'on-dark bg-field text-paper', fade: 'var(--field)', soft: 'text-sage' },
  ink: { cls: 'on-dark on-ink bg-ink text-paper', fade: 'var(--ink)', soft: 'text-sage' },
  light: { cls: 'bg-stone text-graphite', fade: 'var(--stone)', soft: 'text-muted' },
  sand: { cls: 'surface-infra drafting', fade: 'var(--sand)', soft: 'text-muted' },
}

/**
 * First screen of every internal page. `art` sits behind the text, or beside
 * it when `side` is set (a right-hand panel on desktop, a band on phones).
 */
export function PageHero({ title, lede, art, tone = 'dark', side = false, eyebrow, children }) {
  const t = HERO_TONE[tone]
  if (side && art) {
    return (
      <section className={`relative overflow-hidden ${t.cls}`}>
        <div className="grid min-h-[78svh] lg:grid-cols-12">
          <div className="relative h-[42svh] lg:order-2 lg:col-span-6 lg:h-auto">
            <div className="shutter absolute inset-0">{art}</div>
            {/* Keeps the fixed header legible over the picture. */}
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-32" style={{ background: `linear-gradient(rgb(${t.fade} / 0.9), rgb(${t.fade} / 0))` }} />
          </div>
          <div className="shell flex flex-col justify-end pb-12 pt-10 lg:order-1 lg:col-span-6 lg:max-w-none lg:pb-20 lg:pt-36 lg:pr-12">
            {eyebrow && <div className={`rise mb-5 flex items-center gap-3 text-base ${t.soft}`}>{eyebrow}</div>}
            <h1 className="display display-l max-w-[11em]">
              <span className="line-mask"><span style={{ '--d': '150ms' }}>{title}</span></span>
            </h1>
            {lede && <p className="lede rise mt-6 max-w-[42ch]" style={{ '--d': '450ms' }}>{lede}</p>}
            {children}
          </div>
        </div>
      </section>
    )
  }
  return (
    <section className={`relative overflow-hidden ${t.cls}`}>
      {art && <div className="absolute inset-0">{art}</div>}
      {art && (
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ background: `linear-gradient(0deg, rgb(${t.fade}) 12%, rgb(${t.fade} / 0.72) 55%, rgb(${t.fade} / 0.3) 100%)` }}
        />
      )}
      <div className="shell relative flex min-h-[72svh] flex-col justify-end pb-12 pt-32 lg:min-h-[78svh] lg:pb-20">
        {eyebrow && <div className={`rise mb-5 flex items-center gap-3 text-base ${t.soft}`}>{eyebrow}</div>}
        <h1 className="display display-l max-w-[13em]">
          <span className="line-mask"><span style={{ '--d': '150ms' }}>{title}</span></span>
        </h1>
        {lede && <p className="lede rise mt-6 max-w-[46ch]" style={{ '--d': '450ms' }}>{lede}</p>}
        {children}
      </div>
    </section>
  )
}

export function VerticalEyebrow({ id }) {
  const v = verticalById(id)
  return (
    <>
      <VerticalMark id={id} size={18} />
      <span>{v.name}: {v.category}</span>
    </>
  )
}

/** Reusable project entry. Fields with no verified value simply do not render. */
export function ProjectEntry({ project }) {
  const v = verticalById(project.vertical)
  return (
    <article className="grid gap-x-8 gap-y-3 border-t border-line py-8 lg:grid-cols-12 lg:py-10">
      <div className="lg:col-span-5">
        <StatusLabel status={project.status} />
        <h3 className="title mt-4">{project.title}</h3>
      </div>
      <div className="lg:col-span-4">
        <p>{project.description}</p>
        {project.location && <p className="small mt-3 text-muted">{project.location}</p>}
        {project.images?.length > 0 && (
          <div className="mt-4 grid grid-cols-2 gap-2">
            {project.images.map((img) => (
              <img key={img.src} src={img.src} alt={img.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            ))}
          </div>
        )}
      </div>
      <div className="flex flex-col gap-1 lg:col-span-3 lg:items-end lg:text-right">
        <p className="small text-muted">{project.category}</p>
        <p className="small inline-flex items-center gap-2 text-muted">
          <VerticalMark id={v.id} size={13} />
          {v.name}
        </p>
        {project.link && (
          <p className="mt-3 text-base">
            <TextLink to={project.link.to}>{project.link.label}</TextLink>
          </p>
        )}
      </div>
    </article>
  )
}

export function StatusKey() {
  return (
    <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
      {Object.entries(statuses).map(([key, s]) => (
        <div key={key}>
          <dt><StatusLabel status={key} /></dt>
          <dd className="small mt-2 text-muted">{s.meaning}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Non-agricultural portfolio, as a table: it is reference information. */
export function Portfolio({ onDark = false }) {
  const rule = onDark ? 'border-line-dark' : 'border-line'
  const soft = onDark ? 'text-sage' : 'text-muted'
  return (
    <ul className={`border-b ${rule}`}>
      {adjacentProducts.map((p) => (
        <li key={p.id} className={`grid gap-x-6 gap-y-1 border-t py-5 ${rule} lg:grid-cols-12 lg:items-baseline`}>
          <div className="title lg:col-span-3">
            {hasPage(p) ? <Link to={productPath(p)} className="hover:underline hover:decoration-1 hover:underline-offset-4">{p.name}</Link> : p.name}
          </div>
          <p className={`text-base lg:col-span-3 ${soft}`}>{p.category}</p>
          <p className="text-base lg:col-span-4">{p.summary}</p>
          <p className="small mt-1 lg:col-span-2 lg:mt-0 lg:text-right">
            {p.listed ? (
              <a href={p.url} target="_blank" rel="noreferrer noopener" className="tlink" aria-label={`${p.name} website`}>Visit website</a>
            ) : (
              <span className={soft}>{p.status === 'development' ? 'In development' : 'Site not currently public'}</span>
            )}
          </p>
        </li>
      ))}
    </ul>
  )
}

export function Partnerships() {
  return (
    <section id="partner" aria-labelledby="partner-title" className="band bg-stone">
      <div className="shell grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="label text-muted">Work with KVI</p>
          <h2 id="partner-title" className="display display-l mt-5 max-w-[9em]">Let's build something that lasts.</h2>
          <p className="lede mt-8 max-w-[38ch] text-muted">
            Bring us a farm, a site, a workflow or an idea, and we will tell you plainly whether and how KVI can help.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button to="/contact">Start a Conversation</Button>
            <Button href={`mailto:${company.email}`} variant="line-dark">Email KVI</Button>
          </div>
          <p className="small mt-6 text-muted">
            <a href={`tel:${company.phoneE164}`} className="tlink font-normal">{company.phone}</a>
            <span className="mx-3" aria-hidden="true">/</span>
            <a href={whatsappUrl} target="_blank" rel="noreferrer noopener" className="tlink font-normal">WhatsApp</a>
          </p>
        </div>
        <ul className="lg:col-span-5 lg:col-start-8 lg:pt-2">
          {partnerAudiences.map((a, i) => (
            <li key={a.title} className="border-t border-graphite/20 last:border-b">
              <Link to={contactPath(a.enquiry)} className="group flex items-baseline gap-5 py-4 transition-colors duration-300 hover:text-copper">
                <span className="small index-no w-6 shrink-0 text-muted">{String(i + 1).padStart(2, '0')}</span>
                <span className="flex-1">
                  <span className="block text-lg font-medium">{a.title}</span>
                  <span className="small block text-muted">{a.note}</span>
                </span>
                <span aria-hidden="true" className="arrow">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
