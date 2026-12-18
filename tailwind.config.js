/** @type {import('tailwindcss').Config} */

// ---------------------------------------------------------------------------
// KVI "Living Valley" design tokens.
//
// Colours are defined once as RGB triplets on :root in src/index.css and
// consumed here, so the palette has one source of truth.
// ---------------------------------------------------------------------------

const v = (name) => `rgb(var(${name}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  // Button variants are built as `btn-${variant}`, which the scanner cannot see.
  safelist: ['btn-primary', 'btn-secondary', 'btn-light', 'btn-secondary-light', 'btn-gold'],
  theme: {
    screens: {
      sm: '480px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
    },
    extend: {
      colors: {
        paper: v('--paper'),
        bone: v('--bone'),
        night: v('--night'),
        'paper-2': v('--paper-2'),
        line: v('--line'),
        'line-strong': v('--line-strong'),
        ink: v('--ink'),
        'ink-soft': v('--ink-soft'),
        muted: v('--muted'),
        forest: v('--forest'),
        field: v('--field'),
        'field-2': v('--field-2'),
        'forest-night': v('--forest-night'),
        sand: v('--sand'),
        leaf: v('--leaf'),
        'leaf-ink': v('--leaf-ink'),
        clay: v('--clay'),
        'clay-ink': v('--clay-ink'),
        sky: v('--sky'),
        'sky-ink': v('--sky-ink'),
        'sky-light': v('--sky-light'),
        harvest: v('--harvest'),
        'harvest-tint': v('--harvest-tint'),
        'harvest-ink': v('--gold'),
        'harvest-light': v('--gold-light'),
        gold: v('--gold'),
        'gold-light': v('--gold-light'),
      },
      fontFamily: {
        // Noto Sans Devanagari is loaded only on Hindi pages (SiteLayout);
        // elsewhere the browser falls through to its own Devanagari font.
        sans: ['Inter', 'Noto Sans Devanagari', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Archivo Variable', 'Archivo', 'Noto Sans Devanagari', 'Arial', 'sans-serif'],
      },
      maxWidth: {
        content: '1200px',
        prose: '62ch',
      },
      borderRadius: {
        DEFAULT: '4px',
        img: '4px',
      },
    },
  },
  plugins: [],
}
