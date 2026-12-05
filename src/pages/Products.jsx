import { PageHero, Portfolio } from '../components/shared.jsx'
import { PhotoFigure } from '../components/Scenes.jsx'
import { Button, TextLink } from '../components/ui.jsx'
import { agriProduct, newProduct, productPath, productsNote, productsPage } from '../data/content.js'
import { seo } from '../data/seo.js'
import useDocumentMeta from '../lib/useDocumentMeta.js'

export default function Products() {
  useDocumentMeta(seo.products)
  return (
    <>
      <PageHero title={productsPage.title} lede={productsPage.lead} />
      <section className="band">
        <div className="shell">
          <article className="grid gap-6 rounded-img bg-forest p-7 text-paper md:p-10 lg:grid-cols-12">
            <PhotoFigure slot="aerial-farm" className="lg:col-span-5 [&_figcaption]:!text-paper/70" sizes="(min-width:1024px) 40vw, 100vw" />
            <div className="on-dark lg:col-span-6 lg:col-start-7 lg:self-center">
              <h2 className="h2 mb-4 !text-paper">{agriProduct.name}</h2>
              <p className="eyebrow !text-gold-light">{agriProduct.category}</p>
              <p className="lead mt-3">{agriProduct.summary}</p>
              <Button to="/products/farmgrid" variant="light" className="mt-6">{productsPage.details}</Button>
            </div>
          </article>
          <article className="mt-5 grid gap-6 rounded-img bg-ink p-7 text-paper md:p-10 lg:grid-cols-12">
            <PhotoFigure slot="thali" className="lg:col-span-5 [&_figcaption]:!text-paper/70" sizes="(min-width:1024px) 40vw, 100vw" />
            <div className="on-dark lg:col-span-6 lg:col-start-7 lg:self-center">
              <h2 className="h2 mb-4 !text-paper">{newProduct.name}</h2>
              <p className="eyebrow !text-gold-light">{productsPage.newEyebrow} · {newProduct.category}</p>
              <p className="lead mt-3">{newProduct.summary}</p>
              <Button to={productPath(newProduct)} variant="light" className="mt-6" aria-label={`${newProduct.name} ${productsPage.details}`}>{productsPage.details}</Button>
            </div>
          </article>
          <h2 className="h3 mt-16">{productsPage.portfolioTitle}</h2>
          <div className="mt-6"><Portfolio /></div>
          <p className="small mt-4 text-muted">{productsNote}</p>
          <p className="mt-8 max-w-prose">{productsPage.why}</p>
          <p className="mt-8"><TextLink to="/tech" arrow>{productsPage.aboutTech}</TextLink></p>
        </div>
      </section>
    </>
  )
}
