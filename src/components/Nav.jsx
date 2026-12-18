import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link as RouterLink, useLocation } from 'react-router-dom'
import { Link, NavLink } from './Link.jsx'
import Logo from './Logo.jsx'
import { company, whatsappUrl } from '../data/company.js'
import { ui as uiEn } from '../data/content.js'
import { navCta as navCtaEn, primaryNav as primaryNavEn } from '../data/navigation.js'
import { navCta as navCtaHi, primaryNav as primaryNavHi, ui as uiHi } from '../i18n/hi/ui.js'
import { langSwitch } from '../i18n/hi/switch.js'
import { englishPath, hasHindi, hindiPath, useLocale, useT } from '../lib/locale.js'

const LINK =
  'inline-flex min-h-[44px] items-center text-[15px] font-medium text-ink underline-offset-[6px] decoration-1 hover:underline'

function NavItem({ item, onClick, className }) {
  // In-page anchors (/#model) are plain links: NavLink would mark them active
  // on every visit to the homepage.
  if (item.hash) {
    return <Link to={item.to} onClick={onClick} className={className}>{item.label}</Link>
  }
  return (
    <NavLink
      to={item.to}
      end={item.to === '/'}
      onClick={onClick}
      className={({ isActive }) => `${className} ${isActive ? 'underline' : ''}`}
    >
      {item.label}
    </NavLink>
  )
}

/**
 * The other language: the same page when it has a Hindi version, otherwise
 * the Hindi home page. A plain router link, so it is not localized again.
 */
function LangSwitch({ onClick, className = '' }) {
  const { pathname, search, hash } = useLocation()
  const locale = useLocale()
  const here = pathname + search + hash
  const toHindi = locale !== 'hi'
  const s = toHindi ? langSwitch.toHindi : langSwitch.toEnglish
  const to = toHindi ? (hasHindi(pathname) ? hindiPath(here) : '/hi') : englishPath(here)
  return (
    <RouterLink
      to={to}
      onClick={onClick}
      lang={toHindi ? 'hi' : 'en'}
      hrefLang={toHindi ? 'hi-IN' : 'en-IN'}
      aria-label={s.aria}
      data-lang-switch
      className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[15px] font-medium text-ink underline decoration-1 underline-offset-[6px] hover:text-forest ${className}`}
    >
      {s.label}
    </RouterLink>
  )
}

/**
 * Sticky header on paper with a hairline underneath. Below `lg` the links
 * move into a full-screen menu that stays mounted, so focus cannot reach it
 * while closed (`inert`).
 */
export default function Nav() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const ui = useT(uiEn, uiHi, 'ui')
  const primaryNav = useT(primaryNavEn, primaryNavHi, 'nav')
  const navCta = useT(navCtaEn, navCtaHi, 'navCta')

  // Route change closes the menu (state adjusted during render).
  const [seen, setSeen] = useState(pathname)
  if (seen !== pathname) {
    setSeen(pathname)
    setOpen(false)
  }

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line/60 bg-paper/[0.97]">
        <div className="shell flex h-[4.5rem] items-center justify-between gap-4">
          <Logo />

          <div className="hidden items-center gap-7 lg:flex">
            <nav aria-label="Primary" className="flex items-center gap-7">
              {primaryNav.map((item) => (
                <NavItem key={item.to} item={item} className={LINK} />
              ))}
              <Link to={navCta.to} className="btn btn-primary">{navCta.label}</Link>
            </nav>
            <LangSwitch />
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <LangSwitch />
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={ui.openMenu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="-mr-2 flex h-11 w-11 shrink-0 flex-col items-center justify-center gap-[7px] text-ink lg:hidden"
            >
              <span className="h-[1.5px] w-6 bg-current" />
              <span className="h-[1.5px] w-6 bg-current" />
            </button>
          </div>
        </div>
      </header>

      {createPortal(
        <div
          id="mobile-menu"
          aria-hidden={!open}
          inert={!open}
          className={`fixed inset-0 z-50 flex flex-col overflow-y-auto bg-paper text-ink transition-opacity duration-200 lg:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        >
          <div className="shell flex h-[4.5rem] shrink-0 items-center justify-between border-b border-line">
            <Logo onClick={close} />
            <button type="button" onClick={close} aria-label={ui.closeMenu} className="-mr-2 flex h-11 w-11 items-center justify-center">
              <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
                <path d="M3 3L17 17M17 3L3 17" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>
          <nav aria-label="Mobile" className="shell mt-4 flex flex-1 flex-col">
            <ul className="ruled">
              {[{ label: ui.home, to: '/' }, ...primaryNav].map((item) => (
                <li key={item.to}>
                  <NavItem
                    item={item}
                    onClick={close}
                    className="flex min-h-[56px] items-center font-display font-semibold text-[26px] leading-tight decoration-2 underline-offset-[6px]"
                  />
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link to={navCta.to} onClick={close} className="btn btn-primary">{navCta.label}</Link>
              <LangSwitch onClick={close} />
            </div>
            <div className="mt-auto flex flex-wrap gap-x-6 py-8 text-base text-muted">
              <a href={`tel:${company.phoneE164}`} className="inline-flex min-h-[44px] items-center">{company.phone}</a>
              <a href={whatsappUrl} target="_blank" rel="noreferrer noopener" className="inline-flex min-h-[44px] items-center">{ui.whatsapp}</a>
            </div>
          </nav>
        </div>,
        document.body,
      )}
    </>
  )
}
