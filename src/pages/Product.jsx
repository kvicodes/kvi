import { useParams } from 'react-router-dom'
import NotFound from './NotFound.jsx'
import { PhotoBand } from '../components/Scenes.jsx'
import { Button, Eyebrow, TextLink } from '../components/ui.jsx'
import { PageHero, Surfaces } from '../components/shared.jsx'
import ProductScreens from '../components/ProductScreens.jsx'
import { company, contactPath, productBySlug, productPage, productPath, scenes } from '../data/content.js'
import useDocumentMeta from '../lib/useDocumentMeta.js'
import billgridDesktopIcon from '../assets/billgrid-desktop-icon.png'

const DESKTOP_ICONS = { billgrid: billgridDesktopIcon }
const t = productPage.desktop

/** Windows download for products that ship a desktop launcher (data: `desktopApp`). */
function DesktopDownload({ product: p }) {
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

function ProductView({ product: p }) {
  useDocumentMeta({
    title: `${p.name}: ${p.category}`,
    description: p.summary,
    path: productPath(p),
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: p.name,
      applicationCategory: 'BusinessApplication',
      description: p.summary,
      url: p.url,
      publisher: { '@type': 'Organization', name: company.legalName },
    },
  })

  return (
    <>
      <PageHero eyebrow={<Eyebrow>{productPage.attribution(p)}</Eyebrow>} title={p.name} lede={p.summary} />

      {p.screens ? (
        <ProductScreens screens={p.screens} title={productPage.screensTitle} note={p.screensNote} />
      ) : (
        scenes[p.id] && <PhotoBand scene={scenes[p.id]} />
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
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={p.url} external aria-label={`${p.name} website`}>{productPage.visit(p)}</Button>
              <Button to={contactPath('technology', { product: p.id })} variant="secondary">{productPage.ask(p)}</Button>
              {p.deviceApps && <Button href="#devices" variant="secondary">{productPage.devicesLink}</Button>}
              {p.desktopApp && <Button href="#desktop" variant="secondary">{productPage.windowsApp}</Button>}
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="eyebrow">{productPage.covers}</h2>
            <ul className="ruled mt-3">
              {p.modules.map((m) => <li key={m} className="py-2.5">{m}</li>)}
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
  const product = productBySlug(slug)
  return product ? <ProductView product={product} /> : <NotFound />
}
