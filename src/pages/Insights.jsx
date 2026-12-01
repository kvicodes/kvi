import { PageHero } from '../components/shared.jsx'
import { TextLink } from '../components/ui.jsx'
import { insightsPage } from '../data/content.js'
import { articles } from '../data/insights.js'
import { seo } from '../data/seo.js'
import useDocumentMeta from '../lib/useDocumentMeta.js'

export default function Insights() {
  useDocumentMeta(seo.insights)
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
          {articles.length > 0 && (
            <div className="ruled max-w-prose">
              {articles.map((a) => (
                <article key={a.slug} className="py-6">
                  <p className="eyebrow">{a.category}</p>
                  <h2 className="h3 mt-2">{a.title}</h2>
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
