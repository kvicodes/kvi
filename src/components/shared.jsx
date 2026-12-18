import { Link } from './Link.jsx'
import * as hiP from '../i18n/hi/products.js'
import { ui as uiHi } from '../i18n/hi/ui.js'
import { useLocale, useT } from '../lib/locale.js'
import { Button, Eyebrow, StatusLabel, TextLink, VerticalMark } from './ui.jsx'
import VerticalLogo from './VerticalLogo.jsx'
import {
  adjacentProducts,
  company,
  contactPath,
  hasPage,
  partnerAudiences,
  partnerships,
  productPath,
  statuses,
  ui as uiEn,
  verticalById,
  whatsappUrl,
} from '../data/content.js'

/**
 * First screen of every internal page: eyebrow, H1 and lead on paper. With
 * `art`, a picture sits beside the text on desktop and below it on phones.
 */
export function PageHero({ title, lede, art, eyebrow, children }) {
  return (
    <section className="border-b border-line">
      <div className={`shell grid gap-10 pb-16 pt-14 md:pb-20 md:pt-20 ${art ? 'lg:grid-cols-12 lg:items-end' : ''}`}>
        <div className={art ? 'lg:col-span-6' : 'max-w-[52rem]'}>
          {eyebrow && <div className="mb-6">{eyebrow}</div>}
          <h1 className="h1 text-balance">{title}</h1>
          {lede && <p className="lead mt-6 max-w-[44ch]">{lede}</p>}
          {children}
        </div>
        {art && <div className="lg:col-span-6">{art}</div>}
      </div>
    </section>
  )
}

export function VerticalEyebrow({ id }) {
  const v = verticalById(id)
  return (
    <Eyebrow className="flex items-center gap-4">
      <VerticalLogo id={id} height={56} />
      <span>{v.name}</span>
    </Eyebrow>
  )
}

/** Reusable project entry. Fields with no verified value simply do not render. */
export function ProjectEntry({ project }) {
  const v = verticalById(project.vertical)
  return (
    <article className="grid gap-x-8 gap-y-3 py-8 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <StatusLabel status={project.status} />
        <h3 className="h3 mt-4">{project.title}</h3>
      </div>
      <div className="lg:col-span-4">
        <p>{project.description}</p>
        {project.location && <p className="small mt-3 text-muted">{project.location}</p>}
        {project.images?.length > 0 && (
          <div className="mt-4 grid grid-cols-2 gap-2">
            {project.images.map((img) => (
              <img key={img.src} src={img.src} alt={img.alt} loading="lazy" className="aspect-[4/3] w-full rounded-img object-cover" />
            ))}
          </div>
        )}
      </div>
      <div className="flex flex-col gap-1 lg:col-span-3 lg:items-end lg:text-right">
        <p className="small text-muted">{project.category}</p>
        <p className="small inline-flex items-center gap-2 font-medium text-gold">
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

/** The places one product is used, as ruled columns on a dark band. */
export function Surfaces({ items }) {
  return (
    <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((x) => (
        <li key={x.title} className="border-t border-bone/50 pt-4">
          <h3 className="h3 !text-bone">{x.title}</h3>
          <p className="mt-3 text-bone/85">{x.body}</p>
        </li>
      ))}
    </ul>
  )
}

/** Products beyond the farm, as a ruled table: it is reference information. */
const portfolioEn = {
  website: (p) => `${p.name} website`,
  development: 'In development',
  notPublic: 'Site not currently public',
}

export function Portfolio() {
  const locale = useLocale()
  const c = useT(portfolioEn, hiP.portfolio, 'portfolio')
  const ui = useT(uiEn, uiHi, 'ui')
  const list = locale === 'hi' ? adjacentProducts.map((p) => ({ ...p, ...hiP.products[p.id] })) : adjacentProducts
  return (
    <ul className="ruled">
      {list.map((p) => (
        <li key={p.id} className="grid gap-x-6 gap-y-1 py-5 lg:grid-cols-12 lg:items-baseline">
          <div className="h3 lg:col-span-3">
            {hasPage(p) ? <Link to={productPath(p)} className="underline-offset-4 hover:underline">{p.name}</Link> : p.name}
          </div>
          <p className="text-base text-muted lg:col-span-3">{p.category}</p>
          <p className="text-base lg:col-span-4">{p.summary}</p>
          <p className="small mt-1 lg:col-span-2 lg:mt-0 lg:text-right">
            {p.listed ? (
              <a href={p.url} target="_blank" rel="noreferrer noopener" className="tlink inline-flex min-h-[44px] items-center" aria-label={c.website(p)}>{ui.visitWebsite}</a>
            ) : (
              <span className="text-muted">{p.status === 'development' ? c.development : c.notPublic}</span>
            )}
          </p>
        </li>
      ))}
    </ul>
  )
}

export function Partnerships() {
  return (
    <section id="partner" aria-labelledby="partner-title" className="band border-t border-line bg-paper-2">
      <div className="shell grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Eyebrow>{partnerships.eyebrow}</Eyebrow>
          <h2 id="partner-title" className="h2 mt-5 max-w-[12em]">{partnerships.title}</h2>
          <p className="lead mt-6 max-w-[38ch]">{partnerships.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/contact">{partnerships.primary}</Button>
            <Button href={`mailto:${company.email}`} variant="secondary">{partnerships.secondary}</Button>
          </div>
          <p className="small mt-6 flex flex-wrap items-center gap-x-4 text-muted">
            <a href={`tel:${company.phoneE164}`} className="tlink inline-flex min-h-[44px] items-center font-normal">{company.phone}</a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer noopener" className="tlink inline-flex min-h-[44px] items-center font-normal">{uiEn.whatsapp}</a>
          </p>
        </div>
        <ul className="ruled lg:col-span-5 lg:col-start-8 lg:mt-2">
          {partnerAudiences.map((a, i) => (
            <li key={a.title}>
              <Link to={contactPath(a.enquiry)} className="flex items-baseline gap-5 py-4 hover:text-forest">
                <span className="small index-no w-6 shrink-0 font-medium text-gold">{String(i + 1).padStart(2, '0')}</span>
                <span className="flex-1">
                  <span className="block text-lg font-medium text-ink">{a.title}</span>
                  <span className="small block text-muted">{a.note}</span>
                </span>
                <span aria-hidden="true" className="arrow text-ink">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
