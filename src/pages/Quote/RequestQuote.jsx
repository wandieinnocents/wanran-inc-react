import { useSearchParams } from 'react-router-dom'
import { ArrowDown, CheckCircle2, ClipboardList, Loader2, MessagesSquare, Phone, Send, Sparkles } from 'lucide-react'
import Seo from '../../seo/Seo'
import { breadcrumbLd } from '../../seo/jsonLd'
import PageHero from '../../components/layout/PageHero'
import Button from '../../components/ui/Button'
import Reveal from '../../components/ui/Reveal'
import WhatsAppButton from '../../components/ui/WhatsAppButton'
import { MultiSelectField, SelectField, TextAreaField, TextField } from '../../components/forms/Fields'
import FormStatus from '../../components/forms/FormStatus'
import useForm from '../../hooks/useForm'
import { budgetOptions, company, timelineOptions } from '../../data/company'
import { getService, services } from '../../data/services'
import { submitQuote } from '../../services/enquiryService'

const crumbs = [{ label: 'Home', to: '/' }, { label: 'Request a Quote' }]

/** In the order the fields appear: a failed submit focuses the first invalid one. */
const rules = {
  service: { required: 'at least one service', select: true },
  description: { required: 'Project description', min: 20, max: 5000 },
  notes: { max: 2000 },
  name: { required: 'Full name', max: 190 },
  email: { required: 'Email address', email: true },
  phone: { required: 'Phone number', phone: true },
}

const steps = [
  { icon: ClipboardList, title: 'Share your requirements', text: 'Tell us about your goals, scope and timeline.' },
  { icon: MessagesSquare, title: 'We discuss the details', text: 'Our team reviews your needs and may ask a few questions.' },
  { icon: Sparkles, title: 'Receive a proposal', text: 'We recommend an approach with a clear quotation.' },
]

function FormSection({ number, title, text, children }) {
  return (
    <div className="border-t border-line px-6 py-8 sm:px-10 sm:py-10">
      <fieldset className="min-w-0">
        <legend className="flex items-center gap-4 max-sm:w-full max-sm:flex-col max-sm:gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-500 font-display font-bold text-white" aria-hidden="true">
            {number}
          </span>
          <span>
            <span className="block font-display text-xl font-bold tracking-tight text-ink">{title}</span>
            <span className="block text-sm text-muted">{text}</span>
          </span>
        </legend>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">{children}</div>
      </fieldset>
    </div>
  )
}

export default function RequestQuote() {
  const [params] = useSearchParams()
  const preselected = getService(params.get('service') || '')?.title || ''

  const { field, handleSubmit, submitting, result, formRef } = useForm({
    initial: { name: '', company: '', email: '', phone: '', service: preselected ? [preselected] : [], budget: '', timeline: '', description: '', notes: '' },
    rules,
    onSubmit: submitQuote,
  })

  return (
    <>
      <Seo
        title="Request a Quote"
        description="Tell Wandie Global Inc. about your project. Request a quote for websites, software, mobile apps, UI/UX, branding, e-commerce, hosting, ICT consultancy or training."
        jsonLd={breadcrumbLd(crumbs)}
      />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Request a quote"
        title="Tell Us About Your Project."
        intro="Every successful project begins with understanding your vision. Share your requirements with us and our team will be able to understand how best to support your goals."
        image="/images/business-meeting.webp"
        imageAlt="Team planning a project with sticky notes on a whiteboard"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button href="#quote-form" external={false} size="lg">
            Start Your Request <ArrowDown className="size-4" aria-hidden="true" />
          </Button>
          <WhatsAppButton size="lg" label="Chat on WhatsApp" />
        </div>
      </PageHero>

      <section id="quote-form" className="section scroll-mt-16 bg-surface">
        <div className="container-x grid gap-8 lg:grid-cols-[1fr_360px]">
          <Reveal>
            <form ref={formRef} onSubmit={handleSubmit} noValidate className="overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-line" aria-labelledby="quote-form-title">
              <div className="px-6 py-7 sm:px-10 sm:py-8">
                <h2 id="quote-form-title" className="text-2xl font-bold text-ink sm:text-3xl">
                  Project details
                </h2>
                <p className="text-base font-normal mt-2 text-muted">
                  Three short steps. Fields marked <span className="text-red-500">*</span> are required.
                </p>
              </div>

              <FormSection number="1" title="What do you need?" text="Choose one or more services.">
                <MultiSelectField
                  id="service"
                  label="Services Required"
                  required
                  options={services.map((s) => s.title)}
                  placeholder="Select services"
                  {...field('service')}
                  className="sm:col-span-2"
                />
              </FormSection>

              <FormSection number="2" title="About the project" text="A few lines are enough to get started.">
                <SelectField id="budget" label="Estimated Budget" optional options={budgetOptions} placeholder="Select a range" {...field('budget')} />
                <SelectField id="timeline" label="Timeline" optional options={timelineOptions} placeholder="Select a timeline" {...field('timeline')} />
                <TextAreaField
                  id="description"
                  label="Project Description"
                  required
                  rows={5}
                  maxLength={5000}
                  placeholder="Describe what you want to achieve, the main features or materials needed, and who will use it…"
                  {...field('description')}
                  className="sm:col-span-2"
                />
                <TextAreaField
                  id="notes"
                  label="Additional Notes"
                  optional
                  rows={2}
                  maxLength={2000}
                  placeholder="Anything else we should know?"
                  {...field('notes')}
                  className="sm:col-span-2"
                />
              </FormSection>

              <FormSection number="3" title="Your details" text="So we know who to reply to.">
                <TextField id="name" label="Full Name" required autoComplete="name" {...field('name')} />
                <TextField id="company" label="Organisation / Company" optional autoComplete="organization" {...field('company')} />
                <TextField id="email" label="Email Address" type="email" required autoComplete="email" placeholder="you@company.com" {...field('email')} />
                <TextField id="phone" label="Phone Number" type="tel" required autoComplete="tel" placeholder="+256 700 000 000" {...field('phone')} />
              </FormSection>

              <div className="border-t border-line bg-surface/70 px-6 py-7 sm:px-10">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-14 w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-brand-500 px-8 font-semibold text-white shadow-[0_10px_30px_-12px_rgb(37_99_235/0.7)] transition-colors hover:bg-brand-600 disabled:opacity-60"
                >
                  {submitting ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Send className="size-4" aria-hidden="true" />}
                  {submitting ? 'Submitting…' : 'Submit Project Enquiry'}
                </button>
                <div aria-live="polite">{result && <FormStatus result={result} className="mt-6" />}</div>
              </div>
            </form>
          </Reveal>

          <aside className="grid gap-6 md:max-lg:grid-cols-2 lg:sticky lg:top-24 lg:self-start">
            <Reveal delay={0.05} className="dark-surface relative overflow-hidden rounded-3xl bg-navy-900 p-7 text-white sm:p-8">
              <div className="pointer-events-none absolute -right-24 -bottom-24 size-72 rounded-full bg-brand-500/30 blur-[90px]" aria-hidden="true" />
              <h2 className="relative text-xl font-bold">What happens next?</h2>
              <ol className="relative mt-7">
                {steps.map((s, i) => (
                  <li key={s.title} className="relative flex gap-4 pb-8 last:pb-0 max-sm:flex-col max-sm:items-center max-sm:gap-3">
                    {i < steps.length - 1 && <span className="absolute top-11 bottom-0 left-[1.375rem] w-px bg-white/15 max-sm:hidden" aria-hidden="true" />}
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 text-accent-400 ring-1 ring-white/15">
                      <s.icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-sans font-semibold tracking-normal">{s.title}</h3>
                      <p className="text-base font-normal mt-1 leading-relaxed text-slate-300">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={0.1} className="rounded-3xl bg-white p-7 shadow-soft ring-1 ring-line sm:p-8">
              <h2 className="text-xl font-bold text-ink">Prefer to talk?</h2>
              <p className="text-base font-normal mt-2 leading-relaxed text-muted">Chat with our team or call us directly.</p>
              <div className="mt-5 grid gap-3">
                <WhatsAppButton className="w-full" />
                <Button href={`tel:${company.contact.phones[0].tel}`} variant="secondary" className="w-full">
                  <Phone className="size-4" aria-hidden="true" /> {company.contact.phones[0].display}
                </Button>
              </div>
              <ul className="mt-6 space-y-2.5 border-t border-line pt-6 text-sm text-ink">
                {['Requirements reviewed by our team', 'Clear scope and next steps', 'Solutions tailored to your needs'].map((t) => (
                  <li key={t} className="flex items-center gap-2.5 text-left">
                    <CheckCircle2 className="size-4 shrink-0 text-brand-500" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  )
}
