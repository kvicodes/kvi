import { Link } from 'react-router-dom'
import { company } from '../data/company.js'

/**
 * The existing KVI mark (three ascending bars), recoloured for Field Journal,
 * with the name set in Fraunces.
 */
export default function Logo({ onClick, className = '' }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label={`${company.name}, home`}
      className={`inline-flex min-h-[44px] items-center gap-2.5 ${className}`}
    >
      <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-end justify-center gap-[3px] rounded-full bg-forest pb-[9px]">
        <span className="h-[7px] w-[3px] bg-paper/60" />
        <span className="h-[12px] w-[3px] bg-paper/85" />
        <span className="h-[17px] w-[3px] bg-gold-light" />
      </span>
      <span className="font-serif text-[17px] font-medium leading-none tracking-[-0.01em] text-ink sm:text-[19px]">
        {company.name}
      </span>
    </Link>
  )
}
