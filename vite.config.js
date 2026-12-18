import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { company } from './src/data/company.js'
import { organizationLd } from './src/lib/structuredData.js'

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

// Fills index.html from the data files, so the email and the site-wide
// structured data are set in one place (src/data/company.js).
const fillHtml = () => ({
  name: 'kvi-fill-html',
  transformIndexHtml: (html) =>
    html
      .replace('<!--kvi:organization-ld-->', `<script type="application/ld+json">${JSON.stringify(organizationLd())}</script>`)
      .replaceAll('<!--kvi:email-->', company.email),
})

export default defineConfig({
  plugins: [react(), preloadFonts(), fillHtml()],
  base: '/',
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    // Read by scripts/prerender-meta.mjs to preload the Hindi text on /hi pages.
    manifest: true,
  },
})
