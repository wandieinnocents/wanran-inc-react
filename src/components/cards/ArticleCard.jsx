import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SmartImage from '../ui/SmartImage'
import { formatDate, readingTime } from '../../utils/format'

export default function ArticleCard({ article }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <SmartImage src={article.featured_image} alt={article.imageAlt} ratio="aspect-16/10" imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
      <div className="flex flex-1 flex-col p-7">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-muted">
          <span className="rounded-full bg-brand-50 px-2.5 py-1 font-semibold text-brand-600">{article.category.name}</span>
          <time dateTime={article.published_at} className="ml-1">
            {formatDate(article.published_at)}
          </time>
          <span aria-hidden="true">·</span>
          <span>{readingTime(article.content)} min read</span>
        </div>
        <h3 className="mt-4 text-xl leading-snug font-bold text-ink transition-colors group-hover:text-brand-500">{article.title}</h3>
        <p className="mt-3 line-clamp-3 flex-1 leading-relaxed text-muted">{article.excerpt}</p>
        <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
          <Link to={`/insights/${article.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-ink after:absolute after:inset-0 group-hover:text-brand-500">
            Read Article<span className="sr-only">: {article.title}</span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          {article.isDraft && <span className="text-xs font-medium text-slate-400">Draft</span>}
        </div>
      </div>
    </article>
  )
}
