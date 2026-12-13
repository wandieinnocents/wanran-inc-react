import { Info } from 'lucide-react'

/** Quiet, honest label for demonstration / draft content. */
export default function Notice({ children, className = '' }) {
  return (
    <p className={`flex items-start gap-2.5 text-sm leading-relaxed text-muted ${className}`} role="note">
      <Info className="mt-0.5 size-4 shrink-0 text-slate-400" aria-hidden="true" />
      <span>{children}</span>
    </p>
  )
}

export function Tag({ children, tone = 'neutral', className = '' }) {
  const tones = {
    neutral: 'bg-slate-100 text-slate-600 ring-slate-200',
    amber: 'bg-slate-100 text-slate-600 ring-slate-200',
    blue: 'bg-brand-50 text-brand-600 ring-brand-100',
    white: 'bg-white/90 text-navy-900 ring-white/60 backdrop-blur',
  }
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${tones[tone]} ${className}`}>
      {children}
    </span>
  )
}
