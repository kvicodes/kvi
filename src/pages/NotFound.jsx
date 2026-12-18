import useDocumentMeta from '../lib/useDocumentMeta.js'
import { Button } from '../components/ui.jsx'
import { notFound } from '../data/content.js'

export default function NotFound() {
  useDocumentMeta({ title: 'Page not found', description: 'This page does not exist.', robots: 'noindex' })
  return (
    <section className="band" data-not-found>
      <div className="shell">
        <h1 className="h1">{notFound.title}</h1>
        <p className="lead mt-6 max-w-[40ch]">{notFound.lead}</p>
        <Button to="/" className="mt-8">{notFound.cta}</Button>
      </div>
    </section>
  )
}
