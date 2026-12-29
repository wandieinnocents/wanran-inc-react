import { ArrowUpRight, Lightbulb } from 'lucide-react'
import SmartImage from '../ui/SmartImage'

/** One innovation with its status, description and an optional link. */
export default function InnovationCard({ item }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-line">
      {item.image ? (
        <SmartImage src={item.image} alt={item.title} ratio="aspect-4/3" />
      ) : (
        <div className="grid aspect-4/3 place-items-center bg-surface">
          <Lightbulb className="size-12 text-slate-300" aria-hidden="true" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        {item.status && (
          <p>
            <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-ink ring-1 ring-brand-100">{item.status}</span>
          </p>
        )}
        <h3 className="mt-3 text-xl leading-snug font-bold text-ink">{item.title}</h3>
        <p className="mt-2 text-base leading-relaxed font-normal text-ink">{item.description}</p>
        {item.link && (
          <p className="mt-auto pt-5">
            <a href={item.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline underline-offset-4 hover:text-brand-500">
              See it live<span className="sr-only">: {item.title} (opens in a new tab)</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </p>
        )}
      </div>
    </article>
  )
}
