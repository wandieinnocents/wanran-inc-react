import Breadcrumbs from './Breadcrumbs'
import Reveal from '../ui/Reveal'

/**
 * Dark hero used by inner pages. Optional `image` renders as a framed photo on
 * the right; `aside` lets a page supply its own right-hand content.
 */
export default function PageHero({ eyebrow, title, intro, breadcrumbs, children, image, imageAlt, aside }) {
  const hasSide = Boolean(image || aside)
  return (
    <section className="dark-surface relative overflow-hidden bg-navy-900 pt-32 pb-20 sm:pt-36 lg:pb-24">
      <div className="grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-40 right-[-10%] size-[520px] rounded-full bg-brand-500/25 blur-[120px]" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-[-30%] left-[-10%] size-[420px] rounded-full bg-accent-400/10 blur-[120px]" aria-hidden="true" />

      <div className={`container-x relative grid gap-12 ${hasSide ? 'lg:grid-cols-[1.15fr_1fr] lg:items-center' : ''}`}>
        <div className={hasSide ? '' : 'max-w-3xl'}>
          {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
          <Reveal>
            {eyebrow && (
              <p className="eyebrow eyebrow-dark mt-8">
                <span className="h-px w-6 bg-accent-400" aria-hidden="true" />
                {eyebrow}
              </p>
            )}
            <h1 className="mt-4 text-4xl leading-[1.1] font-extrabold text-white sm:text-5xl lg:text-[3.4rem]">{title}</h1>
            {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">{intro}</p>}
          </Reveal>
          {children && <div className="mt-9">{children}</div>}
        </div>

        {image && (
          <Reveal delay={0.1} className="relative hidden lg:block">
            <div className="absolute -inset-4 rounded-[2rem] bg-linear-to-br from-brand-500/30 to-accent-400/10 blur-2xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-3xl ring-1 ring-white/15">
              <img src={image} alt={imageAlt} className="aspect-4/3 w-full object-cover" fetchPriority="high" />
              <div className="absolute inset-0 bg-linear-to-t from-navy-900/50 to-transparent" aria-hidden="true" />
            </div>
          </Reveal>
        )}
        {aside}
      </div>
    </section>
  )
}
