import { Link } from 'react-router-dom'
import { ArrowRight, Clock3 } from 'lucide-react'
import SmartImage from '../ui/SmartImage'
import { formatDate, readingTime } from '../../utils/format'

/** Dark blog card. The photo is shown as is, with no overlay. */
export default function ArticleCard({ article }) {
  return (
    <article className="dark-surface group relative flex h-full flex-col overflow-hidden rounded-3xl bg-navy-900 ring-1 ring-navy-800 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift hover:ring-brand-400/60">
      <div className="relative">
        <SmartImage src={article.featured_image} alt={article.imageAlt} ratio="aspect-16/10" className="bg-navy-800" imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
        <span className="absolute top-5 left-5 rounded-full bg-navy-950/75 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/20 backdrop-blur">{article.category.name}</span>
      </div>
      <div className="flex flex-1 flex-col p-7 pt-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-400 max-sm:justify-center">
          <time dateTime={article.published_at}>{formatDate(article.published_at)}</time>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <Clock3 className="size-3.5" aria-hidden="true" /> {readingTime(article.content)} min read
          </span>
        </div>
        <h3 className="mt-3 text-xl leading-snug font-bold text-white transition-colors group-hover:text-accent-300">{article.title}</h3>
        <p className="text-base font-normal mt-3 line-clamp-3 leading-relaxed text-slate-300">{article.excerpt}</p>
        <div className="mt-auto pt-6">
          <div className="flex items-center justify-between max-sm:justify-center max-sm:gap-4 border-t border-white/10 pt-5">
            <Link to={`/insights/${article.slug}`} className="text-sm font-semibold text-white after:absolute after:inset-0 after:rounded-3xl">
              Read Article<span className="sr-only">: {article.title}</span>
              {article.isDraft && <span className="ml-3 text-xs font-medium text-slate-400">Draft</span>}
            </Link>
            <span className="grid size-10 place-items-center rounded-full bg-white/10 text-white transition-colors duration-300 group-hover:bg-brand-500" aria-hidden="true">
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}
