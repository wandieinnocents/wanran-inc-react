import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, X } from 'lucide-react'

// 16px text below xl: iOS zooms the page when a smaller field is focused
const control =
  'w-full rounded-xl border bg-white px-4 text-base text-ink xl:text-[0.9375rem] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-4'
const ok = 'border-line hover:border-slate-300 focus:border-brand-500 focus:ring-brand-500/15'
const bad = 'border-red-400 focus:border-red-500 focus:ring-red-500/15'

function Label({ id, label, required, optional }) {
  return (
    <label htmlFor={id} className="mb-2 flex items-center gap-1 text-sm max-sm:justify-center font-semibold text-ink">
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

/**
 * Dropdown of checkboxes. `value` is an array, and onChange receives the same
 * { target: { value } } shape as a native field so it works with useForm.
 */
export function MultiSelectField({ id, label, required, optional, error, options, placeholder = 'Select one or more', className = '', value = [], onChange, onBlur }) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)
  const triggerRef = useRef(null)

  const toggle = (option) => onChange({ target: { value: value.includes(option) ? value.filter((v) => v !== option) : [...value, option] } })

  useEffect(() => {
    if (!open) return
    const leave = (e) => {
      if (wrapRef.current?.contains(e.target)) return
      // pressing an option first focuses the nearest focusable ancestor (<main>), which is not leaving
      if (e.type === 'focusin' && e.target.contains(wrapRef.current)) return
      setOpen(false)
      onBlur?.()
    }
    document.addEventListener('mousedown', leave)
    document.addEventListener('focusin', leave)
    return () => {
      document.removeEventListener('mousedown', leave)
      document.removeEventListener('focusin', leave)
    }
  }, [open, onBlur])

  const onKeyDown = (e) => {
    if (e.key !== 'Escape' || !open) return
    setOpen(false)
    triggerRef.current?.focus()
  }

  return (
    <div className={className}>
      <Label id={id} label={label} required={required} optional={optional} />
      <div ref={wrapRef} className="relative" onKeyDown={onKeyDown}>
        <button
          ref={triggerRef}
          id={id}
          name={id}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={`${id}-options`}
          className={`${control} flex h-12 items-center justify-between gap-3 text-left ${error ? bad : ok}`}
          {...aria(id, error)}
        >
          <span className="truncate">{value.length ? `${value.length} selected` : placeholder}</span>
          <ChevronDown className={`size-4 shrink-0 text-muted transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
        {open && (
          <div id={`${id}-options`} role="group" aria-label={label} className="absolute inset-x-0 top-full z-20 mt-2 max-h-80 overflow-y-auto rounded-xl bg-white p-2 shadow-lift ring-1 ring-line">
            {options.map((o) => (
              <label key={o} className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-[0.9375rem] text-ink hover:bg-surface has-checked:bg-brand-50 has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-brand-500">
                <input type="checkbox" checked={value.includes(o)} onChange={() => toggle(o)} className="peer sr-only" />
                <span className="grid size-5 shrink-0 place-items-center rounded-md border border-slate-300 bg-white text-transparent peer-checked:border-brand-500 peer-checked:bg-brand-500 peer-checked:text-white" aria-hidden="true">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                {o}
              </label>
            ))}
          </div>
        )}
      </div>
      {value.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2 max-sm:justify-center" aria-label="Selected">
          {value.map((v) => (
            <li key={v} className="inline-flex items-center gap-1 rounded-full bg-brand-50 py-1 pr-1 pl-3 text-sm font-medium text-ink ring-1 ring-brand-100">
              {v}
              <button type="button" onClick={() => toggle(v)} aria-label={`Remove ${v}`} className="grid size-6 shrink-0 place-items-center rounded-full hover:bg-brand-100">
                <X className="size-3.5" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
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
