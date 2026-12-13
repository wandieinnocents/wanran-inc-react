import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check, CheckCircle2 } from 'lucide-react'
import Seo from '../../seo/Seo'
import { breadcrumbLd, serviceLd } from '../../seo/jsonLd'
import PageHero from '../../components/layout/PageHero'
import Accordion from '../../components/ui/Accordion'
import Button from '../../components/ui/Button'
import Icon from '../../components/ui/Icon'
import Reveal from '../../components/ui/Reveal'
import SectionHeading from '../../components/ui/SectionHeading'
import WhatsAppButton from '../../components/ui/WhatsAppButton'
import ProjectCard from '../../components/cards/ProjectCard'
import CTASection from '../../components/sections/CTASection'
import Notice from '../../components/ui/Notice'
import { getService, services, servicePath } from '../../data/services'
import { projects } from '../../data/portfolio'

/** Offers presented as a numbered grid of tiles. */
function OffersGrid({ offers }) {
  return (
    <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {offers.map((o, i) => (
        <Reveal as="li" key={o} delay={(i % 3) * 0.05} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 transition-colors hover:border-brand-100 hover:bg-brand-50/40">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand-50 font-display text-sm font-bold text-brand-500">
            {String(i + 1).padStart(2, '0')}
          </span>
          <span className="font-semibold text-ink">{o}</span>
        </Reveal>
      ))}
    </ul>
  )
}

/** Offers presented beside an image, as a two-column checklist. */
function OffersSplit({ offers, image, alt }) {
  return (
    <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
      <Reveal className="overflow-hidden rounded-3xl">
        <img src={image} alt={alt} loading="lazy" className="aspect-4/3 w-full object-cover" />
      </Reveal>
      <ul className="grid gap-3 sm:grid-cols-2">
        {offers.map((o, i) => (
          <Reveal as="li" key={o} delay={(i % 2) * 0.04} className="flex items-start gap-3 rounded-xl bg-white p-4 ring-1 ring-line">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-500" aria-hidden="true" />
            <span className="font-medium text-ink">{o}</span>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}

export default function ServicePage({ slug: slugProp }) {
  const params = useParams()
  const service = getService(slugProp || params.slug)
  if (!service) return <Navigate to="/services" replace />

  const crumbs = [{ label: 'Home', to: '/' }, { label: 'Services', to: '/services' }, { label: service.title }]
  // Same-category projects first, topped up with other work so the row is always full.
  const sameCategory = projects.filter((p) => p.category.slug === service.portfolioCategory)
  const fallbackRelated = [...sameCategory, ...projects.filter((p) => !sameCategory.includes(p))].slice(0, 3)
  const others = services.filter((s) => s.slug !== service.slug)
  const imageLeft = service.layout === 'imageLeft'

  return (
    <>
      <Seo
        title={service.title}
        description={`${service.summary} ${service.title} by Wandie Global Inc., Kampala, Uganda.`}
        image={service.image}
        jsonLd={[serviceLd(service), breadcrumbLd(crumbs)]}
      />

      <PageHero breadcrumbs={crumbs} eyebrow={service.title} title={service.headline} intro={service.summary} image={service.image} imageAlt={service.imageAlt}>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button to={`/request-quote?service=${service.slug}`} size="lg">
            Request a Quote <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
          <WhatsAppButton context={service.whatsapp} size="lg" label="Discuss on WhatsApp" />
        </div>
      </PageHero>

      {/* Introduction */}
      <section className="section bg-white" aria-labelledby="svc-intro">
        <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <div id="svc-intro">
              <SectionHeading align="left" eyebrow="Overview" title={`About our ${service.shortTitle.toLowerCase()} service`} />
            </div>
            <Reveal delay={0.05} className="mt-8 flex items-center gap-4 rounded-2xl bg-surface p-5">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand-500 text-white shadow-glow">
                <Icon name={service.icon} className="size-7" />
              </span>
              <p className="text-sm leading-relaxed text-muted">
                Part of the nine technology and creative service areas offered by Wandie Global Inc.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.05} className="space-y-5 text-lg leading-relaxed text-muted">
            {service.description.map((p, i) => (
              <p key={i} className={i === 0 ? 'text-xl font-medium text-ink' : ''}>
                {p}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Detailed explanation */}
      {service.detail && (
        <section className="section bg-surface" aria-labelledby="svc-detail">
          <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal className={`relative ${imageLeft ? '' : 'lg:order-2'}`}>
              <div className="absolute -inset-3 -z-0 rounded-[2rem] bg-linear-to-br from-brand-100 to-transparent" aria-hidden="true" />
              <img src={service.secondaryImage} alt={service.secondaryAlt} loading="lazy" className="relative aspect-4/3 w-full rounded-3xl object-cover" />
            </Reveal>
            <div>
              <div id="svc-detail">
                <SectionHeading align="left" eyebrow="In detail" title={service.detail.heading} />
              </div>
              <Reveal delay={0.05} className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
                {service.detail.text.map((t, i) => (
                  <p key={i}>{t}</p>
                ))}
              </Reveal>
              <ul className="mt-8 space-y-3">
                {service.detail.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-3 font-semibold text-ink">
                    <span className="grid size-7 place-items-center rounded-full bg-brand-500 text-white">
                      <Check className="size-4" aria-hidden="true" />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* What we offer */}
      <section className="section bg-white" aria-labelledby="svc-offers">
        <div className="container-x">
          <div id="svc-offers">
            <SectionHeading eyebrow="What we offer" title={service.offersHeading || 'What We Offer'} intro={`Our ${service.shortTitle.toLowerCase()} capabilities include:`} />
          </div>
          {imageLeft ? <OffersGrid offers={service.offers} /> : <OffersSplit offers={service.offers} image={service.offersImage || service.image} alt={service.offersAlt || service.imageAlt} />}
        </div>
      </section>

      {/* Benefits */}
      <section className="section dark-surface relative overflow-hidden bg-navy-900" aria-labelledby="svc-benefits">
        <div className="grid-pattern pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" aria-hidden="true" />
        <div className="container-x relative">
          <div id="svc-benefits">
            <SectionHeading dark eyebrow="Business benefits" title="What it means for your organisation." />
          </div>
          <ul className={`mt-14 grid gap-4 sm:grid-cols-2 ${service.benefits.length % 3 === 0 ? 'lg:grid-cols-3' : 'lg:grid-cols-5'}`}>
            {service.benefits.map((b, i) => (
              <Reveal as="li" key={b.title} delay={i * 0.05} className="rounded-2xl bg-white/[0.04] p-6 ring-1 ring-white/10 transition-colors hover:bg-white/[0.07]">
                <span className="grid size-11 place-items-center rounded-xl bg-brand-500/15 text-accent-400 ring-1 ring-brand-400/30">
                  <Icon name={b.icon} className="size-5" />
                </span>
                <h3 className="mt-5 font-sans text-base leading-snug font-semibold text-white">{b.title}</h3>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Delivery approach */}
      <section className="section bg-white" aria-labelledby="svc-approach">
        <div className="container-x">
          <div id="svc-approach">
            <SectionHeading eyebrow="Our delivery approach" title="How we deliver." intro="A clear, collaborative process keeps you informed from first conversation to launch." />
          </div>
          <ol className="relative mt-14 grid gap-5 md:grid-cols-5">
            {service.approach.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 0.06} className="relative rounded-2xl border border-line bg-white p-6">
                <span className="font-display text-4xl font-extrabold text-brand-100">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 text-base font-bold text-ink">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{a.text}</p>
                {i < service.approach.length - 1 && (
                  <ArrowRight className="absolute top-1/2 -right-4 z-10 hidden size-5 -translate-y-1/2 rounded-full bg-white text-brand-500 md:block" aria-hidden="true" />
                )}
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Related projects */}
      <section className="section bg-surface" aria-labelledby="svc-projects">
        <div className="container-x">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div id="svc-projects">
              <SectionHeading align="left" eyebrow="Related work" title="Related projects" />
            </div>
            <Button to="/portfolio" variant="secondary">
              View portfolio <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
          {fallbackRelated.some((p) => p.isDemo) && (
            <Notice className="mt-8">These are demonstration concepts that illustrate our capabilities, not specific client engagements.</Notice>
          )}
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {fallbackRelated.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.06}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section bg-white" aria-labelledby="svc-faq">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <div id="svc-faq">
              <SectionHeading align="left" eyebrow="FAQ" title="Frequently Asked Questions" />
            </div>
            <Reveal delay={0.05}>
              <p className="mt-5 leading-relaxed text-muted">Have a question that isn&apos;t answered here? Our team is happy to help.</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <Button to="/contact" variant="dark">
                  Contact us
                </Button>
                <WhatsAppButton context={service.whatsapp} label="Ask on WhatsApp" />
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.05}>
            <Accordion items={service.faqs} />
          </Reveal>
        </div>
      </section>

      {/* Other services */}
      <section className="border-t border-line bg-white py-16" aria-labelledby="svc-other">
        <div className="container-x">
          <h2 id="svc-other" className="text-xl font-bold text-ink">
            Explore other services
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {others.map((s) => (
              <li key={s.slug}>
                <Link
                  to={servicePath(s.slug)}
                  className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-brand-500 hover:text-brand-500"
                >
                  <Icon name={s.icon} className="size-4" />
                  {s.title}
                  <ArrowUpRight className="size-3.5 opacity-60" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection
        title={`Ready to start your ${service.shortTitle.toLowerCase()} project?`}
        text="Share your requirements and our team will get back to you with recommendations and next steps."
        primary={{ label: 'Request a Quote', to: `/request-quote?service=${service.slug}` }}
        whatsappContext={service.whatsapp}
      />
    </>
  )
}
