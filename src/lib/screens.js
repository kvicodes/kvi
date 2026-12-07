import counter800 from '../assets/products/dinegrid-counter-800.webp'
import counter1600 from '../assets/products/dinegrid-counter-1600.webp'
import store500 from '../assets/products/dinegrid-store-500.webp'
import store900 from '../assets/products/dinegrid-store-900.webp'
import shift550 from '../assets/products/dinegrid-shift-550.webp'

/** Real product screens, keyed by `screens[].key` in products.js. */
export const SCREENS = {
  counter: { thumb: counter800, src: counter1600, srcSet: `${counter800} 800w, ${counter1600} 1600w`, w: 1600, h: 908 },
  store: { src: store900, srcSet: `${store500} 500w, ${store900} 900w`, w: 900, h: 835 },
  shift: { src: shift550, srcSet: `${shift550} 550w`, w: 550, h: 796 },
}
