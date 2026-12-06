/** @type {import('tailwindcss').Config} */

// ---------------------------------------------------------------------------
// KVI design tokens: "Field Journal" layout, KV Innovations brand colours.
//
// Colours are defined once as RGB triplets on :root in src/index.css and
// consumed here, so the palette has one source of truth.
// ---------------------------------------------------------------------------

const v = (name) => `rgb(var(${name}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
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
        'paper-2': v('--paper-2'),
        line: v('--line'),
        'line-strong': v('--line-strong'),
        ink: v('--ink'),
        'ink-soft': v('--ink-soft'),
        muted: v('--muted'),
        forest: v('--forest'),
        gold: v('--gold'),
        'gold-light': v('--gold-light'),
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Montserrat', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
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
