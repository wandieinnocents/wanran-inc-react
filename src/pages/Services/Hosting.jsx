import { ArrowDown, Check, HardDrive, Lock, Star } from 'lucide-react'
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
import { WhatsAppIcon } from '../../components/ui/BrandIcons'
import { domainPrices, hostingBenefits, hostingFeatures, hostingPlans, sslCertificate } from '../../data/hosting'
import { getService } from '../../data/services'
import { formatUGX } from '../../utils/format'
import { hostingPlanMessage, whatsappLink } from '../../utils/whatsapp'

const service = getService('hosting')
const crumbs = [{ label: 'Home', to: '/' }, { label: 'Services', to: '/services' }, { label: service.title }]

function PricingCard({ plan }) {
  const featured = plan.featured
  return (
    <article
      className={`relative flex h-full flex-col rounded-3xl p-6 lg:p-7 transition-all duration-300 hover:-translate-y-1 ${featured ? 'dark-surface bg-navy-900 text-white shadow-[0_30px_60px_-25px_rgb(11_22_48/0.6)] ring-2 ring-brand-500' : 'bg-white ring-1 ring-line hover:shadow-lift'}`}
    >
      {featured && (
        <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-brand-500 px-3.5 py-1 text-xs font-semibold text-white shadow-glow">
          <Star className="size-3.5 fill-current" aria-hidden="true" /> Recommended
        </span>
      )}
      <div className="flex items-center justify-between max-sm:justify-center max-sm:gap-3">
        <h3 className={`font-display text-sm font-bold tracking-[0.2em] ${featured ? 'text-accent-400' : 'text-ink'}`}>{plan.name}</h3>
        <HardDrive className={`size-5 ${featured ? 'text-slate-400' : 'text-slate-300'}`} aria-hidden="true" />
      </div>
      <p className={`mt-6 font-display text-[2.6rem] leading-none font-extrabold tracking-tight ${featured ? 'text-white' : 'text-ink'}`}>
        {plan.storage}
        <span className={`ml-1.5 text-base font-semibold ${featured ? 'text-slate-300' : 'text-muted'}`}>storage</span>
      </p>
      <p className="mt-4 flex items-baseline gap-1.5 max-sm:justify-center">
        <span className={`text-xs font-semibold ${featured ? 'text-slate-300' : 'text-muted'}`}>UGX</span>
        <span className={`font-display text-2xl font-bold ${featured ? 'text-white' : 'text-ink'}`}>{plan.price.toLocaleString('en-US')}</span>
        <span className={`text-sm ${featured ? 'text-slate-300' : 'text-muted'}`}>/ Year</span>
      </p>
      <p className={`text-base font-normal mt-2 ${featured ? 'text-slate-400' : 'text-muted'}`}>{plan.ideal}</p>

      <ul className={`mt-6 flex-1 space-y-2.5 border-t pt-6 text-sm ${featured ? 'border-white/10' : 'border-line'}`}>
        {hostingFeatures.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-left">
            <Check className={`mt-0.5 size-4 shrink-0 ${featured ? 'text-accent-400' : 'text-brand-500'}`} aria-hidden="true" />
            <span className={featured ? 'text-slate-200' : 'text-ink'}>{f}</span>
          </li>
        ))}
      </ul>

      <a
        href={whatsappLink({ message: hostingPlanMessage(plan) })}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-full text-sm font-semibold transition-colors ${featured ? 'bg-[#1FA855] text-white hover:bg-[#178a45]' : 'bg-navy-900 text-white hover:bg-[#1FA855]'}`}
      >
        <WhatsAppIcon className="size-4" />
        Enquire on WhatsApp
        <span className="sr-only">about the {plan.name} hosting package (opens in a new tab)</span>
      </a>
    </article>
  )
}

export default function Hosting() {
  return (
    <>
      <Seo
        title="Hosting & Domain Services"
        description="Affordable website hosting and domain registration in Uganda from Wandie Global Inc. .com from UGX 55,000, hosting from UGX 90,000 per year, SSL, business email and technical support."
        image={service.image}
        jsonLd={[serviceLd(service), breadcrumbLd(crumbs)]}
      />

      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Hosting & Domain Services"
        title="Reliable Hosting. Professional Support. Your Business Online."
        intro="Get your business online with reliable website hosting and professional domain registration services from Wandie Global Inc."
        image={service.image}
        imageAlt={service.imageAlt}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button href="#plans" external={false} size="lg">
            Explore Hosting Plans <ArrowDown className="size-4" aria-hidden="true" />
          </Button>
          <Button to="/contact" variant="ghostLight" size="lg">
            Contact Our Team
          </Button>
        </div>
      </PageHero>

      <ServiceOverview service={service} title="Everything you need to stay online.">
        <Reveal delay={0.05}>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {service.offers.map((o) => (
              <li key={o} className="flex items-center gap-3 rounded-xl bg-surface p-4 text-left sm:max-lg:last:odd:col-span-2">
                <Check className="size-5 shrink-0 text-brand-500" aria-hidden="true" />
                <span className="font-medium text-ink">{o}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </ServiceOverview>

      {/* Hosting plans */}
      <section id="plans" className="section scroll-mt-20 bg-surface" aria-labelledby="plans-heading">
        <div className="container-x">
          <div id="plans-heading">
            <SectionHeading
              eyebrow="Hosting packages"
              title="Simple, transparent annual pricing."
              intro="Every package includes the same professional features. Choose the storage that fits your website today and upgrade as you grow."
            />
          </div>
          {/* Phones swipe through the plans; the top padding leaves room for the "Recommended" badge */}
          <div className="mt-6 gap-4 max-sm:-mx-5 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-px-5 max-sm:overflow-x-auto max-sm:px-5 max-sm:py-5 sm:mt-16 sm:grid sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {hostingPlans.map((plan, i) => (
              <Reveal key={plan.name} delay={(i % 3) * 0.06} className="max-sm:w-[84%] max-sm:shrink-0 max-sm:snap-start">
                <PricingCard plan={plan} />
              </Reveal>
            ))}
          </div>
          <p className="text-base font-normal mt-8 text-center text-muted">
            Features are subject to the actual hosting configuration. Contact us to confirm details for your specific requirements.
          </p>
        </div>
      </section>

      {/* Domain pricing */}
      <section className="section bg-white" aria-labelledby="domains-heading">
        <div className="container-x">
          <h2 id="domains-heading" className="sr-only">
            Domain prices
          </h2>
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-5">
            {domainPrices.map((d, i) => (
              <Reveal
                as="li"
                key={d.tld}
                delay={(i % 5) * 0.04}
                className="group relative overflow-hidden rounded-2xl bg-surface p-5 ring-1 ring-line transition-colors duration-300 hover:bg-brand-50 hover:ring-brand-500/40 md:p-4 lg:p-6"
              >
                <span
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-linear-to-r from-brand-500 to-accent-400 transition-transform duration-500 group-hover:scale-x-100"
                  aria-hidden="true"
                />
                <h3 className="font-display text-2xl font-extrabold text-ink lg:text-3xl">{d.tld}</h3>
                <p className="mt-3 text-lg font-bold whitespace-nowrap text-ink tabular-nums md:text-sm lg:mt-5 lg:text-lg">{formatUGX(d.price)}</p>
                <p className="text-sm text-muted">per year</p>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.05} className="dark-surface mt-5 flex flex-col gap-6 rounded-2xl bg-navy-900 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="flex items-center gap-4 max-sm:flex-col">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-linear-to-br from-brand-500 to-accent-400 text-white">
                <Lock className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm text-slate-300">{sslCertificate.name}</p>
                <p className="font-display text-xl font-bold text-white">
                  {formatUGX(sslCertificate.price)} <span className="text-sm font-medium text-slate-400">{sslCertificate.period}</span>
                </p>
              </div>
            </div>
            <WhatsAppButton context="hosting" label="Check domain availability" />
          </Reveal>
        </div>
      </section>

      <BenefitsSection eyebrow="Why host with us" title="Affordable, supported and built around you." items={hostingBenefits} columns={4} />

      <CTASection
        title="Ready to get your business online?"
        text="Register your domain, choose a hosting package and let our team help you set up your website and professional email."
        primary={{ label: 'Contact Our Team', to: '/contact' }}
        whatsappContext="hosting"
      />
    </>
  )
}
