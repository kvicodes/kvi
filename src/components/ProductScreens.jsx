import Img from './Img.jsx'
import { SCREENS } from '../lib/screens.js'

function Shot({ shot, sizes, eager }) {
  const s = SCREENS[shot.key]
  return (
    <figure className="flex h-full flex-col">
      <div className="overflow-hidden rounded-xl border border-line bg-[#0D0D0D]">
        <Img
          src={s.src}
          srcSet={s.srcSet}
          sizes={sizes}
          width={s.w}
          height={s.h}
          alt={shot.alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="block h-auto w-full"
        />
      </div>
      <figcaption className="small mt-3 text-muted">{shot.caption}</figcaption>
    </figure>
  )
}

/**
 * The first screen is full width. Screens after it are too when marked
 * `layout: 'full'`; otherwise a wide one sits beside a tall one.
 */
function span(screen, i) {
  if (screen.layout === 'full') return 'md:col-span-12'
  if (screen.layout === 'half') return 'md:col-span-6'
  if (screen.layout === 'wide') return 'md:col-span-7'
  if (screen.layout === 'narrow') return 'md:col-span-5'
  return i === 0 ? 'md:col-span-7' : 'md:col-span-5'
}

export default function ProductScreens({ screens, title, note }) {
  const [first, ...rest] = screens
  return (
    <section aria-labelledby="screens-title" className="band bg-paper-2">
      <div className="shell">
        <h2 id="screens-title" className="h2">{title}</h2>
        <div className="mt-10">
          <Shot shot={first} sizes="(min-width: 1280px) 1200px, 100vw" />
        </div>
        {rest.length > 0 && (
          <div className="mt-8 grid items-start gap-8 md:grid-cols-12">
            {rest.map((r, i) => (
              <div key={r.key} className={span(r, i)}>
                <Shot shot={r} sizes={span(r, i) === 'md:col-span-12' ? '(min-width: 1280px) 1200px, 100vw' : '(min-width: 768px) 55vw, 100vw'} />
              </div>
            ))}
          </div>
        )}
        {note && <p className="small mt-8 text-muted">{note}</p>}
      </div>
    </section>
  )
}
