import { ArrowDown, Clock, ExternalLink, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react'
import Seo from '../../seo/Seo'
import { breadcrumbLd, organizationLd } from '../../seo/jsonLd'
import PageHero from '../../components/layout/PageHero'
import Button from '../../components/ui/Button'
import Reveal from '../../components/ui/Reveal'
import WhatsAppButton from '../../components/ui/WhatsAppButton'
import { WhatsAppIcon } from '../../components/ui/BrandIcons'
import { SelectField, TextAreaField, TextField } from '../../components/forms/Fields'
import FormStatus from '../../components/forms/FormStatus'
import CTASection from '../../components/sections/CTASection'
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

/** +256790022849 -> +256 790 022 849 */
const whatsappDisplay = `+${company.contact.whatsapp.replace(/(\d{3})(?=\d)/g, '$1 ')}`

const serviceOptions = [...services.map((s) => s.title), 'Other / not sure']

/** One row in the dark contact panel. */
function ContactItem({ icon: IconCmp, title, children }) {
  return (
    <li className="flex gap-3 py-4 max-sm:flex-col max-sm:items-center sm:gap-4 sm:py-5">
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-accent-400 ring-1 ring-white/10">
        <IconCmp className="size-5" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <h3 className="font-sans text-sm font-medium text-slate-400">{title}</h3>
        <div className="mt-1 space-y-1 font-semibold text-white">{children}</div>
      </div>
    </li>
  )
}

export default function Contact() {
  const { field, handleSubmit, submitting, result, formRef } = useForm({
    initial: { name: '', email: '', phone: '', service: '', budget: '', message: '' },
    rules,
    onSubmit: submitContact,
  })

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
        image="/images/consulting-meeting.webp"
        imageAlt="Two colleagues celebrating across a meeting table"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button href="#contact-form" external={false} size="lg">
            Send a Message <ArrowDown className="size-4" aria-hidden="true" />
          </Button>
          <WhatsAppButton size="lg" label="Chat on WhatsApp" />
        </div>
      </PageHero>

      {/* Contact panel: dark details beside the form */}
      <section id="contact-form" className="section scroll-mt-16 bg-surface">
        <div className="container-x">
          <Reveal className="grid overflow-hidden rounded-3xl bg-white shadow-lift ring-1 ring-line lg:grid-cols-[0.85fr_1.15fr]">
            <div className="dark-surface relative overflow-hidden bg-navy-900 p-6 sm:p-10">
              <div className="grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" aria-hidden="true" />
              <div className="pointer-events-none absolute -right-32 -bottom-32 size-96 rounded-full bg-brand-500/30 blur-[110px]" aria-hidden="true" />
              <div className="relative">
                <h2 className="text-2xl font-bold text-white">Get in touch</h2>
                <p className="text-base font-normal mt-2 leading-relaxed text-slate-300">Reach us directly on any of the channels below. WhatsApp is usually the quickest way to start a conversation.</p>
                <ul className="mt-5 divide-white/10 max-md:divide-y md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:gap-x-8 lg:divide-y">
                  <ContactItem icon={WhatsAppIcon} title="WhatsApp">
                    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-1 transition-colors hover:text-accent-300">
                      {whatsappDisplay} <ExternalLink className="size-3.5 opacity-70" aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </ContactItem>
                  <ContactItem icon={Phone} title="Phone">
                    {company.contact.phones.map((p) => (
                      <a key={p.tel} href={`tel:${p.tel}`} className="block py-1 transition-colors hover:text-accent-300">
                        {p.display} <span className="text-xs font-normal text-slate-400">({p.label})</span>
                      </a>
                    ))}
                  </ContactItem>
                  <ContactItem icon={Mail} title="Email">
                    <a href={`mailto:${company.contact.email}`} className="block py-1 text-sm [overflow-wrap:anywhere] transition-colors min-[400px]:text-base hover:text-accent-300">
                      {company.contact.email}
                    </a>
                  </ContactItem>
                  <ContactItem icon={MapPin} title="Location">
                    <p>{company.contact.address}</p>
                  </ContactItem>
                  <ContactItem icon={Clock} title="Response">
                    <p className="text-base font-normal text-slate-300">We aim to respond to enquiries as soon as possible during business days.</p>
                  </ContactItem>
                </ul>
              </div>
            </div>

            <form ref={formRef} onSubmit={handleSubmit} noValidate className="p-6 sm:p-10" aria-labelledby="contact-form-title">
              <h2 id="contact-form-title" className="text-2xl font-bold text-ink">
                Send us a message
              </h2>
              <p className="text-base font-normal mt-2 text-muted">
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
                  className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-brand-500 px-7 font-semibold text-white shadow-glow transition-colors hover:bg-brand-600 disabled:opacity-60"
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

      {/* WhatsApp replaces the default "Contact Us" button, which would link back to this page */}
      <CTASection whatsappContext="general" />
    </>
  )
}
