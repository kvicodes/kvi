import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-500.css'
import '@fontsource/inter/latin-600.css'
import '@fontsource-variable/archivo/wdth.css'
import './index.css'
import App from './App.jsx'
import { loadHindi } from './i18n/hi/load.js'
import { localeOf } from './lib/locale.js'

const render = () =>
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )

// A Hindi page opened directly: fetch its text first, so the first render is
// already in Hindi (the prerendered HTML preloads these chunks).
if (localeOf(location.pathname) === 'hi') loadHindi().then(render, render)
else render()
