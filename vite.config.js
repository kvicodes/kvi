import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
//
// The site is served from the domain root (Docker / nginx behind kvi-proxy),
// so `base` stays '/'. Only change this if a host ever serves the app from a
// sub-path.
// Preloads the two fonts seen first (Archivo for headings, Inter 400 for text),
// so text does not wait for the CSS to be read before its font is fetched.
const preloadFonts = () => ({
  name: 'kvi-preload-fonts',
  apply: 'build',
  transformIndexHtml(html, ctx) {
    const files = Object.keys(ctx.bundle || {}).filter((f) => /(archivo-latin-wdth-normal|inter-latin-400-normal)-[\w-]+\.woff2$/.test(f))
    return {
      html,
      tags: files.map((f) => ({ tag: 'link', attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${f}`, crossorigin: '' }, injectTo: 'head' })),
    }
  },
})

export default defineConfig({
  plugins: [react(), preloadFonts()],
  base: '/',
  build: {
    target: 'es2020',
    cssCodeSplit: true,
  },
})
