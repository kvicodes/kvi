import { Link } from './Link.jsx'
import useReveal from '../lib/useReveal.js'
import { statuses as statusesEn } from '../data/projects.js'
import { statuses as statusesHi } from '../i18n/hi/ui.js'
import { useLocale } from '../lib/locale.js'

/**
 * Pill button, as a router link (`to`), an anchor (`href`) or a <button>.
 * Variants: primary (forest), secondary (ink outline), and for ink or forest
 * backgrounds, light and secondary-light.
 */
export function Button({ to, href, variant = 'primary', external, className = '', children, ...rest }) {
  const cls = `btn btn-${variant} ${className}`
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>
  if (href) {
    const ext = external ? { target: '_blank', rel: 'noreferrer noopener' } : {}
    return <a href={href} className={cls} {...ext} {...rest}>{children}</a>
  }
  return <button className={cls} {...rest}>{children}</button>
}

export function TextLink({ to, href, external, className = '', children, arrow = false }) {
  const cls = `tlink ${className}`
  const body = arrow ? <>{children}<span aria-hidden="true" className="arrow ml-1.5">→</span></> : children
  if (to) return <Link to={to} className={cls}>{body}</Link>
  const ext = external ? { target: '_blank', rel: 'noreferrer noopener' } : {}
  return <a href={href} className={cls} {...ext}>{body}</a>
}

export function Eyebrow({ as: Tag = 'p', className = '', children, ...rest }) {
  return <Tag className={`eyebrow ${className}`} {...rest}>{children}</Tag>
}

export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useReveal()
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ '--reveal-delay': `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  )
}

/**
 * The verticals' small signs: Greens is filled ground, Infra is drawn line,
 * Tech is points in a grid.
 */
export function VerticalMark({ id, size = 22, className = '' }) {
  return (
    <svg viewBox="0 0 22 22" width={size} height={size} aria-hidden="true" className={className}>
      {id === 'greens' && (
        <g fill="currentColor">
          <rect x="1" y="1" width="9" height="13" />
          <rect x="12" y="1" width="9" height="7" />
          <rect x="1" y="16" width="9" height="5" />
          <rect x="12" y="10" width="9" height="11" />
        </g>
      )}
      {id === 'tech' && (
        <g fill="currentColor">
          {[3, 11, 19].map((x) => [3, 11, 19].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r={x === 11 && y === 11 ? 2.6 : 1.5} />))}
        </g>
      )}
      {id === 'infra' && (
        <g fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="1.75" y="1.75" width="18.5" height="18.5" />
          <path d="M1.75 13H20.25M8 1.75V20.25" />
        </g>
      )}
    </svg>
  )
}

const STATUS_STYLE = {
  operational: 'bg-field text-bone',
  development: 'bg-harvest-tint text-gold-light',
  planned: 'border border-ink/50 text-ink',
  research: 'border border-dashed border-ink/50 text-ink',
}

export function StatusLabel({ status, className = '' }) {
  const statuses = useLocale() === 'hi' ? statusesHi : statusesEn
  return (
    <span className={`inline-block rounded-full px-3 py-1 text-sm font-medium ${STATUS_STYLE[status]} ${className}`}>
      {statuses[status].label}
    </span>
  )
}
