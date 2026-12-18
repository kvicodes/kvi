import { lazy } from 'react'
import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom'
import SiteLayout from './layouts/SiteLayout.jsx'
import Home from './pages/Home.jsx'
const About = lazy(() => import('./pages/About.jsx'))
const Greens = lazy(() => import('./pages/Greens.jsx'))
const Rice = lazy(() => import('./pages/Rice.jsx'))
const Tech = lazy(() => import('./pages/Tech.jsx'))
const Infra = lazy(() => import('./pages/Infra.jsx'))
const Projects = lazy(() => import('./pages/Projects.jsx'))
const Products = lazy(() => import('./pages/Products.jsx'))
const Product = lazy(() => import('./pages/Product.jsx'))
const Innovation = lazy(() => import('./pages/Innovation.jsx'))
const Insights = lazy(() => import('./pages/Insights.jsx'))
const Article = lazy(() => import('./pages/Article.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const Credits = lazy(() => import('./pages/Credits.jsx'))
const Legal = lazy(() => import('./pages/Legal.jsx'))
const Work = lazy(() => import('./pages/Work.jsx'))
const WorkItem = lazy(() => import('./pages/WorkItem.jsx'))
const FarmDiary = lazy(() => import('./pages/FarmDiary.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

// BrowserRouter (clean URLs), with the SPA fallback in nginx.conf. Renamed
// routes are 301s in nginx.conf for crawlers; the <Navigate> routes cover
// in-app and cached links.
//
// Every page but the home page is loaded when it is first opened, so the home
// page does not download and run the code of the whole site.
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/greens" element={<Greens />} />
          <Route path="/greens/mokari-gobindbhog-rice" element={<Rice />} />
          <Route path="/tech" element={<Tech />} />
          <Route path="/infra" element={<Infra />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:slug" element={<Product />} />
          <Route path="/innovation" element={<Innovation />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/insights/:slug" element={<Article />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/credits" element={<Credits />} />
          <Route path="/privacy" element={<Legal kind="privacy" />} />
          <Route path="/terms" element={<Legal kind="terms" />} />
          {/* Hindi: the same pages, read through useT (lib/locale.js). */}
          <Route path="/hi" element={<Home />} />
          <Route path="/hi/products" element={<Products />} />
          <Route path="/hi/products/:slug" element={<Product />} />
          <Route path="/hi/greens/mokari-gobindbhog-rice" element={<Rice />} />
          <Route path="/hi/contact" element={<Contact />} />
          {/* Proof pages: each renders NotFound until it has published entries. */}
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<WorkItem />} />
          <Route path="/farms/:farm/diary" element={<FarmDiary />} />
          <Route path="/farms" element={<Navigate to="/greens" replace />} />
          <Route path="/businesses" element={<Navigate to="/about#verticals" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
