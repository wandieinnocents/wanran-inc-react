import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import Seo from '../../seo/Seo'
import { breadcrumbLd } from '../../seo/jsonLd'
import PageHero from '../../components/layout/PageHero'
import Button from '../../components/ui/Button'
import Icon from '../../components/ui/Icon'
import Reveal from '../../components/ui/Reveal'
import ProcessTimeline from '../../components/sections/ProcessTimeline'
import CTASection from '../../components/sections/CTASection'
import { services, servicePath } from '../../data/services'

const crumbs = [{ label: 'Home', to: '/' }, { label: 'Services' }]

export default function Services() {
  return (
    <>
      <Seo
        title="Services"
        description="Explore Wandie Global Inc. services: website design and development, custom software, mobile apps, UI/UX design, branding, e-commerce, hosting, ICT consultancy and technical training."
        jsonLd={breadcrumbLd(crumbs)}
      />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Our services"
        title="Comprehensive Digital Solutions for a Connected World."
        intro="From developing powerful software systems to creating memorable digital experiences, we provide the technology and creative expertise businesses need to thrive."
      >
        <ul className="flex flex-wrap gap-2">
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                to={servicePath(s.slug)}
                className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3.5 py-2 text-sm text-slate-200 ring-1 ring-white/10 transition-colors hover:bg-white/10 hover:text-white"
              >
                <Icon name={s.icon} className="size-4 text-accent-400" />
                {s.shortTitle}
              </Link>
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="section bg-white" aria-labelledby="all-services">
        <div className="container-x">
          <h2 id="all-services" className="sr-only">
            All services
          </h2>
          <div className="space-y-6">
            {services.map((s, i) => (
              <Reveal key={s.slug}>
                <article className="group grid overflow-hidden rounded-3xl border border-line bg-white transition-shadow hover:shadow-lift lg:grid-cols-[0.9fr_1.1fr]">
                  <div className={`relative min-h-60 overflow-hidden ${i % 2 ? 'lg:order-2' : ''}`}>
                    <img src={s.image} alt={s.imageAlt} loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-linear-to-tr from-navy-900/60 to-transparent" aria-hidden="true" />
                    <span className="absolute top-5 left-5 grid size-12 place-items-center rounded-xl bg-white/95 text-brand-500 shadow-soft">
                      <Icon name={s.icon} className="size-6" />
                    </span>
                    <span className="absolute bottom-4 left-5 font-display text-6xl font-extrabold text-white/25" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="p-7 sm:p-10">
                    <h3 className="text-2xl font-bold text-ink">{s.title}</h3>
                    <p className="mt-2 font-medium text-brand-500">{s.headline}</p>
                    <p className="mt-4 leading-relaxed text-muted">{s.summary}</p>
                    <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                      {s.offers.slice(0, 6).map((o) => (
                        <li key={o} className="flex items-start gap-2.5 text-[0.9375rem] text-slate-700">
                          <Check className="mt-1 size-4 shrink-0 text-brand-500" aria-hidden="true" />
                          {o}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <Button to={servicePath(s.slug)} size="sm">
                        Explore service<span className="sr-only">: {s.title}</span> <ArrowUpRight className="size-4" aria-hidden="true" />
                      </Button>
                      <Link to={`/request-quote?service=${s.slug}`} className="text-sm font-semibold text-ink hover:text-brand-500">
                        Request a quote <ArrowRight className="inline size-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProcessTimeline />

      <CTASection
        title="Not sure where to start?"
        text="Tell us about your goals and challenges. Our team will recommend the services and approach that make the most sense for your organisation."
      />
    </>
  )
}
