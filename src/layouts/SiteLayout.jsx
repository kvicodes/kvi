import { Suspense, useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Nav from '../components/Nav.jsx'
import Footer from '../components/Footer.jsx'
import { ui as uiEn } from '../data/content.js'
import { ui as uiHi } from '../i18n/hi/ui.js'
import { hindiReady, loadHindi } from '../i18n/hi/load.js'
import { useLocale, useT } from '../lib/locale.js'

// Devanagari letters for Hindi pages, self-hosted, fetched only once a Hindi page opens.
const loadDevanagari = () =>
  Promise.all([
    import('@fontsource/noto-sans-devanagari/devanagari-400.css'),
    import('@fontsource/noto-sans-devanagari/devanagari-500.css'),
    import('@fontsource/noto-sans-devanagari/devanagari-600.css'),
  ])

/** App shell: skip link, header, routed content, footer, scroll handling. */
export default function SiteLayout() {
  const { pathname, hash } = useLocation()
  const ui = useT(uiEn, uiHi, 'ui')
  const locale = useLocale()
  // Hindi text and letters come in their own chunks, only for Hindi pages.
  const [, setLoaded] = useState(0)
  useEffect(() => {
    if (locale !== 'hi') return
    loadDevanagari()
    loadHindi().then(() => setLoaded((n) => n + 1))
  }, [locale])

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
        el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  if (locale === 'hi' && !hindiReady()) return <div className="min-h-screen bg-paper" />

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-night"
      >
        {ui.skipLink}
      </a>
      <Nav />
      <main id="main" tabIndex={-1} key={pathname} className="page-enter flex-1">
        <Suspense fallback={<div className="min-h-[100svh]" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
