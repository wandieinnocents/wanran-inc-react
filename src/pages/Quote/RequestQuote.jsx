import { useSearchParams } from 'react-router-dom'
import { CheckCircle2, ClipboardList, Loader2, MessagesSquare, Send, Sparkles } from 'lucide-react'
import Seo from '../../seo/Seo'
import { breadcrumbLd } from '../../seo/jsonLd'
import PageHero from '../../components/layout/PageHero'
import Reveal from '../../components/ui/Reveal'
import WhatsAppButton from '../../components/ui/WhatsAppButton'
import { SelectField, TextAreaField, TextField } from '../../components/forms/Fields'
import FormStatus from '../../components/forms/FormStatus'
import useForm from '../../hooks/useForm'
import { budgetOptions, company, timelineOptions } from '../../data/company'
import { getService, services } from '../../data/services'
import { submitQuote } from '../../services/enquiryService'

const crumbs = [{ label: 'Home', to: '/' }, { label: 'Request a Quote' }]

const rules = {
  name: { required: 'Full name', max: 190 },
  email: { required: 'Email address', email: true },
  phone: { required: 'Phone number', phone: true },
  service: { required: 'the service you need', select: true },
  description: { required: 'Project description', min: 20, max: 5000 },
  notes: { max: 2000 },
}

const steps = [
  { icon: ClipboardList, title: 'Share your requirements', text: 'Tell us about your goals, scope and timeline.' },
  { icon: MessagesSquare, title: 'We discuss the details', text: 'Our team reviews your needs and may ask a few questions.' },
  { icon: Sparkles, title: 'Receive a proposal', text: 'We recommend an approach with a clear quotation.' },
]

function FormSection({ number, title, children }) {
  return (
    <fieldset className="border-t border-line pt-8 first:border-t-0 first:pt-0">
      <legend className="flex items-center gap-3 text-lg font-bold text-ink">
        <span className="grid size-8 place-items-center rounded-full bg-brand-50 font-display text-sm text-brand-500">{number}</span>
        {title}
      </legend>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">{children}</div>
    </fieldset>
  )
}

export default function RequestQuote() {
  const [params] = useSearchParams()
  const preselected = getService(params.get('service') || '')?.title || ''

  const { field, handleSubmit, submitting, result, formRef } = useForm({
    initial: { name: '', company: '', email: '', phone: '', service: preselected, budget: '', timeline: '', description: '', notes: '' },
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
      />

      <section className="section bg-surface">
        <div className="container-x grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12">
          <Reveal>
            <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-8 rounded-3xl bg-white p-6 shadow-soft ring-1 ring-line sm:p-10" aria-label="Project enquiry form">
              <p className="text-sm text-muted">
                Fields marked <span className="text-red-500">*</span> are required.
              </p>
              <FormSection number="1" title="Your details">
                <TextField id="name" label="Full Name" required autoComplete="name" {...field('name')} />
                <TextField id="company" label="Organisation / Company" optional autoComplete="organization" {...field('company')} />
                <TextField id="email" label="Email Address" type="email" required autoComplete="email" {...field('email')} />
                <TextField id="phone" label="Phone Number" type="tel" required autoComplete="tel" placeholder="+256 700 000 000" {...field('phone')} />
              </FormSection>

              <FormSection number="2" title="Your project">
                <SelectField
                  id="service"
                  label="Service Required"
                  required
                  options={services.map((s) => s.title)}
                  placeholder="Select a service"
                  {...field('service')}
                  className="sm:col-span-2"
                />
                <SelectField id="budget" label="Estimated Project Budget" optional options={budgetOptions} placeholder="Select a range" {...field('budget')} />
                <SelectField id="timeline" label="Project Timeline" optional options={timelineOptions} placeholder="Select a timeline" {...field('timeline')} />
                <TextAreaField
                  id="description"
                  label="Project Description"
                  required
                  rows={6}
                  maxLength={5000}
                  placeholder="Describe what you want to achieve, the main features or materials needed, and who will use it…"
                  {...field('description')}
                  className="sm:col-span-2"
                />
                <TextAreaField
                  id="notes"
                  label="Additional Notes"
                  optional
                  rows={3}
                  maxLength={2000}
                  placeholder="Anything else we should know?"
                  {...field('notes')}
                  className="sm:col-span-2"
                />
              </FormSection>

              <div className="flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-muted sm:max-w-xs">Your details are used only to respond to your enquiry. See our privacy policy.</p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-brand-500 px-8 font-semibold text-white shadow-glow transition-colors hover:bg-brand-600 disabled:opacity-60"
                >
                  {submitting ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Send className="size-4" aria-hidden="true" />}
                  {submitting ? 'Submitting…' : 'Submit Project Enquiry'}
                </button>
              </div>
              <div aria-live="polite">{result && <FormStatus result={result} />}</div>
            </form>
          </Reveal>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <Reveal delay={0.05} className="dark-surface rounded-3xl bg-navy-900 p-7 text-white">
              <h2 className="text-lg font-bold">What happens next?</h2>
              <ol className="mt-6 space-y-6">
                {steps.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-accent-400">
                      <s.icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold">
                        <span className="text-accent-400">{i + 1}.</span> {s.title}
                      </p>
                      <p className="mt-1 text-sm text-slate-400">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal delay={0.1} className="rounded-3xl bg-white p-7 ring-1 ring-line">
              <h2 className="text-lg font-bold text-ink">Prefer to talk?</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">Chat with our team directly or call us on {company.contact.phones[0].display}.</p>
              <WhatsAppButton className="mt-5 w-full" />
              <ul className="mt-6 space-y-2.5 text-sm text-slate-700">
                {['Requirements reviewed by our team', 'Clear scope and next steps', 'Solutions tailored to your needs'].map((t) => (
                  <li key={t} className="flex items-center gap-2.5">
                    <CheckCircle2 className="size-4 text-brand-500" aria-hidden="true" />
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
