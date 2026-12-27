import { ArrowRight, Mail, Phone } from 'lucide-react'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import WhatsAppButton from '../ui/WhatsAppButton'
import { company } from '../../data/company'

/** Full-width call to action band. */
export default function CTASection({
  title = "Let's Build Something Great Together.",
  text = 'Have an idea, a business challenge or a project that needs a technology partner? Let Wandie Global Inc. help you turn your vision into a practical digital solution.',
  primary = { label: 'Start a Project', to: '/request-quote' },
  secondary = { label: 'Contact Us', to: '/contact' },
  whatsappContext,
}) {
  const phone = company.contact.phones[0]
  return (
    <section className="dark-surface relative overflow-hidden bg-linear-to-br from-navy-900 via-brand-600 to-brand-500">
      <div className="grid-pattern pointer-events-none absolute inset-0 opacity-70 [mask-image:linear-gradient(to_right,black,transparent_85%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-32 right-[-10%] size-[30rem] rounded-full bg-accent-400/30 blur-[120px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-40 left-[20%] size-[26rem] rounded-full bg-navy-950/60 blur-[120px]" aria-hidden="true" />

      <div className="container-x relative grid items-center gap-8 py-10 sm:py-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16 lg:py-14">
        <Reveal className="text-center lg:text-left">
          <p className="eyebrow eyebrow-dark justify-center text-accent-300 lg:justify-start">
            <span className="h-px w-6 bg-accent-300" aria-hidden="true" />
            Ready when you are
          </p>
          <h2 className="mt-4 text-3xl leading-tight font-bold text-white sm:text-4xl xl:text-5xl">{title}</h2>
          <p className="text-base font-normal mx-auto mt-5 max-w-2xl leading-relaxed text-blue-100/90 lg:mx-0">{text}</p>
        </Reveal>

        <Reveal delay={0.1} className="rounded-3xl bg-white/10 p-5 ring-1 ring-white/20 backdrop-blur-md sm:p-8">
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Button to={primary.to} variant="white" size="lg" className="w-full">
              {primary.label}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Button>
            {whatsappContext ? (
              <WhatsAppButton context={whatsappContext} size="lg" className="w-full" />
            ) : (
              <Button to={secondary.to} variant="ghostLight" size="lg" className="w-full">
                {secondary.label}
              </Button>
            )}
          </div>
          <div className="mt-5 grid border-t border-white/15 pt-3 text-sm sm:grid-cols-2 lg:grid-cols-1">
            <a href={`tel:${phone.tel}`} className="flex min-h-11 items-center justify-center gap-2.5 text-blue-50 transition-colors hover:text-white">
              <Phone className="size-4 shrink-0 text-accent-300" aria-hidden="true" />
              {phone.display}
            </a>
            <a href={`mailto:${company.contact.email}`} className="flex min-h-11 min-w-0 items-center justify-center gap-2.5 text-blue-50 transition-colors hover:text-white">
              <Mail className="size-4 shrink-0 text-accent-300" aria-hidden="true" />
              <span className="truncate">{company.contact.email}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
