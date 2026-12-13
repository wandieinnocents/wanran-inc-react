import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Icon from '../ui/Icon'
import { servicePath } from '../../data/services'

const themes = {
  light: {
    card: 'bg-white ring-line hover:shadow-lift hover:ring-brand-100',
    icon: 'bg-navy-900 text-accent-400 shadow-[0_12px_24px_-12px_rgb(11_22_48/0.6)] group-hover:bg-brand-500 group-hover:text-white',
    arrow: 'text-slate-400 ring-line group-hover:bg-navy-900 group-hover:text-white group-hover:ring-navy-900',
    title: 'text-ink',
    text: 'text-muted',
    divider: 'border-line',
    link: 'text-ink group-hover:text-brand-500',
  },
  dark: {
    card: 'bg-white/[0.03] ring-white/10 backdrop-blur-sm hover:bg-white/[0.06] hover:ring-brand-400/50 hover:shadow-[0_30px_60px_-30px_rgb(37_99_235/0.6)]',
    icon: 'bg-linear-to-br from-brand-500 to-accent-400 text-white shadow-[0_12px_28px_-10px_rgb(37_99_235/0.8)] group-hover:scale-110 group-hover:-rotate-3',
    arrow: 'text-slate-400 ring-white/15 group-hover:bg-white group-hover:text-navy-900 group-hover:ring-white',
    title: 'text-white',
    text: 'text-slate-400',
    divider: 'border-white/10',
    link: 'text-accent-300 group-hover:text-white',
  },
}

export default function ServiceCard({ service, dark = false }) {
  const t = themes[dark ? 'dark' : 'light']
  return (
    <article className={`group relative flex h-full flex-col overflow-hidden rounded-3xl p-7 ring-1 transition-all duration-300 hover:-translate-y-1 sm:p-8 ${t.card}`}>
      {/* Accent line revealed on hover */}
      <span
        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-linear-to-r from-brand-500 to-accent-400 transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />
      {dark && (
        <span
          className="pointer-events-none absolute -top-16 -right-16 size-40 rounded-full bg-brand-500/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
          aria-hidden="true"
        />
      )}
      <div className="relative flex items-start justify-between gap-4">
        <span className={`grid size-14 place-items-center rounded-2xl transition-all duration-300 ${t.icon}`}>
          <Icon name={service.icon} className="size-6" />
        </span>
        <span className={`grid size-10 place-items-center rounded-full ring-1 transition-all duration-300 ${t.arrow}`} aria-hidden="true">
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
        </span>
      </div>
      <h3 className={`relative mt-7 text-xl leading-snug font-bold ${t.title}`}>{service.title}</h3>
      <p className={`relative mt-3 flex-1 leading-relaxed ${t.text}`}>{service.summary}</p>
      <div className={`mt-6 border-t pt-5 ${t.divider}`}>
        <Link
          to={servicePath(service.slug)}
          className={`text-sm font-semibold transition-colors after:absolute after:inset-0 after:rounded-3xl ${t.link}`}
        >
          Learn More<span className="sr-only"> about {service.title}</span>
        </Link>
      </div>
    </article>
  )
}
