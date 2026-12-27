import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

/**
 * Overview band below the hero on service pages: a photo beside the
 * heading and description. `imageRight` flips the columns.
 */
export default function ServiceOverview({ service, title, imageRight = false, children }) {
  const [lead, ...rest] = service.description
  return (
    <section className="section bg-white" aria-labelledby="svc-overview">
      <div className="container-x">
        <div className={`grid gap-8 md:items-stretch lg:gap-16 ${imageRight ? 'md:grid-cols-[1.1fr_1fr]' : 'md:grid-cols-[1fr_1.1fr]'}`}>
          {/* Photo follows the height of the copy from tablets up */}
          <Reveal className={`relative min-h-64 overflow-hidden rounded-3xl sm:min-h-80 lg:min-h-[26rem] ${imageRight ? 'md:order-2' : ''}`}>
            <img src={service.overviewImage} alt={service.overviewAlt} loading="lazy" className={`absolute inset-0 size-full object-cover ${service.overviewFocus || ''}`} />
          </Reveal>

          <div className="flex flex-col justify-center lg:py-4">
            <div id="svc-overview">
              <SectionHeading align="left" eyebrow="Overview" title={title} />
            </div>
            <Reveal delay={0.05} className="mt-6">
              <p className="text-base font-normal border-brand-500 leading-relaxed sm:border-l-2 sm:pl-5 text-ink">{lead}</p>
              {rest.map((p) => (
                <p key={p} className="text-base font-normal mt-5 leading-relaxed text-muted">
                  {p}
                </p>
              ))}
            </Reveal>
          </div>
        </div>
        {children}
      </div>
    </section>
  )
}
