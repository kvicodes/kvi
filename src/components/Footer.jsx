import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import { VerticalMark } from './ui.jsx'
import { allProducts, company, footer, hasPage, productPath, ui, whatsappUrl } from '../data/content.js'
import { footerNav, footerVerticals } from '../data/navigation.js'

const HEAD = 'eyebrow'
const LINK = 'inline-flex min-h-[44px] items-center text-ink-soft hover:text-ink hover:underline underline-offset-4'

export default function Footer() {
  const listed = allProducts.filter((p) => p.listed)
  return (
    <footer className="border-t border-line bg-paper-2">
      <div className="shell pb-10 pt-16 md:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-12">
          <div className="col-span-2 md:col-span-12 lg:col-span-3">
            <Logo stacked />
            <p className="mt-5 max-w-[34ch]">{footer.summary}</p>
            <Link to="/contact" className="btn btn-primary mt-6">{footer.cta}</Link>
          </div>

          <nav aria-label="Company" className="md:col-span-3 lg:col-span-2">
            <h2 className={HEAD}>{footer.columns.company}</h2>
            <ul className="mt-3">
              {footerNav.map((l) => (
                <li key={l.to}><Link to={l.to} className={LINK}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Our work" className="md:col-span-3 lg:col-span-2">
            <h2 className={HEAD}>{footer.columns.work}</h2>
            <ul className="mt-3">
              {footerVerticals.map((v) => (
                <li key={v.id}>
                  <Link to={v.to} className={`gap-2.5 ${LINK}`}>
                    <VerticalMark id={v.id} size={13} className="text-forest" />
                    {v.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Products" className="md:col-span-3 lg:col-span-2">
            <h2 className={HEAD}>{footer.columns.products}</h2>
            <ul className="mt-3">
              {listed.map((p) => (
                <li key={p.id}>
                  {hasPage(p) ? (
                    <Link to={productPath(p)} className={LINK}>{p.name}</Link>
                  ) : (
                    <a href={p.url} target="_blank" rel="noreferrer noopener" className={LINK}>{p.name} <span aria-hidden="true" className="ml-1">↗</span></a>
                  )}
                </li>
              ))}
              <li><Link to="/products" className={`${LINK} font-medium`}>{footer.allProducts}</Link></li>
            </ul>
          </nav>

          <div className="col-span-2 md:col-span-3 lg:col-span-3">
            <h2 className={HEAD}>{footer.columns.contact}</h2>
            <ul className="mt-3">
              <li><a href={`mailto:${company.email}`} className={`break-words ${LINK} [overflow-wrap:anywhere] xl:[overflow-wrap:normal]`}>{company.email}</a></li>
              <li><a href={`tel:${company.phoneE164}`} className={LINK}>{company.phone}</a></li>
              <li><a href={whatsappUrl} target="_blank" rel="noreferrer noopener" className={LINK}>{ui.whatsapp}</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line-strong pt-6 text-sm text-muted lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-1">
            <p>© {new Date().getFullYear()} {company.legalName} · {company.origin}, {company.region}</p>
            <p>{footer.photoNote}</p>
          </div>
          <p className="flex shrink-0 gap-6">
            {footer.legal.map((l) => (
              <Link key={l.to} to={l.to} className="inline-flex min-h-[44px] items-center hover:text-ink hover:underline underline-offset-4">{l.label}</Link>
            ))}
          </p>
        </div>
      </div>
    </footer>
  )
}
