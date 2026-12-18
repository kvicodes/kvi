import { Link } from './Link.jsx'
import Logo from './Logo.jsx'
import { VerticalMark } from './ui.jsx'
import { allProducts, company as companyEn, footer as footerEn, hasPage, productPath, ui as uiEn, whatsappUrl } from '../data/content.js'
import { footerNav as footerNavEn, footerVerticals } from '../data/navigation.js'
import { registration, registrationText as regEn } from '../data/registration.js'
import * as hi from '../i18n/hi/ui.js'
import { useLocale, useT } from '../lib/locale.js'

const HEAD = 'eyebrow !text-gold-light'
const LINK = 'inline-flex min-h-[44px] items-center text-[#C9D3C3] hover:text-bone hover:underline underline-offset-4'

export default function Footer() {
  const footer = useT(footerEn, hi.footer, 'footer')
  const footerNav = useT(footerNavEn, hi.footerNav, 'footerNav')
  const ui = useT(uiEn, hi.ui, 'ui')
  const reg = useT(regEn, hi.registrationText, 'registrationText')
  const company = useLocale() === 'hi' ? { ...companyEn, ...hi.company } : companyEn
  const listed = allProducts.filter((p) => p.listed)
  return (
    <footer className="bg-forest-night text-[#C9D3C3]">
      <div className="shell pb-10 pt-16 md:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-12">
          <div className="col-span-2 md:col-span-12 lg:col-span-4">
            <Logo stacked reverse />
            <p className="mt-6 max-w-[34ch]">{footer.summary}</p>
            <Link to="/contact" className="btn btn-gold mt-6">{footer.cta}</Link>
          </div>

          <nav aria-label={footer.columns.work} className="md:col-span-4 lg:col-span-3">
            <h2 className={HEAD}>{footer.columns.work}</h2>
            <ul className="mt-3">
              {footerVerticals.map((v) => (
                <li key={v.id}>
                  <Link to={v.to} className={`gap-2.5 ${LINK}`}>
                    <VerticalMark id={v.id} size={13} className="text-gold-light" />
                    {v.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className={`${HEAD} mt-8`}>{footer.columns.farms}</h2>
            <ul className="mt-3">
              {footer.farms.map((f) => (
                <li key={f.to}><Link to={f.to} className={LINK}>{f.label}</Link></li>
              ))}
            </ul>
            <h2 className={`${HEAD} mt-8`}>{footer.columns.company}</h2>
            <ul className="mt-3">
              {footerNav.map((l) => (
                <li key={l.to}><Link to={l.to} className={LINK}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-label={footer.columns.products} className="md:col-span-4 lg:col-span-2">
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
              <li><Link to="/products" className={`${LINK} font-medium !text-bone`}>{footer.allProducts}</Link></li>
            </ul>
          </nav>

          <div className="col-span-2 md:col-span-4 lg:col-span-3">
            <h2 className={HEAD}>{footer.columns.contact}</h2>
            <ul className="mt-3">
              <li><a href={`mailto:${company.email}`} className={`break-words ${LINK} [overflow-wrap:anywhere] xl:[overflow-wrap:normal]`}>{company.email}</a></li>
              <li><a href={`tel:${company.phoneE164}`} className={LINK}>{company.phone}</a></li>
              <li><a href={whatsappUrl} target="_blank" rel="noreferrer noopener" className={LINK}>{ui.whatsapp}</a></li>
              {company.social.map((s) => (
                <li key={s.href}><a href={s.href} target="_blank" rel="noreferrer noopener me" className={LINK}>{s.label}</a></li>
              ))}
            </ul>
          </div>
        </div>

        {registration.udyamRegistered && (
          <section aria-labelledby="footer-registration" className="mt-14 flex items-start gap-3.5 border-t border-bone/15 pt-6">
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0 text-gold-light">
              <path d="M12 3 4.5 6v5.5c0 4.4 3.1 8.3 7.5 9.5 4.4-1.2 7.5-5.1 7.5-9.5V6L12 3Z" />
              <path d="m8.8 12.2 2.3 2.3 4.3-4.5" />
            </svg>
            <div className="text-sm leading-relaxed text-[#B4C1AE]">
              <h2 id="footer-registration" className="font-medium text-bone">
                {registration.enterpriseName} <span className="font-normal text-[#B4C1AE]">· {reg.footerStatus}</span>
              </h2>
              <p className="mt-1 max-w-[62ch]">{reg.footerAuthority}</p>
              <p>{reg.footerLine}</p>
            </div>
          </section>
        )}

        <div className="mt-6 flex flex-col gap-4 border-t border-bone/15 pt-6 text-sm text-[#B4C1AE] lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-1">
            <p>© {new Date().getFullYear()} {company.legalName} · {company.origin}, {company.region}</p>
            <p>{footer.photoNote}</p>
          </div>
          <p className="flex shrink-0 gap-6">
            {footer.legal.map((l) => (
              <Link key={l.to} to={l.to} className="inline-flex min-h-[44px] items-center hover:text-bone hover:underline underline-offset-4">{l.label}</Link>
            ))}
          </p>
        </div>
      </div>
    </footer>
  )
}
