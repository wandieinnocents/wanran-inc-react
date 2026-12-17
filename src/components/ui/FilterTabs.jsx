/** Accessible filter pills (toggle buttons with aria-pressed). */
export default function FilterTabs({ options, value, onChange, label }) {
  return (
    <div role="group" aria-label={label} className="-mx-5 overflow-x-auto px-5 pt-px pb-2 sm:mx-0 sm:overflow-visible sm:px-0">
      <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
        {options.map((o) => {
          const active = value === o.value
          return (
            <button
              key={o.value}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(o.value)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-all ${active ? 'bg-navy-900 text-white shadow-soft' : 'bg-white text-slate-700 ring-1 ring-line hover:text-ink hover:ring-slate-300'}`}
            >
              {o.label}
              {o.count !== undefined && (
                <span className={`rounded-full px-1.5 text-xs tabular-nums ${active ? 'bg-white/15' : 'bg-surface text-muted'}`}>{o.count}</span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
