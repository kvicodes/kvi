export async function resolve(spec, ctx, next) {
  if (/\.(webp|png|jpe?g|mp4|avif|svg|css)(\?.*)?$/.test(spec)) return { url: 'stub:' + spec, shortCircuit: true }
  return next(spec, ctx)
}
export async function load(url, ctx, next) {
  if (url.startsWith('stub:')) return { format: 'module', source: `export default ${JSON.stringify(url.slice(5))}`, shortCircuit: true }
  const r = await next(url, ctx)
  if (url.startsWith('file:///app/src/') && r.source) {
    const src = String(r.source).replaceAll('import.meta.glob(', 'globalThis.__glob(').replaceAll('import.meta.env.', '({}).')
    return { ...r, source: src, shortCircuit: true }
  }
  return r
}
