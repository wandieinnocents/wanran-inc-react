import Breadcrumbs from './Breadcrumbs'
import Reveal from '../ui/Reveal'

/**
 * Dark hero used by inner pages. Optional `image` renders as a framed photo on
 * the right from tablets up.
 */
export default function PageHero({ eyebrow, title, intro, breadcrumbs, children, image, imageAlt }) {
  const hasSide = Boolean(image)
  return (
    <section className="dark-surface relative overflow-hidden bg-navy-900 pt-28 pb-14 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-24">
      <div className="grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-40 right-[-10%] size-[520px] rounded-full bg-brand-500/25 blur-[120px]" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-[-30%] left-[-10%] size-[420px] rounded-full bg-accent-400/10 blur-[120px]" aria-hidden="true" />

      <div className={`container-x relative grid gap-8 lg:gap-12 ${hasSide ? 'md:grid-cols-[1.45fr_1fr] md:items-center lg:grid-cols-[1.15fr_1fr]' : ''}`}>
        <div className={hasSide ? '' : 'max-w-3xl'}>
          {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
          <Reveal>
            {eyebrow && (
              <p className="eyebrow eyebrow-dark mt-8">
                <span className="h-px w-6 bg-accent-400" aria-hidden="true" />
                {eyebrow}
              </p>
            )}
            <h1 className={`mt-4 text-[2rem] leading-[1.12] font-extrabold text-white min-[400px]:text-4xl sm:text-5xl xl:text-[3.4rem] ${hasSide ? 'md:text-4xl lg:text-5xl' : ''}`}>{title}</h1>
            {intro && <p className="text-base font-normal mt-5 max-w-2xl leading-relaxed text-slate-300">{intro}</p>}
          </Reveal>
          {children && <div className="mt-7 sm:mt-9">{children}</div>}
        </div>

        {image && (
          <Reveal delay={0.1} className="relative hidden md:block">
            <div className="absolute -inset-4 rounded-[2rem] bg-linear-to-br from-brand-500/30 to-accent-400/10 blur-2xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-3xl ring-1 ring-white/15">
              <img src={image} alt={imageAlt} className="aspect-4/3 w-full object-cover" fetchPriority="high" />
              <div className="absolute inset-0 bg-linear-to-t from-navy-900/50 to-transparent" aria-hidden="true" />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
