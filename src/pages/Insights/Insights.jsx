import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, Clock3, Newspaper } from 'lucide-react'
import Seo from '../../seo/Seo'
import { breadcrumbLd } from '../../seo/jsonLd'
import PageHero from '../../components/layout/PageHero'
import FilterTabs from '../../components/ui/FilterTabs'
import Notice, { Tag } from '../../components/ui/Notice'
import Reveal from '../../components/ui/Reveal'
import SmartImage from '../../components/ui/SmartImage'
import ArticleCard from '../../components/cards/ArticleCard'
import CTASection from '../../components/sections/CTASection'
import { articles, insightCategories } from '../../data/insights'
import { formatDate, readingTime } from '../../utils/format'

const crumbs = [{ label: 'Home', to: '/' }, { label: 'Insights' }]

function FeaturedArticle({ article }) {
  return (
    <Reveal>
      <article className="group relative grid overflow-hidden rounded-3xl bg-white ring-1 ring-line transition-shadow hover:shadow-lift lg:grid-cols-2">
        <SmartImage src={article.featured_image} alt={article.imageAlt} ratio="aspect-16/10 lg:aspect-auto lg:h-full" priority imgClassName="transition-transform duration-700 group-hover:scale-105" />
        <div className="flex flex-col justify-center p-7 sm:p-10">
          <div className="flex flex-wrap items-center gap-2">
            <Tag tone="blue">Latest</Tag>
            {article.isDraft && <Tag>Draft article</Tag>}
          </div>
          <p className="mt-5 text-sm font-semibold text-brand-500">{article.category.name}</p>
          <h2 className="mt-2 text-2xl leading-tight font-bold text-ink sm:text-3xl">{article.title}</h2>
          <p className="mt-4 leading-relaxed text-muted">{article.excerpt}</p>
          <div className="mt-5 flex items-center gap-3 text-sm text-muted">
            <time dateTime={article.published_at}>{formatDate(article.published_at)}</time>
            <span aria-hidden="true">•</span>
            <span className="inline-flex items-center gap-1">
              <Clock3 className="size-4" aria-hidden="true" /> {readingTime(article.content)} min read
            </span>
          </div>
          <Link to={`/insights/${article.slug}`} className="mt-7 inline-flex items-center gap-2 font-semibold text-brand-500 after:absolute after:inset-0 hover:text-brand-600">
            Read Article<span className="sr-only">: {article.title}</span> <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </Reveal>
  )
}

export default function Insights() {
  const [params, setParams] = useSearchParams()
  const active = params.get('category') || 'all'
  const sorted = [...articles].sort((a, b) => b.published_at.localeCompare(a.published_at))
  const filtered = active === 'all' ? sorted : sorted.filter((a) => a.category.slug === active)
  const [featured, ...rest] = active === 'all' ? filtered : [null, ...filtered]

  const options = [
    { value: 'all', label: 'All' },
    ...insightCategories.map((c) => ({ value: c.slug, label: c.name })),
  ]
  const onChange = (v) => {
    const next = new URLSearchParams(params)
    if (v === 'all') next.delete('category')
    else next.set('category', v)
    setParams(next, { replace: true, preventScrollReset: true })
  }

  return (
    <>
      <Seo
        title="Insights"
        description="Practical insights and perspectives on technology, software development, digital transformation, website development, design and technology training from Wandie Global Inc."
        jsonLd={breadcrumbLd(crumbs)}
      />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Insights"
        title="Ideas, Insights & Technology Trends."
        intro="Discover practical insights, ideas and perspectives on technology, software development, digital transformation and innovation."
      />
      <section className="section bg-surface" aria-label="Articles">
        <div className="container-x">
          {articles.some((a) => a.isDraft) && (
            <Notice className="mb-8">Articles marked “Draft article” are sample content shown for layout purposes. Genuine articles will replace them.</Notice>
          )}
          <FilterTabs label="Filter articles by category" options={options} value={active} onChange={onChange} />
          <p className="sr-only" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? 'article' : 'articles'} shown
          </p>
          {featured && (
            <div className="mt-10">
              <FeaturedArticle article={featured} />
            </div>
          )}
          {rest.length ? (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((a, i) => (
                <Reveal key={a.slug} delay={(i % 3) * 0.05}>
                  <ArticleCard article={a} />
                </Reveal>
              ))}
            </div>
          ) : (
            !featured && (
              <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                <Newspaper className="mx-auto size-10 text-slate-300" aria-hidden="true" />
                <p className="mt-4 font-semibold text-ink">No articles in this category yet</p>
                <p className="mt-1 text-sm text-muted">Check back soon or explore another category.</p>
              </div>
            )
          )}
        </div>
      </section>
      <CTASection />
    </>
  )
}
