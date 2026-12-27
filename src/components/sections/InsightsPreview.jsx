import { ArrowRight } from 'lucide-react'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import ArticleCard from '../cards/ArticleCard'
import { articles } from '../../data/insights'

export default function InsightsPreview() {
  const latest = [...articles].sort((a, b) => b.published_at.localeCompare(a.published_at)).slice(0, 3)
  return (
    <section className="section bg-white" aria-labelledby="insights-heading">
      <div className="container-x">
        <div className="flex flex-col gap-6 max-sm:items-center lg:flex-row lg:items-end lg:justify-between">
          <div id="insights-heading">
            <SectionHeading
              align="left"
              eyebrow="Insights"
              title="Ideas, Insights & Technology Trends."
              intro="Practical perspectives on software development, business technology, digital transformation and design."
            />
          </div>
          <Reveal className="shrink-0">
            <Button to="/insights" variant="secondary">
              All Insights <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latest.map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.06}>
              <ArticleCard article={a} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
