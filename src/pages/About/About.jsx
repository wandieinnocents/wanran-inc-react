import { ArrowRight, BadgeCheck, Eye, Target } from 'lucide-react'
import Seo from '../../seo/Seo'
import { breadcrumbLd, organizationLd } from '../../seo/jsonLd'
import PageHero from '../../components/layout/PageHero'
import Button from '../../components/ui/Button'
import Icon from '../../components/ui/Icon'
import Reveal from '../../components/ui/Reveal'
import SectionHeading from '../../components/ui/SectionHeading'
import CTASection from '../../components/sections/CTASection'
import { company, coreValues } from '../../data/company'

const crumbs = [{ label: 'Home', to: '/' }, { label: 'About Us' }]

const approach = [
  { title: 'Research', icon: 'Search', text: 'We begin by understanding the organisation, its users and the problem worth solving.' },
  { title: 'Planning', icon: 'Compass', text: 'We define scope, priorities and the most appropriate technical approach before building.' },
  { title: 'Creativity', icon: 'Palette', text: 'We design experiences and identities that are clear, distinctive and easy to use.' },
  { title: 'Development', icon: 'Code2', text: 'We build reliable, maintainable solutions using modern, proven technologies.' },
  { title: 'Continuous improvement', icon: 'RefreshCw', text: 'We test, gather feedback and keep refining solutions as needs evolve.' },
]

export default function About() {
  return (
    <>
      <Seo
        title="About Us"
        description="Learn about Wandie Global Inc., a Kampala-based technology and digital solutions company established in 2019: our mission, vision, values and expertise."
        jsonLd={[organizationLd(), breadcrumbLd(crumbs)]}
      />
      <PageHero
        breadcrumbs={crumbs}
        title="Driven by Innovation. Powered by Technology."
        intro="A technology and digital solutions company helping businesses, institutions, startups and individuals leverage technology to achieve their goals since 2019."
        image="/images/modern-office.webp"
        imageAlt="Bright, modern open-plan office interior"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button to="/services" size="lg">
            Our Services <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
          <Button to="/contact" variant="ghostLight" size="lg">
            Contact Us
          </Button>
        </div>
      </PageHero>

      {/* Who we are */}
      <section className="section bg-white" aria-labelledby="who-heading">
        <div className="container-x grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <div id="who-heading">
              <SectionHeading align="left" eyebrow="Who we are" title="A multidisciplinary technology company." />
            </div>
            <Reveal delay={0.08} className="relative mt-8 overflow-hidden rounded-3xl">
              <img src="/images/developers-discussing.webp" alt="Developers discussing code at a shared workstation" loading="lazy" className="aspect-4/3 w-full object-cover" />
            </Reveal>
          </div>
          <Reveal delay={0.05} className="space-y-5 text-base leading-relaxed text-muted sm:text-lg lg:pt-16">
            <p className="text-lg leading-relaxed font-medium sm:text-xl text-ink">
              Wandie Global Inc. is a technology and digital solutions company established in 2019, with a focus on helping businesses, institutions, startups and individuals leverage technology to achieve their goals.
            </p>
            <p>
              What began as a software development initiative has grown into a multidisciplinary technology company offering a broad range of digital services, including website design and development, custom software development, mobile application development, UI/UX design, corporate branding, hosting services, ICT consultancy and technical training.
            </p>
            <p>
              We believe technology is more than just building applications or websites. It is about solving problems, improving processes, creating opportunities and enabling organisations to operate more effectively.
            </p>
            <p>Our approach combines innovation, technical expertise and creativity to deliver practical, reliable and user-friendly solutions.</p>
          </Reveal>
        </div>
      </section>

      {/* Mission, vision and quality promise */}
      <section className="section dark-surface relative overflow-hidden bg-navy-900" aria-labelledby="purpose-heading">
        <div className="grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" aria-hidden="true" />
        <div className="pointer-events-none absolute -top-40 right-[-10%] size-[520px] rounded-full bg-brand-500/25 blur-[120px]" aria-hidden="true" />
        <div className="pointer-events-none absolute bottom-[-30%] left-[-10%] size-[420px] rounded-full bg-accent-400/10 blur-[120px]" aria-hidden="true" />
        <div className="container-x relative">
          <div id="purpose-heading">
            <SectionHeading dark eyebrow="Our purpose" title="What Drives Us." />
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {[
              { title: 'Our Mission', text: company.mission, icon: Target },
              { title: 'Our Vision', text: company.vision, icon: Eye },
              { title: 'Quality Promise', text: company.qualityPromise, icon: BadgeCheck },
            ].map((m, i) => (
              <Reveal
                key={m.title}
                delay={i * 0.07}
                className="group relative overflow-hidden rounded-2xl bg-white/[0.04] p-6 ring-1 ring-white/10 transition-colors duration-300 hover:bg-white/[0.07] hover:ring-brand-400/50 sm:p-7"
              >
                <span className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-brand-500 to-accent-400" aria-hidden="true" />
                <div className="flex items-center gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-linear-to-br from-brand-500 to-accent-400 text-white">
                    <m.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-bold text-white">{m.title}</h3>
                </div>
                <p className="mt-5 leading-relaxed text-slate-300">{m.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Core values: one panel; the heading tile plus seven values fill an even 4 x 2 (or 2 x 4) grid */}
      <section className="section bg-white" aria-labelledby="values-heading">
        <div className="container-x">
          <Reveal className="grid gap-px overflow-hidden rounded-3xl bg-line shadow-soft ring-1 ring-line sm:grid-cols-2 lg:grid-cols-4">
            <div className="dark-surface flex flex-col justify-center bg-linear-to-br from-brand-500 to-brand-600 p-6 sm:p-7">
              <h2 id="values-heading" className="text-2xl leading-tight font-bold text-white sm:text-3xl">
                Our Core Values.
              </h2>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-blue-50">The principles we bring to every engagement.</p>
            </div>
            {coreValues.map((v) => (
              <div key={v.title} className="group flex gap-4 bg-white p-5 sm:block sm:p-6 transition-colors duration-300 hover:bg-brand-50 sm:p-7">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-500 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white">
                  <Icon name={v.icon} className="size-5" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-ink sm:mt-5">{v.title}</h3>
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted sm:mt-1.5">{v.text}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Approach: steps joined by a line, vertical on small screens and horizontal from lg */}
      <section className="section dark-surface relative overflow-hidden bg-navy-900" aria-labelledby="approach-heading">
        <div className="grid-pattern pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" aria-hidden="true" />
        <div className="container-x relative">
          <div id="approach-heading">
            <SectionHeading dark title="Our Approach." />
          </div>
          <ol className="mt-12 grid gap-5 lg:grid-cols-5">
            {approach.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 0.07} className="group relative flex gap-5 lg:flex-col lg:gap-6">
                {i < approach.length - 1 && (
                  <span
                    className="absolute top-14 -bottom-5 left-7 w-px bg-linear-to-b from-brand-400/70 to-accent-400/30 lg:top-7 lg:-right-[calc(50%+1.25rem)] lg:bottom-auto lg:left-1/2 lg:h-px lg:w-auto lg:bg-linear-to-r"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-brand-500 to-accent-400 text-white shadow-[0_0_0_8px_var(--color-navy-900)] transition-transform duration-300 group-hover:scale-110 lg:mx-auto">
                  <Icon name={a.icon} className="size-6" />
                </span>
                <div className="flex-1 rounded-2xl bg-white/[0.04] p-6 ring-1 ring-white/10 transition-colors duration-300 group-hover:bg-white/[0.07] group-hover:ring-brand-400/50 lg:text-center">
                  {/* Two-line slot keeps the descriptions aligned across the row */}
                  <h3 className="text-lg leading-7 font-bold text-white lg:flex lg:min-h-14 lg:items-center lg:justify-center">{a.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-slate-400">{a.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CTASection />
    </>
  )
}
