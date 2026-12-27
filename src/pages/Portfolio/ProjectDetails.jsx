import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import Seo from '../../seo/Seo'
import { breadcrumbLd } from '../../seo/jsonLd'
import Breadcrumbs from '../../components/layout/Breadcrumbs'
import Button from '../../components/ui/Button'
import Reveal from '../../components/ui/Reveal'
import SmartImage from '../../components/ui/SmartImage'
import ProjectGallery from '../../components/sections/ProjectGallery'
import CTASection from '../../components/sections/CTASection'
import NotFound from '../NotFound'
import { getProject } from '../../data/portfolio'

/** Dark project header (title, description, category, technologies) with the main image overlapping its lower edge. */
export default function ProjectDetails() {
  const { slug } = useParams()
  const project = getProject(slug)
  if (!project) return <NotFound />

  const crumbs = [{ label: 'Home', to: '/' }, { label: 'Portfolio', to: '/portfolio' }, { label: project.title }]

  return (
    <>
      <Seo title={project.title} description={project.summary} image={project.image} jsonLd={breadcrumbLd(crumbs)} />

      <article className="bg-white pb-14 lg:pb-20">
        <header className="dark-surface relative overflow-hidden bg-navy-900 pt-28 pb-40 sm:pb-56 lg:pt-32 lg:pb-72">
          <div className="grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" aria-hidden="true" />
          <div className="pointer-events-none absolute -top-40 right-[-10%] size-[560px] rounded-full bg-brand-500/25 blur-[130px]" aria-hidden="true" />

          <div className="container-x relative">
            <Breadcrumbs items={crumbs} />
            <div className="mt-8 grid gap-5 lg:mt-10 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
              <h1 className="text-3xl leading-[1.12] font-extrabold text-white sm:text-4xl lg:text-5xl">{project.title}</h1>
              <p className="text-base font-normal max-w-2xl leading-relaxed text-slate-300 lg:pb-1">{project.summary}</p>
            </div>

            <dl className="mt-8 grid gap-6 border-t border-white/15 pt-6 sm:grid-cols-[auto_1fr] sm:gap-16 lg:mt-10">
              <div>
                <dt className="text-sm text-slate-400">Category</dt>
                <dd className="mt-2.5">
                  <Link to={`/portfolio?category=${project.category.slug}`} className="font-semibold text-white underline-offset-4 hover:text-accent-300 hover:underline">
                    {project.category.name}
                  </Link>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-slate-400">Technologies used</dt>
                <dd className="mt-2">
                  <ul className="flex flex-wrap gap-2 max-sm:justify-center">
                    {project.technologies.map((t) => (
                      <li key={t} className="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-white ring-1 ring-white/15">
                        {t}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </div>
        </header>

        <div className="container-x relative -mt-28 sm:-mt-40 lg:-mt-56">
          <SmartImage src={project.image} alt={project.imageAlt} ratio="aspect-4/3 sm:aspect-2/1" priority className="rounded-3xl shadow-lift ring-1 ring-black/5" />

          <Reveal className="mt-10 rounded-3xl bg-linear-to-br from-brand-50 to-surface p-7 ring-1 ring-brand-100 sm:p-10 lg:mt-14 lg:p-12">
            <div className="mx-auto max-w-4xl text-center">
              <h2 className="text-2xl font-bold text-ink sm:text-3xl">About the project</h2>
              <hr className="my-6 border-brand-500/20 lg:my-8" />
              <p className="text-base font-normal leading-relaxed whitespace-pre-line text-ink">{project.overview}</p>
              <hr className="my-6 border-brand-500/20 lg:my-8" />
              <Button to="/request-quote">
                Start a similar project <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>

          {project.outcomes?.length > 0 && (
            <Reveal className="mt-12 grid gap-4 md:grid-cols-[1fr_2fr] md:gap-10">
              <h2 className="text-2xl font-bold text-ink sm:text-3xl">Outcomes</h2>
              <ul className="space-y-3 text-lg text-ink">
                {project.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-3 text-left">
                    <Check className="mt-1 size-5 shrink-0 text-brand-500" aria-hidden="true" />
                    {o}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </article>

      {project.gallery?.length > 0 && <ProjectGallery key={project.slug} images={project.gallery} title={project.title} />}

      <CTASection />
    </>
  )
}
