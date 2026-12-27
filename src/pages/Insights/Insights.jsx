import { useSearchParams } from 'react-router-dom'
import { ArrowRight, Newspaper } from 'lucide-react'
import Seo from '../../seo/Seo'
import { breadcrumbLd } from '../../seo/jsonLd'
import PageHero from '../../components/layout/PageHero'
import Button from '../../components/ui/Button'
import FilterTabs from '../../components/ui/FilterTabs'
import Reveal from '../../components/ui/Reveal'
import ArticleCard from '../../components/cards/ArticleCard'
import CTASection from '../../components/sections/CTASection'
import { articles, insightCategories } from '../../data/insights'

const crumbs = [{ label: 'Home', to: '/' }, { label: 'Insights' }]

export default function Insights() {
  const [params, setParams] = useSearchParams()
  const active = params.get('category') || 'all'
  const sorted = [...articles].sort((a, b) => b.published_at.localeCompare(a.published_at))
  const filtered = active === 'all' ? sorted : sorted.filter((a) => a.category.slug === active)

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
        image="/images/analytics-laptop.webp"
        imageAlt="Analytics dashboard open on a laptop"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button to="/services" size="lg">
            Our Services <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
          <Button to="/contact" variant="ghostLight" size="lg">
            Contact Us
          </Button>
        </div>
      </PageHero>
      <section className="section bg-surface" aria-labelledby="articles-heading">
        <div className="container-x">
          <h2 id="articles-heading" className="sr-only">
            Articles
          </h2>
          <FilterTabs label="Filter articles by category" options={options} value={active} onChange={onChange} />
          <p className="sr-only" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? 'article' : 'articles'} shown
          </p>
          {filtered.length ? (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((a, i) => (
                <Reveal key={a.slug} delay={(i % 3) * 0.05}>
                  <ArticleCard article={a} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <Newspaper className="mx-auto size-10 text-slate-300" aria-hidden="true" />
              <p className="mt-4 font-semibold text-ink">No articles in this category yet</p>
              <p className="text-base font-normal mt-1 text-muted">Check back soon or explore another category.</p>
            </div>
          )}
        </div>
      </section>
      <CTASection />
    </>
  )
}
