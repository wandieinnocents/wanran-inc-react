/** Accessible filter pills (toggle buttons with aria-pressed). */
export default function FilterTabs({ options, value, onChange, label }) {
  return (
    <div role="group" aria-label={label} className="pt-px pb-2">
      <div className="flex flex-wrap gap-2 max-lg:justify-center">
        {options.map((o) => {
          const active = value === o.value
          return (
            <button
              key={o.value}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(o.value)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-all ${active ? 'bg-navy-900 text-white shadow-soft' : 'bg-white text-ink ring-1 ring-line hover:text-ink hover:ring-slate-300'}`}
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
