import small from '../assets/brand/kvi-greens-240.webp'
import large from '../assets/brand/kvi-greens-640.webp'
import greenSmall from '../assets/brand/kvi-greens-green-240.webp'
import greenLarge from '../assets/brand/kvi-greens-green-640.webp'

/** The KVI Greens badge. `tone="green"` is the one-colour version for light surfaces. */
export default function GreensLogo({ tone = 'colour', size = 112, className = '' }) {
  const [src, big] = tone === 'green' ? [greenSmall, greenLarge] : [small, large]
  return (
    <img
      src={src}
      srcSet={`${src} 240w, ${big} 640w`}
      sizes={`${size}px`}
      width={size}
      height={size}
      alt="KVI Greens logo: farms, food, sustainability"
      className={`shrink-0 ${className}`}
      style={{ width: size, height: size }}
    />
  )
}
