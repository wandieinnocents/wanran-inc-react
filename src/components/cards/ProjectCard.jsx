import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import SmartImage from '../ui/SmartImage'

export default function ProjectCard({ project, large = false }) {
  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative overflow-hidden rounded-3xl ring-1 ring-line">
        <SmartImage
          src={project.image}
          alt={project.imageAlt}
          ratio={large ? 'aspect-16/10' : 'aspect-4/3'}
          imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-linear-to-t from-navy-900/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
        <span
          className="absolute right-4 bottom-4 grid size-11 translate-y-2 place-items-center rounded-full bg-white text-navy-900 opacity-0 shadow-lift transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
          aria-hidden="true"
        >
          <ArrowUpRight className="size-5" />
        </span>
      </div>
      <div className="flex flex-1 flex-col px-1 pt-5">
        <p className="flex flex-wrap items-center gap-x-2 text-sm max-sm:justify-center">
          <span className="font-semibold text-ink">{project.category.name}</span>
          {project.isDemo && (
            <>
              <span className="text-slate-300" aria-hidden="true">/</span>
              <span className="text-muted">Concept project</span>
            </>
          )}
        </p>
        <h3 className={`mt-2 font-bold text-ink transition-colors group-hover:text-brand-500 ${large ? 'text-2xl' : 'text-xl'}`}>
          <Link to={`/portfolio/${project.slug}`} className="after:absolute after:inset-0">
            {project.title}
          </Link>
        </h3>
        <p className="text-base font-normal mt-2 leading-relaxed text-muted">{project.summary}</p>
      </div>
    </article>
  )
}
