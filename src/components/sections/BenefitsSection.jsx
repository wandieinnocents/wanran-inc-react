import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

/**
 * Dark benefits band for service pages. The icon sits beside its title, and an
 * incomplete last row is centred. `columns` is the desktop column count (3 or 4).
 */
export default function BenefitsSection({ eyebrow, title, items, columns = 3 }) {
  const width = columns === 4 ? 'xl:w-[calc((100%-3rem)/4)]' : 'lg:w-[calc((100%-2rem)/3)]'
  return (
    <section className="section dark-surface relative overflow-hidden bg-navy-900" aria-labelledby="benefits-heading">
      <div className="grid-pattern pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" aria-hidden="true" />
      <div className="container-x relative">
        <div id="benefits-heading">
          <SectionHeading dark eyebrow={eyebrow} title={title} />
        </div>
        <ul className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-12 sm:gap-4">
          {items.map((b, i) => (
            <Reveal
              as="li"
              key={b.title}
              delay={(i % columns) * 0.05}
              className={`group w-full rounded-2xl bg-white/[0.04] p-5 ring-1 ring-white/10 transition-colors duration-300 hover:bg-white/[0.07] hover:ring-brand-400/50 sm:w-[calc((100%-1rem)/2)] sm:p-6 ${width}`}
            >
              <div className="flex items-center gap-4 max-sm:flex-col">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-linear-to-br from-brand-500 to-accent-400 text-white">
                  <Icon name={b.icon} className="size-5" />
                </span>
                <h3 className="font-sans text-base leading-snug font-semibold text-white">{b.title}</h3>
              </div>
              {b.text && <p className="text-base font-normal mt-4 leading-relaxed text-slate-400">{b.text}</p>}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
