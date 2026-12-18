import Img from './Img.jsx'
/**
 * The landscape at the foot of the home hero: sun, two Kaimur ridges, a paddy
 * field with crop rows, and a pond. It is a drawing, not a photograph, and
 * says nothing about any real field.
 *
 * Pass `photo` ({ src, srcSet, alt }) to show a photograph instead; it fades
 * into the hero's field green at the top.
 */
export default function HillsBand({ photo = null, className = '' }) {
  const box = `relative h-[220px] w-full overflow-hidden md:h-[340px] ${className}`
  if (photo?.src) {
    return (
      <div className={box}>
        <Img
          src={photo.src}
          srcSet={photo.srcSet}
          sizes="100vw"
          alt={photo.alt}
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-2/3 bg-gradient-to-b from-field to-transparent" />
      </div>
    )
  }
  return (
    <div className={box}>
      <svg
        viewBox="0 0 1440 340"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
        focusable="false"
        className="absolute inset-0 h-full w-full"
      >
        <circle cx="820" cy="112" r="82" fill="rgb(var(--gold-light))" opacity="0.16" />
        <circle cx="820" cy="112" r="54" fill="rgb(var(--gold-light))" />
        <path
          d="M0 205C150 128 300 150 440 172S700 92 860 150 1160 122 1300 160 1400 152 1440 142V340H0Z"
          fill="#2F5A3F"
        />
        <path
          d="M0 252C200 192 380 232 560 212S900 172 1100 216 1360 202 1440 216V340H0Z"
          fill="#3F6E4C"
        />
        <path d="M0 272C400 256 1000 256 1440 272V340H0Z" fill="rgb(var(--leaf))" />
        <g fill="none" stroke="#7FA868" strokeWidth="2">
          <path d="M0 288C400 273 1000 273 1440 288" />
          <path d="M0 303C400 289 1000 289 1440 303" />
          <path d="M0 318C400 305 1000 305 1440 318" />
          <path d="M0 333C400 321 1000 321 1440 333" />
        </g>
        <ellipse cx="560" cy="298" rx="118" ry="14" fill="rgb(var(--sky-light))" />
        <ellipse cx="560" cy="298" rx="118" ry="14" fill="none" stroke="#7FA868" strokeWidth="2" />
      </svg>
    </div>
  )
}
