import { useState } from 'react'
import { Link } from '../components/Link.jsx'
import { PageHero } from '../components/shared.jsx'
import { TextLink } from '../components/ui.jsx'
import { insightsPage } from '../data/content.js'
import { articlePath, articles, insightTags } from '../data/insights.js'
import { seo } from '../data/seo.js'
import useDocumentMeta from '../lib/useDocumentMeta.js'

const dateText = (d, lang) => new Date(d).toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

export default function Insights() {
  // Indexed only once there is something to read.
  useDocumentMeta({ ...seo.insights, robots: articles.length ? 'index, follow' : seo.insights.robots })
  const [tag, setTag] = useState('')
  const used = insightTags.filter((t) => articles.some((a) => a.tags?.includes(t)))
  const shown = tag ? articles.filter((a) => a.tags?.includes(tag)) : articles
  return (
    <>
      <PageHero title={insightsPage.title} lede={insightsPage.lead} />
      <section className="band">
        <div className="shell">
          {articles.length === 0 && (
            <p className="max-w-prose">
              {insightsPage.empty} <TextLink to="/projects">{insightsPage.emptyLink}</TextLink>.
            </p>
          )}
          {used.length > 1 && (
            <div role="group" aria-label={insightsPage.filter} className="mb-8 flex flex-wrap gap-2">
              {['', ...used].map((t) => (
                <button
                  key={t || 'all'}
                  type="button"
                  aria-pressed={tag === t}
                  onClick={() => setTag(t)}
                  className={`min-h-[44px] rounded-full border px-4 text-[15px] font-medium ${tag === t ? 'border-forest bg-forest text-night' : 'border-line-strong text-ink'}`}
                >
                  {t || insightsPage.all}
                </button>
              ))}
            </div>
          )}
          {shown.length > 0 && (
            <div className="ruled max-w-prose">
              {shown.map((a) => (
                <article key={a.slug} lang={a.lang === 'hi' ? 'hi' : undefined} className="py-6">
                  <p className="eyebrow">{a.tags?.join(' · ')}{a.lang === 'hi' && ` · ${insightsPage.hindi}`}</p>
                  <h2 className="h3 mt-2"><Link to={articlePath(a)} className="hover:underline underline-offset-4">{a.title}</Link></h2>
                  <p className="small mt-1 text-muted"><time dateTime={a.date}>{dateText(a.date, a.lang)}</time></p>
                  <p className="mt-2">{a.excerpt}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
