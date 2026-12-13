import { Clock, ExternalLink, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react'
import Seo from '../../seo/Seo'
import { breadcrumbLd, organizationLd } from '../../seo/jsonLd'
import PageHero from '../../components/layout/PageHero'
import Reveal from '../../components/ui/Reveal'
import { WhatsAppIcon } from '../../components/ui/BrandIcons'
import { SelectField, TextAreaField, TextField } from '../../components/forms/Fields'
import FormStatus from '../../components/forms/FormStatus'
import useForm from '../../hooks/useForm'
import { budgetOptions, company } from '../../data/company'
import { services } from '../../data/services'
import { submitContact } from '../../services/enquiryService'
import { whatsappLink } from '../../utils/whatsapp'

const crumbs = [{ label: 'Home', to: '/' }, { label: 'Contact Us' }]

const rules = {
  name: { required: 'Full name', max: 255 },
  email: { required: 'Email address', email: true },
  phone: { required: 'Phone number', phone: true },
  service: { required: 'the service you need', select: true },
  message: { required: 'Project description', min: 10, max: 5000 },
}

const serviceOptions = [...services.map((s) => s.title), 'Other / not sure']

function ContactCard({ icon: IconCmp, title, children, accent = 'bg-brand-50 text-brand-500' }) {
  return (
    <div className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-line">
      <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${accent}`}>
        <IconCmp className="size-5" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <h3 className="font-sans text-sm font-semibold text-muted">{title}</h3>
        <div className="mt-1 space-y-0.5 font-semibold text-ink">{children}</div>
      </div>
    </div>
  )
}

export default function Contact() {
  const { field, handleSubmit, submitting, result, formRef } = useForm({
    initial: { name: '', email: '', phone: '', service: '', budget: '', message: '' },
    rules,
    onSubmit: submitContact,
  })
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(company.map.query)}&output=embed`
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.map.query)}`

  return (
    <>
      <Seo
        title="Contact Us"
        description="Contact Wandie Global Inc. in Bweyogerere, Kampala, Uganda. Call +256 706 382 817, email wandieinnocent2@gmail.com or chat on WhatsApp about your next project."
        jsonLd={[organizationLd(), breadcrumbLd(crumbs)]}
      />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Contact us"
        title="Let's Talk About Your Next Project."
        intro="Whether you are looking to develop a website, build custom software, launch a mobile application, establish your brand or improve your technology infrastructure, Wandie Global Inc. is ready to help."
      />

      <section className="section bg-surface">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          {/* Contact details */}
          <Reveal className="space-y-4">
            <h2 className="text-2xl font-bold text-ink">Get in touch</h2>
            <p className="text-muted">Reach us directly on any of the channels below. WhatsApp is usually the quickest way to start a conversation.</p>

            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl bg-[#1FA855] p-5 text-white transition-colors hover:bg-[#178a45]"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/15">
                <WhatsAppIcon className="size-5" />
              </span>
              <span>
                <span className="block text-sm text-white/80">Chat on WhatsApp</span>
                <span className="block font-semibold">{company.contact.phones[0].display}</span>
              </span>
              <ExternalLink className="ml-auto size-4 opacity-70" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>

            <ContactCard icon={Phone} title="Phone">
              {company.contact.phones.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`} className="block hover:text-brand-500">
                  {p.display} <span className="text-xs font-normal text-muted">({p.label})</span>
                </a>
              ))}
            </ContactCard>
            <ContactCard icon={Mail} title="Email">
              <a href={`mailto:${company.contact.email}`} className="block break-all hover:text-brand-500">
                {company.contact.email}
              </a>
            </ContactCard>
            <ContactCard icon={MapPin} title="Location">
              <p>{company.contact.address}</p>
              <a href={mapLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-500 hover:text-brand-600">
                Open in Google Maps <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </ContactCard>
            <ContactCard icon={Clock} title="Response" accent="bg-navy-900 text-accent-400">
              <p className="font-normal text-muted">We aim to respond to enquiries as soon as possible during business days.</p>
            </ContactCard>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.05}>
            <form ref={formRef} onSubmit={handleSubmit} noValidate className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-line sm:p-10" aria-labelledby="contact-form-title">
              <h2 id="contact-form-title" className="text-2xl font-bold text-ink">
                Send us a message
              </h2>
              <p className="mt-2 text-sm text-muted">
                Fields marked <span className="text-red-500">*</span> are required.
              </p>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <TextField id="name" label="Full Name" required autoComplete="name" {...field('name')} className="sm:col-span-2" />
                <TextField id="email" label="Email Address" type="email" required autoComplete="email" {...field('email')} />
                <TextField id="phone" label="Phone Number" type="tel" required autoComplete="tel" placeholder="+256 700 000 000" {...field('phone')} />
                <SelectField id="service" label="Service Required" required options={serviceOptions} placeholder="Select a service" {...field('service')} />
                <SelectField id="budget" label="Project Budget" optional options={budgetOptions} placeholder="Select a range" {...field('budget')} />
                <TextAreaField
                  id="message"
                  label="Project Description"
                  required
                  rows={6}
                  maxLength={5000}
                  placeholder="Tell us about your project, goals and any timelines…"
                  {...field('message')}
                  className="sm:col-span-2"
                />
              </div>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-muted sm:max-w-xs">
                  By submitting, you agree to our handling of your details as described in our privacy policy.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-500 px-7 font-semibold text-white shadow-glow transition-colors hover:bg-brand-600 disabled:opacity-60"
                >
                  {submitting ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Send className="size-4" aria-hidden="true" />}
                  {submitting ? 'Sending…' : 'Send Message'}
                </button>
              </div>
              <div aria-live="polite">{result && <FormStatus result={result} className="mt-6" />}</div>
            </form>
          </Reveal>
        </div>
      </section>

      {/* Map */}
      <section className="bg-white pb-20" aria-labelledby="map-heading">
        <div className="container-x">
          <div className="flex flex-col gap-2 py-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="map-heading" className="text-2xl font-bold text-ink">
                Find us
              </h2>
              <p className="mt-1 text-muted">{company.contact.address}</p>
            </div>
            <a href={mapLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-500 hover:text-brand-600">
              Get directions <ExternalLink className="size-4" aria-hidden="true" />
            </a>
          </div>
          <div className="relative overflow-hidden rounded-3xl bg-surface ring-1 ring-line">
            {/* Shown behind the map, and visible if the embed is blocked or offline. */}
            <div className="grid-pattern-light absolute inset-0 flex flex-col items-center justify-center gap-2 text-center" aria-hidden="true">
              <MapPin className="size-8 text-brand-500" />
              <p className="font-semibold text-ink">{company.contact.address}</p>
            </div>
            <iframe
              title={`Map showing ${company.contact.address}`}
              src={mapSrc}
              className="relative h-[380px] w-full border-0 sm:h-[440px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  )
}
