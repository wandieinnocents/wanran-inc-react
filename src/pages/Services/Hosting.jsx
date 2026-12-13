import { ArrowDown, Check, HardDrive, Lock, ShieldCheck, Star } from 'lucide-react'
import Seo from '../../seo/Seo'
import { breadcrumbLd, serviceLd } from '../../seo/jsonLd'
import PageHero from '../../components/layout/PageHero'
import Accordion from '../../components/ui/Accordion'
import Button from '../../components/ui/Button'
import Icon from '../../components/ui/Icon'
import Reveal from '../../components/ui/Reveal'
import SectionHeading from '../../components/ui/SectionHeading'
import WhatsAppButton from '../../components/ui/WhatsAppButton'
import CTASection from '../../components/sections/CTASection'
import { WhatsAppIcon } from '../../components/ui/BrandIcons'
import { domainPrices, hostingBenefits, hostingFaqs, hostingFeatures, hostingPlans, sslCertificate } from '../../data/hosting'
import { getService } from '../../data/services'
import { formatUGX } from '../../utils/format'
import { hostingPlanMessage, whatsappLink } from '../../utils/whatsapp'

const service = getService('hosting')
const crumbs = [{ label: 'Home', to: '/' }, { label: 'Services', to: '/services' }, { label: service.title }]

function PricingCard({ plan }) {
  const featured = plan.featured
  return (
    <article
      className={`relative flex h-full flex-col rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 ${featured ? 'dark-surface bg-navy-900 text-white shadow-[0_30px_60px_-25px_rgb(11_22_48/0.6)] ring-2 ring-brand-500' : 'bg-white ring-1 ring-line hover:shadow-lift'}`}
    >
      {featured && (
        <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-brand-500 px-3.5 py-1 text-xs font-semibold text-white shadow-glow">
          <Star className="size-3.5 fill-current" aria-hidden="true" /> Recommended
        </span>
      )}
      <div className="flex items-center justify-between">
        <h3 className={`font-display text-sm font-bold tracking-[0.2em] ${featured ? 'text-accent-400' : 'text-brand-500'}`}>{plan.name}</h3>
        <HardDrive className={`size-5 ${featured ? 'text-slate-400' : 'text-slate-300'}`} aria-hidden="true" />
      </div>
      <p className={`mt-6 font-display text-[2.6rem] leading-none font-extrabold tracking-tight ${featured ? 'text-white' : 'text-ink'}`}>
        {plan.storage}
        <span className={`ml-1.5 text-base font-semibold ${featured ? 'text-slate-300' : 'text-muted'}`}>storage</span>
      </p>
      <p className="mt-4 flex items-baseline gap-1.5">
        <span className={`text-xs font-semibold ${featured ? 'text-slate-300' : 'text-muted'}`}>UGX</span>
        <span className={`font-display text-2xl font-bold ${featured ? 'text-white' : 'text-ink'}`}>{plan.price.toLocaleString('en-US')}</span>
        <span className={`text-sm ${featured ? 'text-slate-300' : 'text-muted'}`}>/ Year</span>
      </p>
      <p className={`mt-2 text-sm ${featured ? 'text-slate-400' : 'text-muted'}`}>{plan.ideal}</p>

      <ul className={`mt-6 flex-1 space-y-2.5 border-t pt-6 text-sm ${featured ? 'border-white/10' : 'border-line'}`}>
        {hostingFeatures.map((f) => (
          <li key={f} className="flex items-start gap-2.5">
            <Check className={`mt-0.5 size-4 shrink-0 ${featured ? 'text-accent-400' : 'text-brand-500'}`} aria-hidden="true" />
            <span className={featured ? 'text-slate-200' : 'text-slate-700'}>{f}</span>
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
        aside={
          <Reveal delay={0.1} className="hidden lg:block">
            <div className="rounded-3xl bg-white/[0.05] p-7 ring-1 ring-white/10 backdrop-blur">
              <p className="text-sm font-semibold text-slate-300">Popular starting prices</p>
              <dl className="mt-5 divide-y divide-white/10">
                {[
                  ['.com domain', formatUGX(55000), '/ year'],
                  ['.ug domain', formatUGX(150000), '/ year'],
                  ['Hosting (1 GB)', formatUGX(90000), '/ year'],
                  ['SSL certificate', formatUGX(sslCertificate.price), '/ year'],
                ].map(([k, v, p]) => (
                  <div key={k} className="flex items-center justify-between py-3.5">
                    <dt className="text-slate-300">{k}</dt>
                    <dd className="font-display font-bold text-white">
                      {v} <span className="text-xs font-medium text-slate-400">{p}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="#plans" external={false} size="lg">
            Explore Hosting Plans <ArrowDown className="size-4" aria-hidden="true" />
          </Button>
          <Button to="/contact" variant="ghostLight" size="lg">
            Contact Our Team
          </Button>
        </div>
      </PageHero>

      {/* Intro + services */}
      <section className="section bg-white" aria-labelledby="hosting-intro">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <div id="hosting-intro">
              <SectionHeading align="left" eyebrow="Overview" title="Everything you need to stay online." />
            </div>
            <Reveal delay={0.05} className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
              {service.description.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
          </div>
          <Reveal delay={0.05}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {service.offers.map((o) => (
                <li key={o} className="flex items-start gap-3 rounded-xl bg-surface p-4">
                  <Check className="mt-0.5 size-5 shrink-0 text-brand-500" aria-hidden="true" />
                  <span className="font-medium text-ink">{o}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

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
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {hostingPlans.map((plan, i) => (
              <Reveal key={plan.name} delay={(i % 3) * 0.06}>
                <PricingCard plan={plan} />
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-muted">
            Features are subject to the actual hosting configuration. Contact us to confirm details for your specific requirements.
          </p>
        </div>
      </section>

      {/* Domain pricing */}
      <section className="section bg-white" aria-labelledby="domains-heading">
        <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <div id="domains-heading">
              <SectionHeading align="left" eyebrow="Domain registration" title="Claim your name online." intro="Register a domain that represents your brand. Prices are per year." />
            </div>
            <Reveal delay={0.08} className="dark-surface mt-10 flex items-center gap-5 rounded-3xl bg-navy-900 p-7 text-white">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand-500">
                <Lock className="size-7" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm text-slate-300">{sslCertificate.name}</p>
                <p className="font-display text-2xl font-bold">
                  {formatUGX(sslCertificate.price)} <span className="text-sm font-medium text-slate-400">{sslCertificate.period}</span>
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.12} className="mt-6">
              <WhatsAppButton context="hosting" label="Check domain availability" />
            </Reveal>
          </div>
          <Reveal delay={0.05}>
            <div className="overflow-hidden rounded-3xl border border-line">
              <table className="w-full text-left">
                <caption className="sr-only">Domain registration prices per year</caption>
                <thead className="bg-surface text-xs font-semibold tracking-wider text-muted uppercase">
                  <tr>
                    <th scope="col" className="px-6 py-4">
                      Domain
                    </th>
                    <th scope="col" className="px-6 py-4 text-right">
                      Annual Price
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {domainPrices.map((d) => (
                    <tr key={d.tld} className="transition-colors hover:bg-brand-50/50">
                      <th scope="row" className="px-6 py-4 font-display text-lg font-bold text-ink">
                        {d.tld}
                        {d.tld === '.ug' && <span className="ml-2 rounded-full bg-brand-50 px-2 py-0.5 align-middle font-sans text-[0.7rem] font-semibold text-brand-600">Uganda</span>}
                      </th>
                      <td className="px-6 py-4 text-right font-semibold text-ink tabular-nums">{formatUGX(d.price)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Benefits */}
      <section className="section dark-surface relative overflow-hidden bg-navy-900" aria-labelledby="hosting-benefits">
        <div className="grid-pattern pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" aria-hidden="true" />
        <div className="container-x relative">
          <div id="hosting-benefits">
            <SectionHeading dark eyebrow="Why host with us" title="Affordable, supported and built around you." />
          </div>
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {hostingBenefits.map((b, i) => (
              <Reveal as="li" key={b.title} delay={(i % 4) * 0.05} className="rounded-2xl bg-white/[0.04] p-6 ring-1 ring-white/10">
                <span className="grid size-11 place-items-center rounded-xl bg-brand-500/15 text-accent-400 ring-1 ring-brand-400/30">
                  <Icon name={b.icon} className="size-5" />
                </span>
                <h3 className="mt-5 font-sans text-base font-semibold text-white">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{b.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-white" aria-labelledby="hosting-faq">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <div id="hosting-faq">
              <SectionHeading align="left" eyebrow="FAQ" title="Hosting & domain questions" />
            </div>
            <Reveal delay={0.05} className="mt-6 rounded-2xl bg-surface p-6">
              <ShieldCheck className="size-6 text-brand-500" aria-hidden="true" />
              <p className="mt-3 leading-relaxed text-muted">
                Policies such as payment methods, renewals and registration times can vary. Our team will confirm the details for your situation.
              </p>
              <WhatsAppButton context="hosting" label="Ask our team" size="sm" className="mt-5" />
            </Reveal>
          </div>
          <Reveal delay={0.05}>
            <Accordion items={hostingFaqs} />
          </Reveal>
        </div>
      </section>

      <CTASection
        title="Ready to get your business online?"
        text="Register your domain, choose a hosting package and let our team help you set up your website and professional email."
        primary={{ label: 'Contact Our Team', to: '/contact' }}
        whatsappContext="hosting"
      />
    </>
  )
}
