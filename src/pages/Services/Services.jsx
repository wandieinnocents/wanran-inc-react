import { ArrowRight } from 'lucide-react'
import Seo from '../../seo/Seo'
import { breadcrumbLd } from '../../seo/jsonLd'
import PageHero from '../../components/layout/PageHero'
import Button from '../../components/ui/Button'
import Reveal from '../../components/ui/Reveal'
import ServiceCard from '../../components/cards/ServiceCard'
import ProcessTimeline from '../../components/sections/ProcessTimeline'
import CTASection from '../../components/sections/CTASection'
import { services } from '../../data/services'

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
        title="Comprehensive Digital Solutions for a Connected World."
        intro="From developing powerful software systems to creating memorable digital experiences, we provide the technology and creative expertise businesses need to thrive."
        image="/images/office-team.webp"
        imageAlt="Development team collaborating at workstations in a modern office"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button to="/request-quote" size="lg">
            Request a Quote <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
          <Button to="/contact" variant="ghostLight" size="lg">
            Contact Us
          </Button>
        </div>
      </PageHero>

      {/* Same dark card grid as the homepage services section */}
      <section className="section dark-surface relative overflow-hidden border-t border-white/10 bg-navy-900" aria-labelledby="all-services">
        <div className="grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" aria-hidden="true" />
        <div className="pointer-events-none absolute top-1/3 -right-32 size-96 rounded-full bg-brand-500/20 blur-[120px]" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-40 -left-32 size-96 rounded-full bg-accent-400/10 blur-[120px]" aria-hidden="true" />
        <div className="container-x relative">
          <h2 id="all-services" className="sr-only">
            All services
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 0.06} className="sm:max-lg:last:odd:col-span-2">
                <ServiceCard service={s} dark />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="border-t border-white/10 bg-navy-900">
        <ProcessTimeline />
      </div>

      <CTASection
        title="Not sure where to start?"
        text="Tell us about your goals and challenges. Our team will recommend the services and approach that make the most sense for your organisation."
      />
    </>
  )
}
