import { useId, useState } from 'react'
import { Button, TextLink } from './ui.jsx'
import { rice as riceEn, riceCopy as riceCopyEn } from '../data/rice.js'
import { packs as packsHi, riceCopy as riceCopyHi } from '../i18n/hi/rice.js'
import { useT } from '../lib/locale.js'
import { whatsappLink } from '../lib/whatsapp.js'

/**
 * Pack size choice and a WhatsApp pre-order with that pack in the message.
 * Radio buttons, so it works with a keyboard and a screen reader. `interestTo`
 * adds a quieter link to the enquiry form.
 */
export default function RicePreorder({ interestTo, className = '' }) {
  const id = useId()
  const rice = useT(riceEn, { packs: packsHi }, 'rice')
  const riceCopy = useT(riceCopyEn, riceCopyHi, 'riceCopy')
  const [packId, setPackId] = useState(rice.defaultPack)
  const pack = rice.packs.find((p) => p.id === packId)
  return (
    <div className={className}>
      <fieldset>
        <legend className="eyebrow">{riceCopy.packLegend}</legend>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {rice.packs.map((p) => (
            <label key={p.id} htmlFor={`${id}-${p.id}`} className="pack-option">
              <input id={`${id}-${p.id}`} type="radio" name={id} value={p.id} checked={p.id === packId} onChange={() => setPackId(p.id)} />
              <span>{p.label}{p.price ? ` · ${riceCopy.price(p)}` : ''}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button href={whatsappLink(riceCopy.message(pack))} external aria-label={riceCopy.preorderLabel(pack)}>{riceCopy.preorder}</Button>
        {interestTo && <TextLink to={interestTo} arrow>{riceCopy.interest}</TextLink>}
      </div>
      <p className="small mt-3 text-muted">{riceCopy.note}</p>
    </div>
  )
}
