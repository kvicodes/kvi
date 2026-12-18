import { Link } from './Link.jsx'
import Photo from './Photo.jsx'
import { Reveal } from './ui.jsx'
import { ui as uiEn } from '../data/content.js'
import { ui as uiHi } from '../i18n/hi/ui.js'
import { useT } from '../lib/locale.js'

/**
 * An edge-to-edge illustrative photograph with its line set underneath, never
 * over it. `scene` is an entry from `scenes` in content.js.
 */
export function PhotoBand({ scene, eager = false }) {
  const ui = useT(uiEn, uiHi, 'ui')
  return (
    <figure className="border-b border-line">
      <Reveal className="settle overflow-hidden">
        <Photo slot={scene.slot} eager={eager} sizes="100vw" className="aspect-[4/3] w-full sm:aspect-[16/9] lg:aspect-[21/9] lg:max-h-[640px]" />
      </Reveal>
      <figcaption className="shell grid gap-3 py-6 md:grid-cols-12 md:items-baseline md:py-8">
        <p className="h2 md:col-span-7">{scene.line}</p>
        <p className="small text-muted md:col-span-4 md:col-start-9 md:text-right">
          {scene.note} {ui.illustrativePhoto}{' '}
          <Link to="/credits" className="tlink font-normal">{ui.photoCredit}</Link>
        </p>
      </figcaption>
    </figure>
  )
}

/** An illustrative photograph in a column, with its caption. */
export function PhotoFigure({ slot, note, ratio = 'aspect-[4/3]', eager = false, sizes = '(min-width:1024px) 50vw, 100vw', className = '' }) {
  const ui = useT(uiEn, uiHi, 'ui')
  return (
    <figure className={`min-w-0 ${className}`}>
      <Photo slot={slot} eager={eager} sizes={sizes} className={`rounded-img ${ratio}`} />
      <figcaption className="small mt-2.5 text-muted">{note ? `${note} ` : ''}{ui.illustrativePhoto}</figcaption>
    </figure>
  )
}
