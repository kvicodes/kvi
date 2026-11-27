import { allProducts } from '../data/products.js'

// Drawn visuals for the evolution layer. They are diagrams, not pictures of
// anything real: the Tech grid names only products that exist, and the
// connection diagram restates what the page says in words.

const live = allProducts.filter((p) => p.listed && p.status === 'live')

// Seven node positions on a 6 x 6 lattice, chosen so the links cross the field
// without overlapping labels. Index = order in products.js.
const NODE_AT = [
  [1, 1],
  [4, 0],
  [5, 3],
  [3, 5],
  [0, 4],
  [1, 3],
  [4, 2],
]

/**
 * KVI Tech as a system: a dot lattice with one lit node per live product, each
 * linked back to a common core. `labels` prints product names beside nodes.
 */
export function TechGrid({ labels = true, fill = false, className = '', title }) {
  const step = 96
  const pad = 52
  const at = (i, j) => [pad + i * step, pad + j * step]
  const core = at(2.5, 2.5)
  const nodes = live.slice(0, NODE_AT.length).map((p, k) => ({ p, xy: at(...NODE_AT[k]) }))
  const size = pad * 2 + step * 5

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : 'true'}
      preserveAspectRatio={fill ? 'xMidYMid slice' : 'xMidYMid meet'}
    >
      <g fill="rgb(var(--paper) / 0.22)">
        {Array.from({ length: 6 }, (_, i) =>
          Array.from({ length: 6 }, (_, j) => {
            const [x, y] = at(i, j)
            return <circle key={`${i}-${j}`} cx={x} cy={y} r="1.6" />
          }),
        )}
      </g>
      <g fill="none" stroke="rgb(var(--signal) / 0.55)" strokeWidth="1">
        {nodes.map(({ p, xy }, k) => (
          <path
            key={p.id}
            pathLength="1"
            className="grid-link"
            style={{ '--d': `${0.5 + k * 0.18}s` }}
            d={`M${core[0]} ${core[1]} L${core[0]} ${xy[1]} L${xy[0]} ${xy[1]}`}
          />
        ))}
      </g>
      <rect x={core[0] - 14} y={core[1] - 14} width="28" height="28" fill="rgb(var(--signal))" />
      {labels && <text x={core[0] + 22} y={core[1] - 20} fill="rgb(var(--signal))" fontSize="13" letterSpacing="2" fontFamily="var(--font-text)">KVI TECH</text>}
      {nodes.map(({ p, xy }, k) => (
        <g key={p.id}>
          <circle cx={xy[0]} cy={xy[1]} r="13" fill="rgb(var(--signal) / 0.14)" className="grid-node" style={{ '--d': `${k * 0.6}s` }} />
          <circle cx={xy[0]} cy={xy[1]} r="5" fill="rgb(var(--signal))" />
          {labels && (
            <text x={xy[0] + (xy[0] > size - 140 ? -18 : 18)} y={xy[1] - 14} textAnchor={xy[0] > size - 140 ? 'end' : 'start'} fill="rgb(var(--paper) / 0.86)" fontSize="17" fontFamily="var(--font-text)">
              {p.name}
            </text>
          )}
        </g>
      ))}
    </svg>
  )
}

/**
 * KVI Infra as a drawing: a site section with ground line, a structure, a
 * channel and dimension marks, drawn in the copper of the vertical.
 */
export function InfraSection({ className = '', title }) {
  return (
    <svg viewBox="0 0 640 400" className={className} role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : 'true'}>
      <g fill="none" stroke="rgb(var(--graphite) / 0.75)" strokeWidth="1.2">
        <path pathLength="1" className="grid-link" style={{ '--d': '0.2s' }} d="M0 300 H180 L210 330 H300 L330 300 H640" />
        <path pathLength="1" className="grid-link" style={{ '--d': '0.6s' }} d="M380 300 V170 L470 120 L560 170 V300" />
        <path pathLength="1" className="grid-link" style={{ '--d': '0.9s' }} d="M410 300 V230 H450 V300 M490 210 H530 V250 H490 Z" />
        <path pathLength="1" className="grid-link" style={{ '--d': '1.1s' }} d="M40 300 V250 H140 V300 M40 250 L90 222 L140 250" />
      </g>
      <g stroke="rgb(var(--copper))" strokeWidth="1" fill="none">
        <path d="M380 350 H560 M380 343 V357 M560 343 V357" />
        <path d="M600 120 V300 M593 120 H607 M593 300 H607" />
        <path d="M210 352 H300 M210 345 V359 M300 345 V359" />
      </g>
      <g fill="rgb(var(--copper))" fontSize="12" fontFamily="var(--font-text)" letterSpacing="1.6">
        <text x="470" y="374" textAnchor="middle">STRUCTURE</text>
        <text x="255" y="376" textAnchor="middle">CHANNEL</text>
        <text x="90" y="324" textAnchor="middle">STORE</text>
        <text x="618" y="214" transform="rotate(90 618 214)" textAnchor="middle">HEIGHT</text>
      </g>
      <g fill="rgb(var(--graphite) / 0.16)">
        {Array.from({ length: 32 }, (_, i) => (
          <path key={i} d={`M${i * 20} 304 l-8 12`} stroke="rgb(var(--graphite) / 0.25)" />
        ))}
      </g>
    </svg>
  )
}

/**
 * Three disciplines around one core. Each spoke carries the sentence the
 * intro uses for that vertical's role.
 */
export function ConnectionDiagram({ className = '' }) {
  const pts = {
    greens: [300, 70, 'LAND', 'Greens', 'rgb(var(--olive))'],
    tech: [520, 430, 'CODE', 'Tech', 'rgb(var(--graphite))'],
    infra: [80, 430, 'STRUCTURE', 'Infra', 'rgb(var(--copper))'],
  }
  const c = [300, 310]
  return (
    <svg viewBox="0 0 600 520" className={className} role="img" aria-label="Diagram: KVI at the centre, connected to Greens (land), Tech (code) and Infra (structure), each also linked to the other two">
      <g fill="none" stroke="rgb(var(--graphite) / 0.22)" strokeWidth="1">
        <path d="M300 70 L520 430 L80 430 Z" strokeDasharray="4 6" />
      </g>
      {Object.entries(pts).map(([id, [x, y, word, name, color]], k) => (
        <g key={id}>
          <path pathLength="1" className="grid-link" style={{ '--d': `${0.3 + k * 0.25}s` }} d={`M${c[0]} ${c[1]} L${x} ${y}`} stroke={color} strokeWidth="1.5" fill="none" />
          <circle cx={x} cy={y} r="56" fill="rgb(var(--paper))" stroke={color} strokeWidth="1.5" />
          <text x={x} y={y - 2} textAnchor="middle" fontSize="11" letterSpacing="1.4" fill={color} fontFamily="var(--font-text)" fontWeight="500">{word}</text>
          <text x={x} y={y + 17} textAnchor="middle" fontSize="15" fill="rgb(var(--graphite))" fontFamily="var(--font-text)">{name}</text>
        </g>
      ))}
      <rect x={c[0] - 34} y={c[1] - 34} width="68" height="68" fill="rgb(var(--ink))" />
      <text x={c[0]} y={c[1] + 8} textAnchor="middle" fontSize="22" fill="rgb(var(--paper))" fontFamily="var(--font-display)">KVI</text>
    </svg>
  )
}
