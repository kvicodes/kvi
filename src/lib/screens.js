import counter800 from '../assets/products/dinegrid-counter-800.webp'
import counter1600 from '../assets/products/dinegrid-counter-1600.webp'
import store500 from '../assets/products/dinegrid-store-500.webp'
import store900 from '../assets/products/dinegrid-store-900.webp'
import shift550 from '../assets/products/dinegrid-shift-550.webp'
import bgDashboard800 from '../assets/products/billgrid-dashboard-800.webp'
import bgDashboard1600 from '../assets/products/billgrid-dashboard-1600.webp'
import bgInvoice800 from '../assets/products/billgrid-invoice-800.webp'
import bgInvoice1600 from '../assets/products/billgrid-invoice-1600.webp'
import bgPurchases800 from '../assets/products/billgrid-purchases-800.webp'
import bgPurchases1600 from '../assets/products/billgrid-purchases-1600.webp'
import bgImport800 from '../assets/products/billgrid-import-800.webp'
import bgImport1600 from '../assets/products/billgrid-import-1600.webp'

/** Real product screens, keyed by `screens[].key` in products.js. */
export const SCREENS = {
  counter: { thumb: counter800, src: counter1600, srcSet: `${counter800} 800w, ${counter1600} 1600w`, w: 1600, h: 908 },
  store: { src: store900, srcSet: `${store500} 500w, ${store900} 900w`, w: 900, h: 835 },
  shift: { src: shift550, srcSet: `${shift550} 550w`, w: 550, h: 796 },
  bgDashboard: { src: bgDashboard1600, srcSet: `${bgDashboard800} 800w, ${bgDashboard1600} 1600w`, w: 1600, h: 850 },
  bgInvoice: { src: bgInvoice1600, srcSet: `${bgInvoice800} 800w, ${bgInvoice1600} 1600w`, w: 1600, h: 1013 },
  bgPurchases: { src: bgPurchases1600, srcSet: `${bgPurchases800} 800w, ${bgPurchases1600} 1600w`, w: 1600, h: 1013 },
  bgImport: { src: bgImport1600, srcSet: `${bgImport800} 800w, ${bgImport1600} 1600w`, w: 1600, h: 929 },
}
