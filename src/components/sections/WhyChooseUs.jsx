import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { whyChooseUs } from '../../data/company'

/** Dark section: short intro + photo on the left, glass cards (like the service cards) on the right. */
export default function WhyChooseUs() {
  return (
    <section className="section dark-surface relative overflow-hidden bg-linear-to-b from-navy-950 via-[#111a44] to-navy-950" aria-labelledby="why-heading">
      {/* glowing divider so it reads apart from the navy services section above */}
      <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-violet-400/60 to-transparent" aria-hidden="true" />
      <div className="grid-pattern pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_left,black_10%,transparent_65%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute top-1/4 -right-32 size-96 rounded-full bg-violet-500/20 blur-[120px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 size-96 rounded-full bg-brand-500/20 blur-[120px]" aria-hidden="true" />

      <div className="container-x relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch lg:gap-16">
        <div>
          <div id="why-heading">
            <SectionHeading dark align="left" eyebrow="Why choose us" title="Your Trusted Partner in Technology and Innovation." />
          </div>
          <Reveal delay={0.05}>
            <p className="text-base font-normal mt-5 max-w-md max-sm:mx-auto leading-relaxed text-slate-300">Quality, usability and long-term value in every project.</p>
          </Reveal>
          <Reveal delay={0.1} className="relative mt-6 overflow-hidden rounded-3xl ring-1 ring-white/10">
            <img
              src="/images/office-team.webp"
              alt="Development team collaborating at workstations in a modern office"
              loading="lazy"
              className="aspect-16/10 w-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-navy-950/40 to-transparent" aria-hidden="true" />
          </Reveal>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:h-full lg:grid-rows-3">
          {whyChooseUs.map((item, i) => (
            <Reveal
              as="li"
              key={item.title}
              delay={(i % 2) * 0.06}
              className="group relative flex flex-col justify-center overflow-hidden rounded-2xl bg-white/[0.04] p-6 ring-1 ring-white/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.07] hover:ring-brand-400/50 hover:shadow-[0_24px_50px_-28px_rgb(37_99_235/0.7)]"
            >
              <span
                className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-linear-to-r from-brand-500 to-violet-400 transition-transform duration-500 group-hover:scale-x-100"
                aria-hidden="true"
              />
              <div className="flex items-center gap-4 max-sm:flex-col">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-linear-to-br from-brand-500 to-violet-500 text-white shadow-[0_12px_24px_-10px_rgb(99_102_241/0.8)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                  <Icon name={item.icon} className="size-6" />
                </span>
                <h3 className="text-base leading-snug font-bold text-white">{item.title}</h3>
              </div>
              <p className="text-base font-normal mt-3 leading-relaxed text-slate-400">{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
