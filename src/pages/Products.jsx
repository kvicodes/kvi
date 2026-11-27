import { TechGrid } from '../components/Visuals.jsx'
import { PageHero, Portfolio } from '../components/shared.jsx'
import { Button, TextLink } from '../components/ui.jsx'
import { agriProduct, productsNote } from '../data/products.js'
import { seo } from '../data/seo.js'
import useDocumentMeta from '../lib/useDocumentMeta.js'

export default function Products() {
  useDocumentMeta(seo.products)
  return (
    <>
      <PageHero
        tone="ink"
        title="KVI Tech software products."
        lede="FarmGrid is our agricultural platform. The rest of the portfolio serves adjacent industries."
        art={<TechGrid labels={false} className="absolute right-0 top-0 h-full w-full opacity-60 lg:w-1/2" />}
      />
      <section className="band-sm">
        <div className="shell">
          <article className="grid gap-6 border-t border-line pt-8 lg:grid-cols-12">
            <h2 className="display display-m lg:col-span-5">{agriProduct.name}</h2>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="small text-muted">{agriProduct.category}</p>
              <p className="lede mt-2">{agriProduct.summary}</p>
              <Button to="/products/farmgrid" className="mt-6">Product details</Button>
            </div>
          </article>
          <h2 className="title mt-16">Technology portfolio</h2>
          <div className="mt-6"><Portfolio /></div>
          <p className="small mt-4 text-muted">{productsNote}</p>
          <p className="mt-8 max-w-prose">
            Why a farm group builds billing and school software: KVI Tech is a software team first. Building and running products for other industries keeps the engineering practice real, and FarmGrid benefits from it. These products are sold as software, not as agricultural businesses.
          </p>
          <p className="mt-8"><TextLink to="/tech">About KVI Tech</TextLink></p>
        </div>
      </section>
    </>
  )
}
