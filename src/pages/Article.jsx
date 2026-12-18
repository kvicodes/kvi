import { useParams } from 'react-router-dom'
import NotFound from './NotFound.jsx'
import { TextLink } from '../components/ui.jsx'
import { insightsPage } from '../data/content.js'
import { articleBySlug, articlePath } from '../data/insights.js'
import { articleLd } from '../lib/structuredData.js'
import useDocumentMeta from '../lib/useDocumentMeta.js'

function ArticleView({ a }) {
  const path = articlePath(a)
  useDocumentMeta({ title: a.title, description: a.excerpt, path, image: a.image || undefined, jsonLd: articleLd(a, path) })
  const date = new Date(a.date).toLocaleDateString(a.lang === 'hi' ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
  return (
    <article lang={a.lang === 'hi' ? 'hi' : undefined} className="band">
      <div className="shell max-w-prose">
        <p className="eyebrow">{a.tags?.join(' · ')}</p>
        <h1 className="h1 mt-5 text-balance !text-[clamp(34px,5vw,64px)]">{a.title}</h1>
        <p className="small mt-4 text-muted"><time dateTime={a.date}>{date}</time></p>
        {a.image && <img src={a.image} alt="" className="mt-8 w-full rounded-img" />}
        <div className="mt-8 space-y-5">
          {a.body.map((para, i) => <p key={i}>{para}</p>)}
        </div>
        <p className="mt-12"><TextLink to="/insights" arrow>{insightsPage.back}</TextLink></p>
      </div>
    </article>
  )
}

export default function Article() {
  const { slug } = useParams()
  const a = articleBySlug(slug)
  return a ? <ArticleView a={a} /> : <NotFound />
}
