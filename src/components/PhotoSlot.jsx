import Img from './Img.jsx'
/**
 * A place for a real KVI photograph. Pass a `photo` entry from content.js
 * ({ src, srcSet?, alt, caption }). With no `src`, it renders a striped
 * placeholder showing the caption, so it is obvious which photo belongs here.
 * Setting `src` in content.js is the only change needed to drop one in.
 *
 * `ratio` sizes the picture itself (e.g. 'aspect-[4/3]'), so a caption never
 * shrinks it. `captioned` shows a real photo's caption underneath it.
 */
export default function PhotoSlot({ photo, className = '', ratio = '', eager = false, sizes = '(min-width:1024px) 50vw, 100vw', captioned = false }) {
  const { src, srcSet, alt = '', caption } = photo
  if (src) {
    return (
      <figure className={`flex min-w-0 flex-col ${className}`}>
        <div className={`overflow-hidden rounded-img bg-paper-2 ${ratio}`}>
          <Img
            src={src}
            srcSet={srcSet}
            sizes={srcSet ? sizes : undefined}
            alt={alt}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
        {captioned && caption && <figcaption className="small mt-2.5 text-muted">{caption}</figcaption>}
      </figure>
    )
  }
  return (
    <div className={`photo-slot relative flex items-end overflow-hidden rounded-img ${ratio} ${className}`}>
      <p className="m-3 rounded-img bg-paper px-3 py-2 text-sm leading-snug text-muted sm:m-4">{caption}</p>
    </div>
  )
}
