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
import buDashboard800 from '../assets/products/buildgrid-dashboard-800.webp'
import buDashboard1600 from '../assets/products/buildgrid-dashboard-1600.webp'
import buLeads800 from '../assets/products/buildgrid-leads-800.webp'
import buLeads1600 from '../assets/products/buildgrid-leads-1600.webp'
import buClients800 from '../assets/products/buildgrid-clients-800.webp'
import buClients1600 from '../assets/products/buildgrid-clients-1600.webp'
import buProjects800 from '../assets/products/buildgrid-projects-800.webp'
import buProjects1600 from '../assets/products/buildgrid-projects-1600.webp'
import buQuotation800 from '../assets/products/buildgrid-quotation-800.webp'
import buQuotation1600 from '../assets/products/buildgrid-quotation-1600.webp'
import buPdf600 from '../assets/products/buildgrid-pdf-600.webp'
import buPdf1200 from '../assets/products/buildgrid-pdf-1200.webp'

/** Real product screens, keyed by `screens[].key` in products.js. */
export const SCREENS = {
  counter: { thumb: counter800, src: counter1600, srcSet: `${counter800} 800w, ${counter1600} 1600w`, w: 1600, h: 908 },
  store: { src: store900, srcSet: `${store500} 500w, ${store900} 900w`, w: 900, h: 835 },
  shift: { src: shift550, srcSet: `${shift550} 550w`, w: 550, h: 796 },
  bgDashboard: { src: bgDashboard1600, srcSet: `${bgDashboard800} 800w, ${bgDashboard1600} 1600w`, w: 1600, h: 850 },
  bgInvoice: { src: bgInvoice1600, srcSet: `${bgInvoice800} 800w, ${bgInvoice1600} 1600w`, w: 1600, h: 1013 },
  bgPurchases: { src: bgPurchases1600, srcSet: `${bgPurchases800} 800w, ${bgPurchases1600} 1600w`, w: 1600, h: 1013 },
  bgImport: { src: bgImport1600, srcSet: `${bgImport800} 800w, ${bgImport1600} 1600w`, w: 1600, h: 929 },
  buDashboard: { src: buDashboard1600, srcSet: `${buDashboard800} 800w, ${buDashboard1600} 1600w`, w: 1600, h: 882 },
  buLeads: { src: buLeads1600, srcSet: `${buLeads800} 800w, ${buLeads1600} 1600w`, w: 1600, h: 908 },
  buClients: { src: buClients1600, srcSet: `${buClients800} 800w, ${buClients1600} 1600w`, w: 1600, h: 882 },
  buProjects: { src: buProjects1600, srcSet: `${buProjects800} 800w, ${buProjects1600} 1600w`, w: 1600, h: 908 },
  buQuotation: { src: buQuotation1600, srcSet: `${buQuotation800} 800w, ${buQuotation1600} 1600w`, w: 1600, h: 908 },
  buPdf: { src: buPdf1200, srcSet: `${buPdf600} 600w, ${buPdf1200} 1200w`, w: 1200, h: 1047 },
}
