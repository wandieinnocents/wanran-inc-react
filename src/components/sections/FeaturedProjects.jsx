import { ArrowRight } from 'lucide-react'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import ProjectTile from '../cards/ProjectTile'
import { projects } from '../../data/portfolio'

export default function FeaturedProjects() {
  // Featured first, then the rest, filling two rows of three.
  const shown = [...projects].sort((a, b) => Number(b.is_featured) - Number(a.is_featured)).slice(0, 6)
  return (
    <section className="section bg-white" aria-labelledby="projects-heading">
      <div className="container-x">
        <div className="flex flex-col gap-5 max-sm:items-center sm:flex-row sm:items-end sm:justify-between">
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
