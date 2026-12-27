import { useId, useState } from 'react'
import { Plus } from 'lucide-react'

/** Accessible FAQ accordion: buttons with aria-expanded controlling regions. */
export default function Accordion({ items, defaultOpen = 0, dark = false }) {
  const [open, setOpen] = useState(defaultOpen)
  const baseId = useId()

  return (
    <div className={`divide-y rounded-2xl border ${dark ? 'divide-white/10 border-white/10 bg-white/[0.03]' : 'divide-line border-line bg-white shadow-soft'}`}>
      {items.map((item, i) => {
        const isOpen = open === i
        const btnId = `${baseId}-b${i}`
        const panelId = `${baseId}-p${i}`
        return (
          <div key={item.question}>
            <h3 className="font-sans">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className={`flex w-full items-center justify-between gap-6 px-5 py-5 text-left text-base max-sm:text-center font-semibold transition-colors sm:px-7 ${dark ? 'text-white hover:text-accent-300' : 'text-ink hover:text-brand-500'}`}
              >
                <span className="max-sm:flex-1">{item.question}</span>
                <span
                  className={`grid size-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${isOpen ? 'rotate-45 bg-brand-500 text-white' : dark ? 'bg-white/10 text-white' : 'bg-surface text-ink'}`}
                >
                  <Plus className="size-4" aria-hidden="true" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <p className={`text-base font-normal px-5 pb-6 leading-relaxed sm:px-7 ${dark ? 'text-slate-300' : 'text-muted'}`}>{item.answer}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
