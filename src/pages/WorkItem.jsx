import { useParams } from 'react-router-dom'
import NotFound from './NotFound.jsx'
import Img from '../components/Img.jsx'
import { TextLink } from '../components/ui.jsx'
import { formatDate, proofCopy } from '../data/proof.js'
import { productBySlug, productPath } from '../data/products.js'
import { caseStudyBySlug, workPath } from '../data/work/index.js'
import useDocumentMeta from '../lib/useDocumentMeta.js'

const c = proofCopy.work

function CaseStudy({ w }) {
  useDocumentMeta({ title: w.title, description: w.problem, path: workPath(w), image: w.photos?.[0]?.src })
  const used = (w.products || []).map(productBySlug).filter(Boolean)
  return (
    <article className="band">
      <div className="shell max-w-prose">
        <p className="eyebrow">{c.divisions[w.division]} · <time dateTime={w.date}>{formatDate(w.date)}</time></p>
        <h1 className="h1 mt-5 text-balance !text-[clamp(34px,5vw,64px)]">{w.title}</h1>
        <p className="lead mt-4">{w.clientType}</p>
        {used.length > 0 && (
          <p className="mt-4 flex flex-wrap gap-x-5">
            {used.map((p) => <TextLink key={p.id} to={productPath(p)} arrow>{p.name}</TextLink>)}
          </p>
        )}
        <h2 className="h3 mt-12">{c.problem}</h2>
        <p className="mt-3">{w.problem}</p>
        <h2 className="h3 mt-10">{c.whatWeDid}</h2>
        <ol className="ruled mt-3 list-inside list-decimal">
          {w.whatWeDid.map((s) => <li key={s} className="py-2.5">{s}</li>)}
        </ol>
        <h2 className="h3 mt-10">{c.results}</h2>
        <ul className="mt-3 space-y-3">
          {w.results.map((r) => (
            <li key={r.text}>{r.value && <strong className="font-display text-2xl text-ink">{r.value} </strong>}{r.text}</li>
          ))}
        </ul>
        {w.photos?.map((ph) => (
          <figure key={ph.src} className="mt-10">
            <Img src={ph.src} alt={ph.alt} loading="lazy" decoding="async" className="w-full rounded-img" />
            {ph.caption && <figcaption className="small mt-2 text-muted">{ph.caption}</figcaption>}
          </figure>
        ))}
        <p className="mt-12"><TextLink to="/work" arrow>{c.all}</TextLink></p>
      </div>
    </article>
  )
}

export default function WorkItem() {
  const { slug } = useParams()
  const w = caseStudyBySlug(slug)
  return w ? <CaseStudy key={w.slug} w={w} /> : <NotFound />
}
