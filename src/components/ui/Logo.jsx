import { Link } from 'react-router-dom'
import { company } from '../../data/company'

/**
 * Temporary typographic brand mark for WANDIE GLOBAL INC.
 * To use the official logo, replace the contents of this component with
 * <img src="/images/brand/logo.svg" alt="WANDIE GLOBAL INC." className="h-9 w-auto" />.
 */
export default function Logo({ dark = false, className = '', onClick }) {
  return (
    <Link to="/" onClick={onClick} className={`group inline-flex items-center gap-3 ${className}`} aria-label={`${company.name}: home`}>
      <span className="relative grid size-10 shrink-0 place-items-center rounded-xl bg-navy-900 ring-1 ring-white/10 transition-transform duration-300 group-hover:rotate-[-4deg]">
        <svg viewBox="0 0 64 64" className="size-7" aria-hidden="true">
          <defs>
            <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#3B82F6" />
              <stop offset="1" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <path d="M11 18l10 29 11-21 11 21 10-29" fill="none" stroke="url(#logo-g)" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className={`font-display whitespace-nowrap text-[1.05rem] leading-none font-extrabold tracking-[0.08em] ${dark ? 'text-white' : 'text-navy-900'}`}>
        WANDIE GLOBAL
      </span>
    </Link>
  )
}
