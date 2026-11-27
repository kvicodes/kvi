import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import { VerticalMark } from './ui.jsx'
import { company, photoNote, whatsappUrl } from '../data/company.js'
import { footerNav } from '../data/navigation.js'
import { allProducts, hasPage, productPath } from '../data/products.js'
import { verticals } from '../data/verticals.js'

const COL_HEAD = 'label text-sage'
const LINK = 'transition-colors duration-200 hover:text-signal'

export default function Footer() {
  const listed = allProducts.filter((p) => p.listed)
  return (
    <footer className="on-dark on-ink bg-ink text-paper">
      <div className="shell pb-10 pt-20 lg:pt-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <p className="display text-[clamp(3.4rem,9vw,8.5rem)] leading-[0.88] lg:col-span-8">
            Land.<br />Code.<br />Structure.
          </p>
          <div className="lg:col-span-4">
            <p className="max-w-[34ch] text-paper/80">{company.summary}</p>
            <Link to="/contact" className="group mt-6 inline-flex items-center gap-2 text-lg font-medium text-signal">
              Start a conversation <span aria-hidden="true" className="arrow">→</span>
            </Link>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-12 border-t border-line-dark pt-12 md:grid-cols-12 lg:mt-24">
          <div className="col-span-2 md:col-span-4">
            <Logo tone="light" />
            <p className="mt-5 text-base text-sage">{company.legalName}</p>
            <p className="text-base text-sage">{company.origin}, {company.region}</p>
          </div>

          <nav aria-label="Company" className="md:col-span-2">
            <h2 className={COL_HEAD}>Company</h2>
            <ul className="mt-5 space-y-2.5">
              {footerNav.map((l) => (
                <li key={l.to}><Link to={l.to} className={LINK}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Verticals" className="md:col-span-2">
            <h2 className={COL_HEAD}>Verticals</h2>
            <ul className="mt-5 space-y-2.5">
              {verticals.map((v) => (
                <li key={v.id}>
                  <Link to={v.to} className={`inline-flex items-center gap-2.5 ${LINK}`}>
                    <VerticalMark id={v.id} size={13} />
                    {v.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Products" className="md:col-span-2">
            <h2 className={COL_HEAD}>Products</h2>
            <ul className="mt-5 space-y-2.5">
              {listed.map((p) => (
                <li key={p.id}>
                  {hasPage(p) ? (
                    <Link to={productPath(p)} className={LINK}>{p.name}</Link>
                  ) : (
                    <a href={p.url} target="_blank" rel="noreferrer noopener" className={LINK}>{p.name} <span aria-hidden="true">↗</span></a>
                  )}
                </li>
              ))}
              <li><Link to="/products" className={`${LINK} text-sage`}>All products</Link></li>
            </ul>
          </nav>

          <div className="col-span-2 md:col-span-2">
            <h2 className={COL_HEAD}>Contact</h2>
            <ul className="mt-5 space-y-2.5">
              <li><a href={`mailto:${company.email}`} className={`break-all ${LINK}`}>{company.email}</a></li>
              <li><a href={`tel:${company.phoneE164}`} className={LINK}>{company.phone}</a></li>
              <li><a href={whatsappUrl} target="_blank" rel="noreferrer noopener" className={LINK}>WhatsApp</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line-dark pt-6 text-sm text-sage lg:flex-row lg:items-center lg:justify-between">
          <p>© {new Date().getFullYear()} {company.legalName} {photoNote}</p>
          <p className="flex shrink-0 gap-6">
            <Link to="/privacy" className={LINK}>Privacy</Link>
            <Link to="/terms" className={LINK}>Terms</Link>
            <Link to="/credits" className={LINK}>Photo credits</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
