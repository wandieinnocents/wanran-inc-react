import { useParams } from 'react-router-dom'
import { ArrowRight, Check, Layers, Lightbulb, ListChecks, Puzzle } from 'lucide-react'
import Seo from '../../seo/Seo'
import { breadcrumbLd } from '../../seo/jsonLd'
import PageHero from '../../components/layout/PageHero'
import Button from '../../components/ui/Button'
import Notice, { Tag } from '../../components/ui/Notice'
import Reveal from '../../components/ui/Reveal'
import SmartImage from '../../components/ui/SmartImage'
import SectionHeading from '../../components/ui/SectionHeading'
import ProjectCard from '../../components/cards/ProjectCard'
import CTASection from '../../components/sections/CTASection'
import NotFound from '../NotFound'
import { getProject, projects } from '../../data/portfolio'

function Block({ icon: IconCmp, title, children }) {
  return (
    <Reveal className="rounded-2xl border border-line bg-white p-7">
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-500">
          <IconCmp className="size-5" aria-hidden="true" />
        </span>
        <h2 className="text-xl font-bold text-ink">{title}</h2>
      </div>
      <div className="mt-4 leading-relaxed text-muted">{children}</div>
    </Reveal>
  )
}

export default function ProjectDetails() {
  const { slug } = useParams()
  const project = getProject(slug)
  if (!project) return <NotFound />

  const crumbs = [{ label: 'Home', to: '/' }, { label: 'Portfolio', to: '/portfolio' }, { label: project.title }]
  const related = projects.filter((p) => p.slug !== project.slug && p.category.slug === project.category.slug)
  const relatedList = (related.length ? related : projects.filter((p) => p.slug !== project.slug)).slice(0, 3)

  return (
    <>
      <Seo title={project.title} description={project.summary} image={project.image} jsonLd={breadcrumbLd(crumbs)} />
      <PageHero breadcrumbs={crumbs} eyebrow={project.category.name} title={project.title} intro={project.summary} image={project.image} imageAlt={project.imageAlt}>
        <div className="flex flex-wrap gap-2">
          <Tag tone="white">{project.category.name}</Tag>
          {project.isDemo && <Tag>Demonstration project</Tag>}
        </div>
      </PageHero>

      <section className="section bg-surface">
        <div className="container-x">
          {project.isDemo && (
            <Notice className="mb-10">
              This is a demonstration project created to illustrate our approach and capabilities. It does not describe a specific client engagement, and no client outcomes are claimed.
            </Notice>
          )}
          <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
            <div className="space-y-6">
              <Block icon={Layers} title="Project overview">
                <p>{project.overview}</p>
              </Block>
              <Block icon={ListChecks} title="Client requirements">
                <ul className="space-y-2.5">
                  {project.requirements.map((r) => (
                    <li key={r} className="flex items-start gap-3">
                      <Check className="mt-1 size-4 shrink-0 text-brand-500" aria-hidden="true" />
                      {r}
                    </li>
                  ))}
                </ul>
              </Block>
              <Block icon={Puzzle} title="Challenges">
                <p>{project.challenges}</p>
              </Block>
              <Block icon={Lightbulb} title="Our solution">
                <p>{project.solution}</p>
              </Block>

              <Reveal>
                <h2 className="mt-4 text-xl font-bold text-ink">Screenshots</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {project.gallery.map((src, i) => (
                    <SmartImage key={src} src={src} alt={`${project.title}: illustrative image ${i + 1}`} className="rounded-2xl" />
                  ))}
                </div>
                {project.isDemo && <p className="mt-3 text-sm text-muted">Illustrative imagery. Actual project screenshots will be added with verified case studies.</p>}
              </Reveal>

              <Block icon={Check} title="Outcomes">
                {project.outcomes?.length ? (
                  <ul className="space-y-2">
                    {project.outcomes.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                ) : (
                  <p>Verified outcomes will be published once confirmed with the client.</p>
                )}
              </Block>
            </div>

            <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-2xl bg-white p-7 ring-1 ring-line">
                <h2 className="text-sm font-semibold tracking-wider text-muted uppercase">Project details</h2>
                <dl className="mt-5 space-y-4 text-sm">
                  <div>
                    <dt className="text-muted">Category</dt>
                    <dd className="mt-0.5 font-semibold text-ink">{project.category.name}</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Type</dt>
                    <dd className="mt-0.5 font-semibold text-ink">{project.isDemo ? 'Demonstration concept' : 'Client project'}</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Technologies used</dt>
                    <dd className="mt-2 flex flex-wrap gap-1.5">
                      {project.technologies.map((t) => (
                        <span key={t} className="rounded-full bg-surface px-3 py-1 text-xs font-semibold text-ink ring-1 ring-line">
                          {t}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>
              </div>
              <div className="dark-surface rounded-2xl bg-navy-900 p-7 text-white">
                <p className="font-display text-lg font-bold">Need something similar?</p>
                <p className="mt-2 text-sm text-slate-300">Tell us about your project and we&apos;ll recommend the right approach.</p>
                <Button to="/request-quote" size="sm" className="mt-5 w-full">
                  Request a Quote <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="related-projects">
        <div className="container-x">
          <div id="related-projects">
            <SectionHeading align="left" eyebrow="More work" title="Related projects" />
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedList.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  )
}
