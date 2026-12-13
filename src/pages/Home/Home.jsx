import { ArrowRight } from 'lucide-react'
import Seo from '../../seo/Seo'
import { organizationLd } from '../../seo/jsonLd'
import Button from '../../components/ui/Button'
import Reveal from '../../components/ui/Reveal'
import SectionHeading from '../../components/ui/SectionHeading'
import HomeHero from '../../components/sections/HomeHero'
import ServiceCard from '../../components/cards/ServiceCard'
import WhyChooseUs from '../../components/sections/WhyChooseUs'
import StatsSection from '../../components/sections/StatsSection'
import ProcessTimeline from '../../components/sections/ProcessTimeline'
import FeaturedProjects from '../../components/sections/FeaturedProjects'
import TestimonialsSection from '../../components/sections/TestimonialsSection'
import CTASection from '../../components/sections/CTASection'
import { services } from '../../data/services'

function Introduction() {
  return (
    <section className="section bg-white" aria-labelledby="intro-heading">
      <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-stretch lg:gap-16">
        {/* Image stretches to the height of the copy on desktop */}
        <Reveal className="relative order-2 min-h-[280px] sm:min-h-[380px] lg:order-1 lg:min-h-0">
          <div className="absolute -inset-3 rounded-[2rem] bg-linear-to-br from-brand-100 via-white to-accent-300/30 sm:-inset-4" aria-hidden="true" />
          <div className="absolute inset-0 overflow-hidden rounded-3xl shadow-lift">
            <img
              src="/images/team-collaboration.webp"
              alt="Team collaborating on laptops around a shared table"
              loading="lazy"
              className="size-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-navy-900/60 via-transparent to-transparent" aria-hidden="true" />
          </div>
        </Reveal>
        <div className="order-1 flex flex-col justify-center lg:order-2 lg:py-6">
          <div id="intro-heading">
            <SectionHeading align="left" eyebrow="Who we are" title="Technology That Creates Possibilities." />
          </div>
          <Reveal delay={0.05} className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
            <p>
              At Wandie Global Inc., we believe technology should do more than solve problems. It should create opportunities, improve efficiency and help businesses achieve more.
            </p>
            <p>We combine technical expertise, creativity and innovation to deliver practical digital solutions tailored to the needs of our clients.</p>
            <p>
              Whether you are launching a new business, improving existing operations or transforming an organisation, we provide the expertise and technology to support your journey.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Button to="/about" variant="dark" className="mt-8">
              Discover Our Company <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function ServicesOverview() {
  return (
    <section className="section dark-surface relative overflow-hidden bg-navy-900" aria-labelledby="services-heading">
      <div className="grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-brand-500/25 blur-[120px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 size-96 rounded-full bg-accent-400/10 blur-[120px]" aria-hidden="true" />
      <div className="container-x relative">
        <div id="services-heading">
          <SectionHeading
            dark
            eyebrow="What we do"
            title="Comprehensive Digital Solutions for a Connected World."
            intro="From developing powerful software systems to creating memorable digital experiences, we provide the technology and creative expertise businesses need to thrive."
          />
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.06}>
              <ServiceCard service={s} dark />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Seo
        description="Looking for a tech partner? Wandie Global Inc. in Kampala, Uganda specialises in website design and development, software development, mobile apps, corporate branding and UI/UX design."
        jsonLd={organizationLd()}
      />
      <HomeHero />
      <Introduction />
      <ServicesOverview />
      <WhyChooseUs />
      <StatsSection />
      <ProcessTimeline />
      <FeaturedProjects />
      <TestimonialsSection />
      <CTASection />
    </>
  )
}
