import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import SmartImage from '../ui/SmartImage'
import { projects } from '../../data/portfolio'

function ProjectTile({ project }) {
  return (
    <article className="group relative overflow-hidden rounded-3xl bg-navy-900 shadow-soft ring-1 ring-line transition-shadow duration-300 hover:shadow-lift">
      <SmartImage
        src={project.image}
        alt={project.imageAlt}
        ratio="aspect-4/3"
        imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-linear-to-t from-navy-950/90 via-navy-950/30 to-transparent" aria-hidden="true" />
      <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-600 shadow-soft backdrop-blur">
        {project.category.name}
      </span>
      <span
        className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-white text-navy-900 opacity-0 shadow-lift transition-all duration-300 group-hover:rotate-45 group-hover:opacity-100 max-lg:opacity-100 max-lg:group-hover:rotate-0"
        aria-hidden="true"
      >
        <ArrowUpRight className="size-5" />
      </span>
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <h3 className="text-lg leading-snug font-bold text-white sm:text-xl">
          <Link to={`/portfolio/${project.slug}`} className="after:absolute after:inset-0">
            {project.title}
          </Link>
        </h3>
        {project.isDemo && <p className="mt-1 text-xs font-medium text-slate-300">Concept project</p>}
      </div>
    </article>
  )
}

export default function FeaturedProjects() {
  // Featured first, then the rest, filling two rows of three.
  const shown = [...projects].sort((a, b) => Number(b.is_featured) - Number(a.is_featured)).slice(0, 6)
  return (
    <section className="section bg-white" aria-labelledby="projects-heading">
      <div className="container-x">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div id="projects-heading">
            <SectionHeading align="left" eyebrow="Featured work" title="Turning Ideas Into Digital Reality." />
          </div>
          <Reveal className="shrink-0">
            <Button to="/portfolio" variant="secondary">
              View All Projects <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </Reveal>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.07}>
              <ProjectTile project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
