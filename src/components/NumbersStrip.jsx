import { numbers } from '../data/numbers.js'
import { proofCopy } from '../data/proof.js'

/** Home numbers strip. Renders nothing until data/numbers.js has an entry. */
export default function NumbersStrip() {
  if (!numbers.length) return null
  return (
    <section aria-labelledby="numbers-title" className="border-y border-line bg-paper-2">
      <div className="shell py-10">
        <h2 id="numbers-title" className="sr-only">{proofCopy.numbers.title}</h2>
        <dl className="grid grid-cols-2 gap-x-8 gap-y-6 lg:grid-cols-4">
          {numbers.map((n) => (
            <div key={n.label}>
              <dt className="sr-only">{n.label}</dt>
              <dd className="font-display text-[clamp(36px,5vw,64px)] leading-none text-ink">{n.value}</dd>
              <dd className="mt-2 text-ink">{n.label}</dd>
              {n.source && <dd className="small mt-1 text-muted">{n.source}</dd>}
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
