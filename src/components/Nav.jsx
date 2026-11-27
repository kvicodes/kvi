import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo.jsx'
import { VerticalMark } from './ui.jsx'
import { company, whatsappUrl } from '../data/company.js'
import { hasDarkTop, primaryNav } from '../data/navigation.js'

const NAV_LINK =
  'relative py-2 text-[15px] font-medium after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-300'

const ACCENT = { greens: 'text-olive', tech: 'text-graphite', infra: 'text-copper' }

/**
 * "Verticals" disclosure menu (desktop). A button toggles a list of real
 * links; hover also opens it, Escape closes it and returns focus to the button,
 * and focus leaving the group closes it. Items are not rendered while closed,
 * so keyboard users never tab into hidden links.
 */
function VerticalsMenu({ item, pathname }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const button = useRef(null)
  const active = item.children.some((c) => pathname === c.to)
  const [seen, setSeen] = useState(pathname)
  if (seen !== pathname) {
    setSeen(pathname)
    setOpen(false)
  }
  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => !ref.current.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false)
          button.current.focus()
        }
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="verticals-menu"
        onClick={() => setOpen((o) => !o)}
        className={`${NAV_LINK} inline-flex items-center gap-1.5 ${active ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'}`}
      >
        {item.label}
        <svg viewBox="0 0 10 6" width="10" height="6" aria-hidden="true" className={`transition-transform ${open ? 'rotate-180' : ''}`}>
          <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </button>
      {open && (
        <div className="absolute left-1/2 top-full z-50 w-[min(46rem,calc(100vw-4rem))] -translate-x-1/2 pt-3">
          <ul id="verticals-menu" className="pane-in grid grid-cols-3 border border-line bg-paper text-graphite shadow-lift">
            {item.children.map((c) => (
              <li key={c.to} className="border-r border-line last:border-r-0">
                <Link to={c.to} className="group block h-full p-6 transition-colors duration-300 hover:bg-stone focus-visible:bg-stone">
                  <span className={`label flex items-center gap-2 ${ACCENT[c.id]}`}>
                    <VerticalMark id={c.id} size={14} />
                    {c.material}
                  </span>
                  <span className="mt-4 block font-serif text-[1.75rem] leading-none">{c.label}</span>
                  <span className="mt-3 block text-sm text-muted">{c.tagline}</span>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium">
                    Explore <span aria-hidden="true" className="arrow">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

/**
 * Header. Transparent over each page's first screen, then a solid paper bar
 * once scrolled. Below `lg` it becomes a full-screen menu that stays mounted,
 * so the close is animated and focus cannot reach it while closed (`inert`).
 */
export default function Nav() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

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

  const light = !scrolled && hasDarkTop(pathname)
  const text = light ? 'text-paper' : 'text-graphite'

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${scrolled ? 'bg-paper/95 shadow-rule' : 'bg-transparent'}`}
      >
        <div className="shell flex h-[4.5rem] items-center justify-between">
          <Logo tone={light ? 'light' : 'dark'} />

          <nav aria-label="Primary" className={`hidden items-center gap-7 xl:gap-9 lg:flex ${text}`}>
            {primaryNav.map((item) =>
              item.children ? (
                <VerticalsMenu key={item.label} item={item} pathname={pathname} />
              ) : (
                <NavLink key={item.to} to={item.to} className={({ isActive }) => `${NAV_LINK} ${isActive ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'}`}>
                  {item.label}
                </NavLink>
              ),
            )}
            <Link to="/contact" className={`btn min-h-[2.5rem] px-5 text-[15px] ${light ? 'btn-solid-light' : 'btn-solid-dark'}`}>
              Contact <span aria-hidden="true" className="arrow ml-2">→</span>
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className={`-mr-2 flex h-11 w-11 flex-col items-center justify-center gap-[7px] lg:hidden ${text}`}
          >
            <span className="h-px w-6 bg-current" />
            <span className="h-px w-6 bg-current" />
          </button>
        </div>
      </header>

      {createPortal(
        <div
          id="mobile-menu"
          aria-hidden={!open}
          inert={!open}
          className={`on-dark fixed inset-0 z-50 flex flex-col overflow-y-auto bg-field text-paper transition-opacity duration-300 lg:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        >
          <div className="shell flex h-[4.5rem] shrink-0 items-center justify-between">
            <Logo tone="light" onClick={() => setOpen(false)} />
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="-mr-2 flex h-11 w-11 items-center justify-center">
              <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
                <path d="M3 3L17 17M17 3L3 17" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </button>
          </div>
          <nav aria-label="Mobile" className="shell mt-6 flex flex-1 flex-col">
            <ul>
              {[{ label: 'Home', to: '/' }, ...primaryNav, { label: 'Contact', to: '/contact' }].map((item) => (
                <li key={item.label} className="border-t border-line-dark">
                  {item.children ? (
                    <>
                      <p className="py-3 font-serif text-[2.4rem] leading-tight">{item.label}</p>
                      <ul className="pb-3 pl-4">
                        {item.children.map((c) => (
                          <li key={c.to}>
                            <NavLink to={c.to} onClick={() => setOpen(false)} className="flex min-h-11 items-baseline justify-between py-2 text-xl">
                              {c.label}
                              <span className="label font-sans text-sage">{c.material}</span>
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <NavLink to={item.to} onClick={() => setOpen(false)} end={item.to === '/'} className="flex items-baseline justify-between py-3 font-serif text-[2.4rem] leading-tight">
                      {item.label}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 py-8 text-base text-sage">
              <a href={`tel:${company.phoneE164}`}>{company.phone}</a>
              <a href={whatsappUrl} target="_blank" rel="noreferrer noopener">WhatsApp</a>
            </div>
          </nav>
        </div>,
        document.body,
      )}
    </>
  )
}
