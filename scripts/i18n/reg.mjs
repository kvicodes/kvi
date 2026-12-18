import { register } from 'node:module'
globalThis.__glob = () => new Proxy({}, { get: (_, k) => (typeof k === 'string' ? `/stub/${k.split('/').pop()}` : undefined) })
register('./loader.mjs', import.meta.url)
