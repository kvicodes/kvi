import { useParams } from 'react-router-dom'
import NotFound from './NotFound.jsx'
import { Button, Eyebrow, TextLink } from '../components/ui.jsx'
import { PageHero, Surfaces } from '../components/shared.jsx'
import ProductScreens from '../components/ProductScreens.jsx'
import { contactPath, productBySlug, productPage as productPageEn, productPath } from '../data/content.js'
import { statusLabels as statusLabelsEn } from '../data/products.js'
import * as hiP from '../i18n/hi/products.js'
import { statusLabels as statusLabelsHi } from '../i18n/hi/ui.js'
import { hindiPath, useLocale, useT } from '../lib/locale.js'
import { whatsappLink } from '../lib/whatsapp.js'
import useDocumentMeta from '../lib/useDocumentMeta.js'
import { softwareLd } from '../lib/structuredData.js'
import billgridDesktopIcon from '../assets/billgrid-desktop-icon.png'

const DESKTOP_ICONS = { billgrid: billgridDesktopIcon }
const useCopy = () => useT(productPageEn, hiP.productPage, 'productPage')

/** Windows download for products that ship a desktop launcher (data: `desktopApp`). */
function DesktopDownload({ product: p }) {
  const t = useCopy().desktop
  const d = p.desktopApp
  return (
    <section id="desktop" aria-labelledby="desktop-title" className="band scroll-mt-16 bg-paper-2">
      <div className="shell grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="flex items-center gap-4">
            {DESKTOP_ICONS[p.id] && (
              <img src={DESKTOP_ICONS[p.id]} alt="" width="56" height="56" className="h-14 w-14 rounded-xl" />
            )}
            <h2 id="desktop-title" className="h2">{d.name}</h2>
          </div>
          <p className="lead mt-6">{t.intro(d, p)}</p>
          <dl className="mt-8 grid gap-x-8 sm:grid-cols-2">
            {t.facts(d).map(([k, v]) => (
              <div key={k} className="border-t border-line py-3">
                <dt className="eyebrow">{k}</dt>
                <dd className="mt-1">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href={d.href} download type="application/zip" aria-label={t.downloadLabel(d)}>
              {t.download}
            </Button>
            <span className="small text-muted">{t.meta(d)}</span>
          </div>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <h3 className="eyebrow">{t.installTitle}</h3>
          <ol className="mt-3 list-decimal space-y-2 border-t border-line-strong pl-5 pt-3">
            {t.steps(d, p).map((s) => <li key={s} className="break-words">{s}</li>)}
          </ol>
          {d.note && <p className="small mt-6 text-ink">{d.note}</p>}
          <p className="small mt-6 text-muted">{t.warning}</p>
          <p className="small mt-4 text-muted">
            {t.sha(d)} <code className="break-all text-ink">{d.installerSha256}</code>
          </p>
        </div>
      </div>
    </section>
  )
}

/** Desktop, tablet and phone setup for products with `deviceApps`. */
function DeviceApps({ product: p }) {
  const productPage = useCopy()
  return (
    <section id="devices" aria-labelledby="devices-title" className="band scroll-mt-16 bg-paper-2">
      <div className="shell">
        <h2 id="devices-title" className="h2">{productPage.devicesTitle(p)}</h2>
        <p className="lead mt-6 max-w-3xl">{productPage.devicesNote(p)}</p>
        <ul className="ruled mt-10 grid gap-x-10 md:grid-cols-3">
          {p.deviceApps.map((a) => (
            <li key={a.title} className="py-4">
              <p className="eyebrow">{a.kind}</p>
              <h3 className="mt-1 text-xl font-medium">{a.title}</h3>
              <p className="mt-2">{a.body}</p>
              <p className="small mt-3 text-muted">{a.status}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Shown when a product has no screens yet: a quiet frame, never an empty gallery. */
function NoScreens({ product: p }) {
  const productPage = useCopy()
  return (
    <section aria-labelledby="screens-title" className="band bg-paper-2">
      <div className="shell">
        <h2 id="screens-title" className="h2">{productPage.noScreensTitle(p)}</h2>
        <div className="mt-10 overflow-hidden rounded-xl border border-line bg-[#0D0D0D]">
          <div aria-hidden="true" className="flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="ml-3 truncate text-sm text-muted">{p.url.replace(/^https:\/\//, '').replace(/\/$/, '')}</span>
          </div>
          <div className="grid min-h-[260px] place-items-center px-6 py-14 text-center md:min-h-[360px]">
            <div>
              <p className="font-display text-[clamp(36px,6vw,72px)] leading-none text-ink">{p.name}</p>
              <p className="mx-auto mt-5 max-w-[46ch] text-muted">{productPage.noScreens(p)}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProductView({ product: p }) {
  const productPage = useCopy()
  const locale = useLocale()
  const statusLabels = locale === 'hi' ? statusLabelsHi : statusLabelsEn
  useDocumentMeta({
    title: `${p.name}: ${p.category}`,
    description: p.summary,
    path: productPath(p),
    image: `/og/${p.id}.jpg`,
    jsonLd: softwareLd(p, locale === 'hi' ? hindiPath(productPath(p)) : productPath(p)),
  })

  return (
    <>
      <PageHero
        eyebrow={
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Eyebrow>{productPage.attribution(p)}</Eyebrow>
            <span className="rounded-full border border-line-strong px-3 py-1 text-sm font-medium text-ink">{statusLabels[p.status]}</span>
          </div>
        }
        title={p.name}
        lede={p.promise}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={whatsappLink(p.demoMessage)} external aria-label={productPage.demoLabel(p)}>{productPage.demo}</Button>
          <Button href={p.url} external variant="secondary" aria-label={productPage.openLabel(p)}>
            {productPage.open(p)} <span aria-hidden="true" className="ml-1.5">↗</span>
          </Button>
        </div>
        {p.pricingNote && <p className="mt-4 font-medium text-ink">{p.pricingNote}</p>}
      </PageHero>

      {p.screens?.length ? (
        <ProductScreens screens={p.screens} title={productPage.screensTitle} note={p.screensNote} />
      ) : (
        <NoScreens product={p} />
      )}

      {p.surfaces && (
        <section aria-labelledby="surfaces-title" className="on-dark band bg-field text-bone">
          <div className="shell">
            <h2 id="surfaces-title" className="h2 !text-bone">{productPage.surfacesTitle(p)}</h2>
            <Surfaces items={p.surfaces} />
          </div>
        </section>
      )}

      <section className="band">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="lead">{p.intro}</p>
            {p.audience && (
              <>
                <h2 className="eyebrow mt-8">{productPage.builtFor}</h2>
                <p className="mt-2">{p.audience}</p>
              </>
            )}
            {p.connection && <p className="mt-6 text-muted">{p.connection}</p>}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <TextLink to={contactPath('technology', { product: p.id })} arrow>{productPage.ask(p)}</TextLink>
              {p.deviceApps && <TextLink href="#devices" arrow>{productPage.devicesLink}</TextLink>}
              {p.desktopApp && <TextLink href="#desktop" arrow>{productPage.windowsApp}</TextLink>}
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="eyebrow">{productPage.features}</h2>
            <ul className="ruled mt-3">
              {p.features.map((m) => <li key={m} className="py-2.5">{m}</li>)}
            </ul>
            {p.scope && <p className="small mt-4 text-muted">{p.scope}</p>}
          </div>
        </div>

        {p.workflow && (
          <div className="shell mt-14">
            <h2 className="eyebrow">{productPage.workflow}</h2>
            <ol className="mt-3 flex flex-wrap gap-2">
              {p.workflow.map((step) => (
                <li key={step} className="rounded-full border border-line-strong bg-paper-2 px-3.5 py-1.5 text-base text-ink">{step}</li>
              ))}
            </ol>
          </div>
        )}

        {p.faq?.length > 0 && (
          <div className="shell mt-14 max-w-3xl">
            <h2 className="h3">{productPage.faqTitle}</h2>
            <div className="ruled mt-4">
              {p.faq.map((f) => (
                <details key={f.q} className="py-4">
                  <summary className="min-h-[44px] cursor-pointer py-2 font-medium text-ink">{f.q}</summary>
                  <p className="mt-2">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        )}

        {!p.desktopApp && !p.deviceApps && <p className="shell mt-14"><TextLink to="/products" arrow>{productPage.all}</TextLink></p>}
      </section>

      {p.deviceApps && (
        <>
          <DeviceApps product={p} />
          {!p.desktopApp && <p className="shell band"><TextLink to="/products" arrow>{productPage.all}</TextLink></p>}
        </>
      )}

      {p.desktopApp && (
        <>
          <DesktopDownload product={p} />
          <p className="shell band"><TextLink to="/products" arrow>{productPage.all}</TextLink></p>
        </>
      )}
    </>
  )
}

export default function Product() {
  const { slug } = useParams()
  // On /hi/products/<slug> the product's Hindi text is laid over the English.
  const product = useT(productBySlug(slug), hiP.products[slug], `products.${slug}`)
  return product ? <ProductView product={product} /> : <NotFound />
}
