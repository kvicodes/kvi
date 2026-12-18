// An <img> that also offers AVIF when an AVIF copy of every file in its
// srcSet exists (scripts/images/avif.sh writes them next to the WebP files).
// Use it for content pictures; logos and icons stay plain <img>.

const webp = import.meta.glob('../assets/**/*.webp', { eager: true, query: '?url', import: 'default' })
const avif = import.meta.glob('../assets/**/*.avif', { eager: true, query: '?url', import: 'default' })

// built URL of a WebP -> built URL of its AVIF copy
const AVIF = new Map(
  Object.entries(webp)
    .map(([path, url]) => [url, avif[path.replace(/\.webp$/, '.avif')]])
    .filter(([, a]) => a),
)

/** The AVIF version of a srcSet ("a.webp 720w, b.webp 1200w"), or null if any file lacks one. */
function avifSrcSet(srcSet, src) {
  const parts = (srcSet || src || '').split(',').map((p) => p.trim()).filter(Boolean)
  if (!parts.length) return null
  const out = []
  for (const part of parts) {
    const [url, size] = part.split(/\s+/)
    const a = AVIF.get(url)
    if (!a) return null
    out.push(size ? `${a} ${size}` : a)
  }
  return out.join(', ')
}

export default function Img({ src, srcSet, sizes, ...rest }) {
  const a = avifSrcSet(srcSet, src)
  // eslint-disable-next-line jsx-a11y/alt-text -- alt is passed through by every caller
  const img = <img src={src} srcSet={srcSet} sizes={srcSet ? sizes : undefined} {...rest} />
  if (!a) return img
  return (
    <picture>
      <source type="image/avif" srcSet={a} sizes={sizes} />
      {img}
    </picture>
  )
}
