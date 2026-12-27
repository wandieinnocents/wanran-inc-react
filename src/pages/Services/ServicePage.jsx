import { Navigate, useParams } from 'react-router-dom'
import { ArrowRight, Check, CheckCircle2 } from 'lucide-react'
import Seo from '../../seo/Seo'
import { breadcrumbLd, serviceLd } from '../../seo/jsonLd'
import PageHero from '../../components/layout/PageHero'
import Button from '../../components/ui/Button'
import Reveal from '../../components/ui/Reveal'
import SectionHeading from '../../components/ui/SectionHeading'
import WhatsAppButton from '../../components/ui/WhatsAppButton'
import BenefitsSection from '../../components/sections/BenefitsSection'
import ServiceOverview from '../../components/sections/ServiceOverview'
import CTASection from '../../components/sections/CTASection'
import { getService, serviceNameInline } from '../../data/services'

/** Offers presented as a numbered grid of tiles. */
function OffersGrid({ offers }) {
  return (
    <ul className="mt-8 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
      {offers.map((o, i) => (
        <Reveal as="li" key={o} delay={(i % 3) * 0.05} className="flex items-center gap-4 rounded-2xl text-left border sm:max-lg:last:odd:col-span-2 border-line bg-white p-5 transition-colors hover:border-brand-100 hover:bg-brand-50/40">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand-50 font-display text-sm font-bold text-ink">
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
    <div className="mt-8 grid items-center gap-6 sm:mt-12 md:grid-cols-[1fr_1.1fr] md:max-lg:items-stretch lg:gap-10">
      <Reveal className="overflow-hidden rounded-3xl">
        <img src={image} alt={alt} loading="lazy" className="aspect-4/3 w-full object-cover md:max-lg:h-full" />
      </Reveal>
      <ul className="grid gap-3 sm:grid-cols-2 md:max-lg:grid-cols-1">
        {offers.map((o, i) => (
          <Reveal as="li" key={o} delay={(i % 2) * 0.04} className="flex items-start gap-3 rounded-xl bg-white p-4 ring-1 ring-line text-left sm:last:odd:col-span-2 md:max-lg:last:odd:col-span-1">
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

      {/* Image side alternates with the detail section below */}
      <ServiceOverview service={service} title={`About our ${serviceNameInline(service)} service`} imageRight={imageLeft} />

      {/* Detailed explanation */}
      {service.detail && (
        <section className="section bg-surface" aria-labelledby="svc-detail">
          <div className="container-x grid items-center gap-8 md:grid-cols-2 md:max-lg:gap-10 lg:gap-20">
            <Reveal className={`relative ${imageLeft ? '' : 'md:order-2'}`}>
              <div className="absolute -inset-3 -z-0 rounded-[2rem] bg-linear-to-br from-brand-100 to-transparent" aria-hidden="true" />
              <img src={service.secondaryImage} alt={service.secondaryAlt} loading="lazy" className="relative aspect-4/3 w-full rounded-3xl object-cover md:max-lg:aspect-3/4" />
            </Reveal>
            <div>
              <div id="svc-detail">
                <SectionHeading align="left" eyebrow="In detail" title={service.detail.heading} />
              </div>
              <Reveal delay={0.05} className="text-base font-normal mt-6 space-y-4 leading-relaxed text-muted">
                {service.detail.text.map((t, i) => (
                  <p key={i}>{t}</p>
                ))}
              </Reveal>
              <ul className="mt-8 space-y-3">
                {service.detail.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-3 text-left font-semibold text-ink">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-500 text-white">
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
            <SectionHeading eyebrow="What we offer" title={service.offersHeading || 'What We Offer'} intro={`Our ${serviceNameInline(service)} capabilities include:`} />
          </div>
          {imageLeft ? <OffersGrid offers={service.offers} /> : <OffersSplit offers={service.offers} image={service.offersImage || service.image} alt={service.offersAlt || service.imageAlt} />}
        </div>
      </section>

      <BenefitsSection eyebrow="Business benefits" title="What it means for your organisation." items={service.benefits} />

      <CTASection
        title={`Ready to start your ${serviceNameInline(service)} project?`}
        text="Share your requirements and our team will get back to you with recommendations and next steps."
        primary={{ label: 'Request a Quote', to: `/request-quote?service=${service.slug}` }}
        whatsappContext={service.whatsapp}
      />
    </>
  )
}
