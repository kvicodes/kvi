import ContactForm from '../components/ContactForm.jsx'
import { company, contactPage, ui, whatsappUrl } from '../data/content.js'
import { seo } from '../data/seo.js'
import useDocumentMeta from '../lib/useDocumentMeta.js'

export default function Contact() {
  useDocumentMeta(seo.contact)
  return (
    <section className="band bg-paper-2">
      <div className="shell grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h1 className="h1">{contactPage.title}</h1>
          <p className="lead mt-6 max-w-[34ch]">{contactPage.lead}</p>
          <dl className="ruled mt-10">
            <div className="py-4">
              <dt className="eyebrow">{contactPage.email}</dt>
              <dd className="mt-1"><a href={`mailto:${company.email}`} className="tlink inline-flex min-h-[44px] items-center break-all">{company.email}</a></dd>
            </div>
            <div className="py-4">
              <dt className="eyebrow">{contactPage.phone}</dt>
              <dd className="mt-1 flex flex-wrap gap-x-5">
                <a href={`tel:${company.phoneE164}`} className="tlink inline-flex min-h-[44px] items-center">{company.phone}</a>
                <a href={whatsappUrl} target="_blank" rel="noreferrer noopener" className="tlink inline-flex min-h-[44px] items-center">{ui.whatsapp}</a>
              </dd>
            </div>
            <div className="py-4">
              <dt className="eyebrow">{contactPage.companyLabel}</dt>
              <dd className="mt-2 text-ink">{company.legalName}, {company.origin}, {company.region}</dd>
            </div>
          </dl>
        </div>
        <div id="enquiry" className="scroll-mt-24 rounded-img border border-line bg-paper p-5 sm:p-8 lg:col-span-6 lg:col-start-7 lg:p-12">
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
