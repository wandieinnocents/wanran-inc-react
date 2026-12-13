import { ArrowRight, Eye, Target, UserRound, Users } from 'lucide-react'
import Seo from '../../seo/Seo'
import { breadcrumbLd, organizationLd } from '../../seo/jsonLd'
import PageHero from '../../components/layout/PageHero'
import Button from '../../components/ui/Button'
import Icon from '../../components/ui/Icon'
import Reveal from '../../components/ui/Reveal'
import SectionHeading from '../../components/ui/SectionHeading'
import ServiceCard from '../../components/cards/ServiceCard'
import StatsSection from '../../components/sections/StatsSection'
import CTASection from '../../components/sections/CTASection'
import { LinkedInIcon } from '../../components/ui/BrandIcons'
import { company, coreValues } from '../../data/company'
import { services } from '../../data/services'
import { team } from '../../data/team'

const crumbs = [{ label: 'Home', to: '/' }, { label: 'About Us' }]

const journey = [
  {
    label: '2019',
    title: 'A software development initiative',
    text: 'Wandie Global Inc. was established in 2019 with a focus on building software that helps organisations work better.',
  },
  {
    label: 'Growth',
    title: 'Expanding into a multidisciplinary company',
    text: 'Client needs led us to broaden our expertise into websites, mobile applications, UI/UX design, branding, hosting and ICT consultancy.',
  },
  {
    label: 'Skills',
    title: 'Investing in people through training',
    text: 'We added technical training so individuals and organisations can build the practical digital skills the economy demands.',
  },
  {
    label: 'Today',
    title: 'A technology partner for growth',
    text: 'We serve businesses, startups, institutions and individuals with nine technology and creative service areas.',
  },
]

const approach = [
  { title: 'Research', icon: 'Search', text: 'We begin by understanding the organisation, its users and the problem worth solving.' },
  { title: 'Planning', icon: 'Compass', text: 'We define scope, priorities and the most appropriate technical approach before building.' },
  { title: 'Creativity', icon: 'Palette', text: 'We design experiences and identities that are clear, distinctive and easy to use.' },
  { title: 'Development', icon: 'Code2', text: 'We build reliable, maintainable solutions using modern, proven technologies.' },
  { title: 'Continuous improvement', icon: 'RefreshCw', text: 'We test, gather feedback and keep refining solutions as needs evolve.' },
]

function TeamSection() {
  return (
    <section className="section bg-surface" aria-labelledby="team-heading">
      <div className="container-x">
        <div id="team-heading">
          <SectionHeading eyebrow="Our people" title="The Team Behind the Work." intro="Developers, designers, consultants and trainers working together to deliver for our clients." />
        </div>
        {team.length ? (
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <Reveal as="li" key={m.name} delay={(i % 4) * 0.05} className="overflow-hidden rounded-2xl bg-white ring-1 ring-line">
                {m.photo ? (
                  <img src={m.photo} alt={`Portrait of ${m.name}`} loading="lazy" className="aspect-4/5 w-full object-cover" />
                ) : (
                  <div className="grid aspect-4/5 place-items-center bg-slate-100 text-slate-400">
                    <UserRound className="size-12" aria-hidden="true" />
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-ink">{m.name}</h3>
                  <p className="text-sm font-medium text-brand-500">{m.position}</p>
                  {m.bio && <p className="mt-3 text-sm leading-relaxed text-muted">{m.bio}</p>}
                  {m.social_links?.linkedin && (
                    <a
                      href={m.social_links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-brand-500"
                    >
                      <LinkedInIcon className="size-4" /> LinkedIn<span className="sr-only"> profile of {m.name}</span>
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </ul>
        ) : (
          <Reveal className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-[auto_1fr] sm:items-center rounded-3xl border border-dashed border-slate-300 bg-white p-8 sm:p-10">
            <span className="grid size-16 place-items-center rounded-2xl bg-brand-50 text-brand-500">
              <Users className="size-8" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-xl font-bold text-ink">Team profiles coming soon</h3>
              <p className="mt-2 leading-relaxed text-muted">
                We are preparing profiles of the people behind Wandie Global Inc. In the meantime, our team is happy to talk about your project directly.
              </p>
              <Button to="/contact" variant="secondary" size="sm" className="mt-5">
                Talk to our team
              </Button>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}

export default function About() {
  return (
    <>
      <Seo
        title="About Us"
        description="Learn about Wandie Global Inc., a Kampala-based technology and digital solutions company established in 2019: our story, mission, vision, values and expertise."
        jsonLd={[organizationLd(), breadcrumbLd(crumbs)]}
      />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About Wandie Global Inc."
        title="Driven by Innovation. Powered by Technology."
        intro="A technology and digital solutions company helping businesses, institutions, startups and individuals leverage technology to achieve their goals since 2019."
        image="/images/modern-office.webp"
        imageAlt="Bright, modern open-plan office interior"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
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
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <div id="who-heading">
              <SectionHeading align="left" eyebrow="Who we are" title="A multidisciplinary technology company." />
            </div>
            <Reveal delay={0.08} className="relative mt-10 overflow-hidden rounded-3xl">
              <img src="/images/developers-discussing.webp" alt="Developers discussing code at a shared workstation" loading="lazy" className="aspect-4/3 w-full object-cover" />
            </Reveal>
          </div>
          <Reveal delay={0.05} className="space-y-5 text-lg leading-relaxed text-muted lg:pt-16">
            <p className="text-xl leading-relaxed font-medium text-ink">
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

      {/* Our story */}
      <section className="section dark-surface relative overflow-hidden bg-navy-900" aria-labelledby="story-heading">
        <div className="grid-pattern pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" aria-hidden="true" />
        <div className="container-x relative">
          <div id="story-heading">
            <SectionHeading dark eyebrow="Our story" title="From an initiative to a technology partner." intro="Our journey has been shaped by the needs of the organisations and people we serve." />
          </div>
          <ol className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {journey.map((j, i) => (
              <Reveal as="li" key={j.title} delay={i * 0.07} className="relative rounded-2xl bg-white/[0.04] p-7 ring-1 ring-white/10">
                <span className="font-display text-sm font-bold tracking-wider text-accent-400 uppercase">{j.label}</span>
                <h3 className="mt-3 text-lg font-bold text-white">{j.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-slate-400">{j.text}</p>
                <span className="absolute top-8 right-7 size-2 rounded-full bg-accent-400 shadow-[0_0_0_6px_rgb(56_189_248/0.15)]" aria-hidden="true" />
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section bg-white" aria-label="Mission and vision">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {[
            { title: 'Our Mission', text: company.mission, icon: Target, tone: 'bg-brand-500 text-white', card: 'bg-surface' },
            { title: 'Our Vision', text: company.vision, icon: Eye, tone: 'bg-navy-900 text-accent-400', card: 'bg-brand-50/60' },
          ].map((m, i) => (
            <Reveal key={m.title} delay={i * 0.08} className={`relative overflow-hidden rounded-3xl p-9 ring-1 ring-line sm:p-12 ${m.card}`}>
              <span className={`grid size-14 place-items-center rounded-2xl ${m.tone}`}>
                <m.icon className="size-7" aria-hidden="true" />
              </span>
              <h2 className="mt-7 text-2xl font-bold text-ink sm:text-3xl">{m.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">{m.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Core values */}
      <section className="section bg-surface" aria-labelledby="values-heading">
        <div className="container-x">
          <div id="values-heading">
            <SectionHeading eyebrow="What guides us" title="Our Core Values." />
          </div>
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((v, i) => (
              <Reveal
                as="li"
                key={v.title}
                delay={(i % 4) * 0.05}
                className={`group rounded-2xl bg-white p-7 ring-1 ring-line transition-all hover:-translate-y-1 hover:shadow-lift ${i === coreValues.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
              >
                <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-500 transition-colors group-hover:bg-brand-500 group-hover:text-white">
                  <Icon name={v.icon} className="size-5" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-ink">{v.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{v.text}</p>
              </Reveal>
            ))}
            <Reveal as="li" delay={0.15} className="hidden rounded-2xl bg-navy-900 p-7 text-white lg:flex lg:flex-col lg:justify-between">
              <p className="font-display text-xl leading-snug font-bold">Values we bring to every engagement.</p>
              <Button to="/contact" variant="white" size="sm" className="mt-6 self-start">
                Work with us
              </Button>
            </Reveal>
          </ul>
        </div>
      </section>

      {/* Approach */}
      <section className="section bg-white" aria-labelledby="approach-heading">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <div id="approach-heading">
              <SectionHeading align="left" eyebrow="Our approach" title="Thoughtful, structured and always improving." />
            </div>
            <Reveal delay={0.05}>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                We combine research, planning, creativity, development and continuous improvement to deliver technology solutions that work in the real world and keep delivering value after launch.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="mt-10 overflow-hidden rounded-3xl">
              <img src="/images/business-meeting.webp" alt="Team planning a project with sticky notes on a wall" loading="lazy" className="aspect-16/10 w-full object-cover" />
            </Reveal>
          </div>
          <ol className="space-y-4">
            {approach.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 0.05} className="flex gap-5 rounded-2xl border border-line p-6 transition-colors hover:border-brand-100 hover:bg-brand-50/40">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy-900 text-accent-400">
                  <Icon name={a.icon} className="size-5" />
                </span>
                <div>
                  <h3 className="flex items-baseline gap-3 text-lg font-bold text-ink">
                    <span className="font-display text-sm text-brand-500">{String(i + 1).padStart(2, '0')}</span>
                    {a.title}
                  </h3>
                  <p className="mt-1.5 leading-relaxed text-muted">{a.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <StatsSection compact />

      {/* Expertise */}
      <section className="section bg-surface" aria-labelledby="expertise-heading">
        <div className="container-x">
          <div id="expertise-heading">
            <SectionHeading eyebrow="Our expertise" title="Nine service areas. One trusted partner." />
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 0.05}>
                <ServiceCard service={s} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TeamSection />
      <CTASection />
    </>
  )
}
