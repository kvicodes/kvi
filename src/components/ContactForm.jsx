import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { enquiryTypes as enquiryTypesEn, enquiryLabel, normaliseEnquiry } from '../data/contact.js'
import { productBySlug } from '../data/products.js'
import { featuredProduct as riceEn } from '../data/verticals.js'
import { whatsappUrl } from '../data/company.js'
import { contactForm as formEn } from '../data/content.js'
import * as hi from '../i18n/hi/contact.js'
import { featuredProduct as riceHi } from '../i18n/hi/rice.js'
import { useT } from '../lib/locale.js'
import { submitContact } from '../lib/submitContact.js'
import { Button } from './ui.jsx'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const label = 'eyebrow'

/**
 * Enquiry form. The enquiry type is preselected from `?enquiry=<value>` (and a
 * product from `?product=<slug>`) so every CTA on the site can deep-link here.
 *
 * Delivery is honest: with VITE_CONTACT_ENDPOINT configured the form posts to
 * it; without one, the visitor is handed a pre-filled email draft instead of a
 * fake "sent" confirmation. See lib/submitContact.js.
 */
export default function ContactForm() {
  const t = useT(formEn, hi.contactForm, 'contactForm')
  const enquiryTypes = useT(enquiryTypesEn, hi.enquiryTypes, 'enquiryTypes')
  const featuredProduct = useT(riceEn, riceHi, 'featuredProduct')
  const [params] = useSearchParams()
  const paramType = normaliseEnquiry(params.get('enquiry'))
  const productParam = params.get('product') || ''
  const productName =
    productParam === 'mokari' ? featuredProduct.name : productBySlug(productParam)?.name

  const [values, setValues] = useState(() => ({
    name: '',
    email: '',
    phone: '',
    organisation: '',
    type: paramType,
    message: productName ? t.productMessage(productName) : '',
  }))
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | done | error
  const [result, setResult] = useState(null)

  // Follow the URL when another CTA on the page changes the enquiry type
  // (state adjusted during render, not in an effect).
  const [seenParam, setSeenParam] = useState(paramType)
  if (seenParam !== paramType) {
    setSeenParam(paramType)
    setValues((v) => ({ ...v, type: paramType }))
  }

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }))

  const validate = () => {
    const next = {}
    if (!values.name.trim()) next.name = t.errors.name
    if (!values.email.trim()) next.email = t.errors.email
    else if (!EMAIL_RE.test(values.email)) next.email = t.errors.emailInvalid
    if (values.message.trim().length < 10) next.message = t.errors.message
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setStatus('submitting')
    try {
      const res = await submitContact({ ...values, type: enquiryLabel(values.type) })
      setResult(res)
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'done') {
    return result?.delivered ? (
      <div role="status">
        <p className="h3">{t.sentTitle}</p>
        <p className="mt-3 text-muted">{t.sentBody(values.email)}</p>
      </div>
    ) : (
      <div role="status">
        <p className="h3">{t.draftTitle}</p>
        <p className="mt-3 text-muted">{t.draftBody}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button href={result?.mailto}>{t.openEmail}</Button>
          <Button href={whatsappUrl} external variant="secondary">{t.whatsappInstead}</Button>
        </div>
      </div>
    )
  }

  const errorProps = (k) => ({
    'aria-invalid': Boolean(errors[k]),
    'aria-describedby': errors[k] ? `cf-${k}-err` : undefined,
  })
  const errorText = (k) =>
    errors[k] && <p id={`cf-${k}-err`} className="mt-1.5 text-base font-medium text-gold">{errors[k]}</p>

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-7" aria-label={t.formLabel}>
      <div>
        <label htmlFor="cf-type" className={label}>{t.type}</label>
        <select id="cf-type" value={values.type} onChange={set('type')} className="field-input">
          {enquiryTypes.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={label}>{t.name}</label>
          <input id="cf-name" type="text" autoComplete="name" value={values.name} onChange={set('name')} className="field-input" {...errorProps('name')} />
          {errorText('name')}
        </div>
        <div>
          <label htmlFor="cf-email" className={label}>{t.email}</label>
          <input id="cf-email" type="email" autoComplete="email" value={values.email} onChange={set('email')} className="field-input" {...errorProps('email')} />
          {errorText('email')}
        </div>
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-phone" className={label}>{t.phone}</label>
          <input id="cf-phone" type="tel" autoComplete="tel" value={values.phone} onChange={set('phone')} className="field-input" />
        </div>
        <div>
          <label htmlFor="cf-org" className={label}>{t.organisation}</label>
          <input id="cf-org" type="text" autoComplete="organization" value={values.organisation} onChange={set('organisation')} className="field-input" />
        </div>
      </div>

      <div>
        <label htmlFor="cf-message" className={label}>{t.message}</label>
        <textarea id="cf-message" rows={4} value={values.message} onChange={set('message')} className="field-input resize-y" {...errorProps('message')} />
        {errorText('message')}
      </div>

      {status === 'error' && (
        <p className="font-medium text-gold" role="alert">{t.failed}</p>
      )}

      <Button type="submit" disabled={status === 'submitting'}>
        {status === 'submitting' ? t.submitting : t.submit}
      </Button>

      <p className="small text-muted">{t.deliveryNote}</p>
    </form>
  )
}
