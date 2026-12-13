import { ChevronDown } from 'lucide-react'

const control =
  'w-full rounded-xl border bg-white px-4 text-[0.9375rem] text-ink placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-4'
const ok = 'border-line hover:border-slate-300 focus:border-brand-500 focus:ring-brand-500/15'
const bad = 'border-red-400 focus:border-red-500 focus:ring-red-500/15'

function Label({ id, label, required, optional }) {
  return (
    <label htmlFor={id} className="mb-2 flex items-center gap-1 text-sm font-semibold text-ink">
      {label}
      {required && (
        <span className="text-red-500" aria-hidden="true">
          *
        </span>
      )}
      {optional && <span className="font-normal text-muted">(optional)</span>}
    </label>
  )
}

function ErrorText({ id, error }) {
  if (!error) return null
  return (
    <p id={`${id}-error`} className="mt-1.5 text-sm text-red-600">
      {error}
    </p>
  )
}

const aria = (id, error, hint) => ({
  'aria-invalid': error ? true : undefined,
  'aria-describedby': [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(' ') || undefined,
})

export function TextField({ id, label, required, optional, error, hint, className = '', ...props }) {
  return (
    <div className={className}>
      <Label id={id} label={label} required={required} optional={optional} />
      <input id={id} name={id} required={required} className={`${control} h-12 ${error ? bad : ok}`} {...aria(id, error, hint)} {...props} />
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      )}
      <ErrorText id={id} error={error} />
    </div>
  )
}

export function SelectField({ id, label, required, optional, error, options, placeholder = 'Select an option', className = '', ...props }) {
  return (
    <div className={className}>
      <Label id={id} label={label} required={required} optional={optional} />
      <div className="relative">
        <select id={id} name={id} required={required} className={`${control} h-12 appearance-none pr-11 ${error ? bad : ok}`} {...aria(id, error)} {...props}>
          <option value="">{placeholder}</option>
          {options.map((o) => {
            const value = typeof o === 'string' ? o : o.value
            const text = typeof o === 'string' ? o : o.label
            return (
              <option key={value} value={value}>
                {text}
              </option>
            )
          })}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
      </div>
      <ErrorText id={id} error={error} />
    </div>
  )
}

export function TextAreaField({ id, label, required, optional, error, className = '', rows = 5, maxLength, value = '', ...props }) {
  return (
    <div className={className}>
      <Label id={id} label={label} required={required} optional={optional} />
      <textarea
        id={id}
        name={id}
        rows={rows}
        required={required}
        maxLength={maxLength}
        value={value}
        className={`${control} resize-y py-3 leading-relaxed ${error ? bad : ok}`}
        {...aria(id, error)}
        {...props}
      />
      <div className="flex items-start justify-between gap-4">
        <ErrorText id={id} error={error} />
        {maxLength && (
          <p className="mt-1.5 ml-auto text-xs text-muted tabular-nums" aria-hidden="true">
            {value.length}/{maxLength}
          </p>
        )}
      </div>
    </div>
  )
}
