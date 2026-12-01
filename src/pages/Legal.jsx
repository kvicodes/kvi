import useDocumentMeta from '../lib/useDocumentMeta.js'
import { company, legal } from '../data/content.js'
import { seo } from '../data/seo.js'

export default function Legal({ kind }) {
  const doc = legal[kind] || legal.privacy
  useDocumentMeta(seo[kind] || seo.privacy)
  return (
    <section className="band">
      <div className="shell">
        <h1 className="h1">{doc.title}</h1>
        <div className="mt-10 max-w-prose space-y-5">
          {doc.body.map((p) => <p key={p}>{p}</p>)}
          <p><a href={`mailto:${company.email}`} className="tlink">{company.email}</a></p>
        </div>
      </div>
    </section>
  )
}
