import { useSearchParams } from 'react-router-dom'
import { ArrowRight, FolderSearch } from 'lucide-react'
import Seo from '../../seo/Seo'
import { breadcrumbLd } from '../../seo/jsonLd'
import PageHero from '../../components/layout/PageHero'
import Button from '../../components/ui/Button'
import FilterTabs from '../../components/ui/FilterTabs'
import Reveal from '../../components/ui/Reveal'
import WhatsAppButton from '../../components/ui/WhatsAppButton'
import ProjectTile from '../../components/cards/ProjectTile'
import CTASection from '../../components/sections/CTASection'
import { portfolioCategories, projects } from '../../data/portfolio'

const crumbs = [{ label: 'Home', to: '/' }, { label: 'Portfolio' }]

export default function Portfolio() {
  const [params, setParams] = useSearchParams()
  const active = params.get('category') || 'all'
  const list = active === 'all' ? projects : projects.filter((p) => p.category.slug === active)

  const options = [
    { value: 'all', label: 'All Projects', count: projects.length },
    ...portfolioCategories.map((c) => ({ value: c.slug, label: c.name, count: projects.filter((p) => p.category.slug === c.slug).length })),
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
        title="Portfolio"
        description="Explore digital solutions, creative projects and technology implementations by Wandie Global Inc.: websites, software systems, mobile apps, branding, UI/UX and e-commerce."
        jsonLd={breadcrumbLd(crumbs)}
      />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Portfolio"
        title="Our Work. Our Expertise. Our Impact."
        intro="Explore selected digital solutions, creative projects and technology implementations that demonstrate our commitment to quality, innovation and practical problem-solving."
        image="/images/team-laptops.webp"
        imageAlt="Team working with laptops and phones around a shared table"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button to="/request-quote" size="lg">
            Request a Quote <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
          <WhatsAppButton size="lg" label="Discuss on WhatsApp" />
        </div>
      </PageHero>

      <section className="section bg-white" aria-labelledby="portfolio-list">
        <div className="container-x">
          <h2 id="portfolio-list" className="sr-only">
            Projects
          </h2>
          <FilterTabs label="Filter projects by category" options={options} value={active} onChange={onChange} />
          <p className="sr-only" aria-live="polite">
            {list.length} {list.length === 1 ? 'project' : 'projects'} shown
          </p>
          {list.length ? (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((p, i) => (
                <Reveal key={p.slug} delay={(i % 3) * 0.07}>
                  <ProjectTile project={p} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <FolderSearch className="mx-auto size-10 text-slate-300" aria-hidden="true" />
              <p className="mt-4 font-semibold text-ink">No projects in this category yet</p>
              <p className="text-base font-normal mt-1 text-muted">New work is added regularly. Try another category.</p>
            </div>
          )}
        </div>
      </section>

      <CTASection title="Have a project in mind?" />
    </>
  )
}
