import { AlertTriangle, CheckCircle2, Mail, Phone } from 'lucide-react'
import { company } from '../../data/company'
import { whatsappLink } from '../../utils/whatsapp'
import { WhatsAppIcon } from '../ui/BrandIcons'

/** Feedback after a submission attempt. Success is shown only when ok === true. */
export default function FormStatus({ result, dark = false, compact = false, context = 'general', className = '' }) {
  if (!result) return null

  if (result.ok) {
    return (
      <div role="status" className={`flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 ${className}`}>
        <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
        <p>{result.message}</p>
      </div>
    )
  }

  if (compact) {
    return (
      <p role="status" className={`text-sm ${dark ? 'text-amber-200' : 'text-amber-800'} ${className}`}>
        {result.message}
      </p>
    )
  }

  return (
    <div role="alert" className={`rounded-2xl border border-amber-200 bg-amber-50 p-5 text-amber-950 ${className}`}>
      <div className="flex items-start gap-3 max-sm:flex-col max-sm:items-center">
        <AlertTriangle className="mt-0.5 size-5 shrink-0 text-amber-600" aria-hidden="true" />
        <div>
          <p className="font-semibold">Your message has not been sent</p>
          <p className="mt-1 text-sm leading-relaxed">{result.message}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2 max-sm:justify-center sm:pl-8">
        <a
          href={whatsappLink({ context })}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#1FA855] px-4 py-2 text-sm font-semibold text-white hover:bg-[#178a45]"
        >
          <WhatsAppIcon className="size-4" /> WhatsApp
        </a>
        <a href={`tel:${company.contact.phones[0].tel}`} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink ring-1 ring-amber-200 hover:bg-amber-100">
          <Phone className="size-4" aria-hidden="true" /> {company.contact.phones[0].display}
        </a>
        <a href={`mailto:${company.contact.email}`} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink ring-1 ring-amber-200 hover:bg-amber-100">
          <Mail className="size-4" aria-hidden="true" /> Email us
        </a>
      </div>
    </div>
  )
}
