import { Link } from 'react-router-dom'
import stackedLogo from '../assets/brand/kv-stacked.webp'
import stackedWhite from '../assets/brand/kv-stacked-white.webp'
import { company } from '../data/company.js'

/**
 * The KV Innovations logo. The header lockup is the mark beside the wordmark,
 * without the descriptor line, which is unreadable at header size. `stacked`
 * is the full logo with the descriptor, for places with room; `reverse` is
 * its white version, for dark green backgrounds.
 * The header art is cut from the supplied white logo.
 * The artwork is raster and supplied by KVI: do not recolour or redraw it.
 * The header files are the same art resized for twice the header size. They
 * live in public/brand/ under fixed names so index.html can preload them.
 */
const mark = '/brand/kv-mark-white-100.webp'
const wordmark = '/brand/kv-wordmark-white-330.webp'

export default function Logo({ onClick, stacked = false, reverse = false, className = '' }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label={`${company.brandName}, ${company.name}, home`}
      className={`inline-flex min-h-[44px] items-center gap-2.5 ${className}`}
    >
      {stacked ? (
        <img src={reverse ? stackedWhite : stackedLogo} width={640} height={reverse ? 318 : 336} alt="" loading="lazy" className="h-auto w-full max-w-[260px]" />
      ) : (
        <>
          <img src={mark} width={100} height={80} alt="" fetchPriority="high" className="h-9 w-auto shrink-0 sm:h-10" />
          <img src={wordmark} width={330} height={32} alt="" fetchPriority="high" className="h-[14px] w-auto sm:h-4" />
        </>
      )}
    </Link>
  )
}
