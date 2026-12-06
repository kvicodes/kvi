import GreensLogo from './GreensLogo.jsx'
import techMark from '../assets/brand/kvi-tech-mark.webp'
import infraMark from '../assets/brand/kvi-infra-mark.webp'

// KVI Tech and KVI Infra marks are cut from the supplied brand board, which is
// low resolution: keep them small. They are raster; do not recolour them.
const MARKS = {
  tech: { src: techMark, width: 196, height: 230 },
  infra: { src: infraMark, width: 290, height: 247 },
}

/** The logo mark of a vertical, `height` px tall. Decorative: the name sits beside it. */
export default function VerticalLogo({ id, height = 56, className = '' }) {
  if (id === 'greens') return <GreensLogo size={height} className={className} />
  const m = MARKS[id]
  return <img src={m.src} width={m.width} height={m.height} alt="" className={`w-auto shrink-0 ${className}`} style={{ height }} />
}
