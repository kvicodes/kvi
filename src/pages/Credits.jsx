import { PageHero } from '../components/shared.jsx'
import { credits } from '../data/content.js'
import { credited, video } from '../data/media.js'
import { seo } from '../data/seo.js'
import useDocumentMeta from '../lib/useDocumentMeta.js'

export default function Credits() {
  useDocumentMeta(seo.credits)
  return (
    <>
      <PageHero title={credits.title} lede={credits.lead} />
      <section className="band">
        <div className="shell max-w-prose">
          <ul className="ruled">
            {credited.map((m) => (
              <li key={m.slot} className="py-5">
                <p className="h3">{m.credit.title}</p>
                <p className="mt-2">
                  {credits.by} {m.credit.author}. {credits.licence}{' '}
                  <a href={m.credit.licenceUrl} target="_blank" rel="noreferrer noopener" className="tlink">{m.credit.licence}</a>.{' '}
                  <a href={m.credit.source} target="_blank" rel="noreferrer noopener" className="tlink">{credits.original}</a>.
                </p>
                <p className="small mt-1 text-muted">{credits.changes} {m.credit.changes}.</p>
              </li>
            ))}
            <li className="py-5">
              <p className="h3">{credits.videoTitle}</p>
              <p className="mt-2">
                {credits.videoBody}{' '}
                <a href={video.page} target="_blank" rel="noreferrer noopener" className="tlink">{credits.source}</a>.
              </p>
            </li>
          </ul>
          <p className="small mt-6 text-muted">{credits.note}</p>
        </div>
      </section>
    </>
  )
}
