import { Building2, CalendarCheck, GraduationCap, Layers } from 'lucide-react'
import Counter from '../ui/Counter'
import Reveal from '../ui/Reveal'
import { stats } from '../../data/company'

const icons = [CalendarCheck, Building2, GraduationCap, Layers]

/** Compact bordered strip (About page). */
function CompactStats() {
  return (
    <section className="relative bg-white py-12 sm:py-16">
      <div className="container-x">
        <dl className="grid grid-cols-2 overflow-hidden rounded-3xl border border-line bg-surface lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.06}
              className={`relative flex flex-col gap-2 p-6 sm:p-10 ${i % 2 === 0 ? 'border-r border-line' : ''} ${i < 2 ? 'border-b border-line lg:border-b-0' : ''} ${i === 1 ? 'lg:border-r' : ''}`}
            >
              <dt className="order-2 text-sm leading-snug font-medium text-muted sm:text-[0.9375rem]">{s.label}</dt>
              <dd className="order-1 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
                <Counter value={s.value} suffix={s.suffix} format={s.format} />
              </dd>
              <span className="absolute top-0 left-6 h-1 w-10 rounded-b-full bg-linear-to-r from-brand-500 to-accent-400 sm:left-10" aria-hidden="true" />
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}

/** Impact band: a full-width brand-blue strip with four company-provided figures in one compact row. */
export default function StatsSection({ compact = false }) {
  if (compact) return <CompactStats />
  return (
    <section
      className="dark-surface relative overflow-hidden bg-linear-to-r from-brand-600 via-brand-500 to-brand-600 py-8 sm:py-10"
      aria-label="Our impact"
    >
      <div className="grid-pattern pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-24 left-1/4 size-72 rounded-full bg-white/15 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-20 -bottom-28 size-72 rounded-full bg-accent-400/30 blur-3xl" aria-hidden="true" />
      <div className="container-x relative">
        <dl className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4 md:gap-0 md:divide-x md:divide-white/20">
          {stats.map((s, i) => {
            const StatIcon = icons[i % icons.length]
            return (
              <Reveal key={s.label} delay={i * 0.07} className="group flex items-start gap-3 max-sm:flex-col max-sm:items-center sm:gap-4 md:max-lg:flex-col md:max-lg:items-center md:max-lg:px-3 md:max-lg:text-center lg:justify-center lg:px-6">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/15 text-white ring-1 ring-white/25 transition-transform duration-300 group-hover:scale-110 sm:size-12">
                  <StatIcon className="size-5 sm:size-6" aria-hidden="true" />
                </span>
                <div className="flex min-w-0 flex-col">
                  <dt className="order-2 text-xs leading-snug font-medium text-blue-50/90 sm:text-sm">{s.label}</dt>
                  <dd className="order-1 font-display text-2xl leading-tight font-extrabold tracking-tight text-white sm:text-4xl">
                    <Counter value={s.value} suffix={s.suffix} format={s.format} />
                  </dd>
                </div>
              </Reveal>
            )
          })}
        </dl>
      </div>
    </section>
  )
}
