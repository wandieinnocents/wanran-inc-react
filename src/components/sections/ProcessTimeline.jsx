import { useCallback, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { processSteps } from '../../data/company'

const AUTOPLAY_MS = 4500

/** One colour story per step (class names written out so Tailwind keeps them). */
const themes = [
  { icon: 'from-sky-400 to-blue-600', glow: 'bg-sky-500/30', text: 'text-sky-300', ring: 'ring-sky-400/60', bar: 'from-sky-400 to-blue-500', dot: 'bg-sky-400' },
  { icon: 'from-violet-400 to-indigo-600', glow: 'bg-violet-500/30', text: 'text-violet-300', ring: 'ring-violet-400/60', bar: 'from-violet-400 to-indigo-500', dot: 'bg-violet-400' },
  { icon: 'from-fuchsia-400 to-pink-600', glow: 'bg-fuchsia-500/30', text: 'text-fuchsia-300', ring: 'ring-fuchsia-400/60', bar: 'from-fuchsia-400 to-pink-500', dot: 'bg-fuchsia-400' },
  { icon: 'from-teal-300 to-emerald-600', glow: 'bg-teal-500/30', text: 'text-teal-300', ring: 'ring-teal-400/60', bar: 'from-teal-300 to-emerald-500', dot: 'bg-teal-400' },
  { icon: 'from-amber-300 to-orange-600', glow: 'bg-amber-500/30', text: 'text-amber-300', ring: 'ring-amber-400/60', bar: 'from-amber-300 to-orange-500', dot: 'bg-amber-400' },
  { icon: 'from-rose-400 to-red-600', glow: 'bg-rose-500/30', text: 'text-rose-300', ring: 'ring-rose-400/60', bar: 'from-rose-400 to-red-500', dot: 'bg-rose-400' },
]

/** Sliding process carousel: swipe / scroll, arrows, step dots and a gentle autoplay. */
export default function ProcessTimeline() {
  const reduceMotion = useReducedMotion()
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const programmatic = useRef(false)
  const settleTimer = useRef(0)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)
  const total = processSteps.length

  const goTo = useCallback(
    (i) => {
      const track = trackRef.current
      const next = (i + total) % total
      setActive(next)
      if (!track) return
      const card = track.children[next]
      const max = track.scrollWidth - track.clientWidth
      programmatic.current = true
      track.scrollTo({ left: Math.min(Math.max(card.offsetLeft - track.offsetLeft, 0), max), behavior: reduceMotion ? 'auto' : 'smooth' })
      clearTimeout(settleTimer.current)
      settleTimer.current = setTimeout(() => (programmatic.current = false), 700)
    },
    [reduceMotion, total],
  )

  // When the visitor swipes/scrolls, follow them if the highlighted card scrolled out of view.
  const onScroll = () => {
    if (programmatic.current) return
    clearTimeout(settleTimer.current)
    settleTimer.current = setTimeout(() => {
      const track = trackRef.current
      if (!track) return
      const left = track.scrollLeft
      const right = left + track.clientWidth
      const cards = [...track.children]
      const inView = (c) => c.offsetLeft - track.offsetLeft >= left - 4 && c.offsetLeft - track.offsetLeft + c.offsetWidth <= right + 4
      setActive((cur) => (inView(cards[cur]) ? cur : Math.max(0, cards.findIndex(inView))))
    }, 120)
  }

  // Only autoplay while on screen.
  useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const running = visible && !paused && !reduceMotion
  useEffect(() => {
    if (!running) return
    const t = setTimeout(() => goTo(active + 1), AUTOPLAY_MS)
    return () => clearTimeout(t)
  }, [running, active, goTo])

  useEffect(() => () => clearTimeout(settleTimer.current), [])

  const theme = themes[active % themes.length]

  return (
    <section
      ref={sectionRef}
      className="section dark-surface relative overflow-hidden bg-navy-900"
      aria-labelledby="process-heading"
      aria-roledescription="carousel"
    >
      <div className="grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" aria-hidden="true" />
      {/* ambient glow follows the active step's colour */}
      <div className={`pointer-events-none absolute -top-40 left-1/2 size-[560px] -translate-x-1/2 rounded-full blur-[140px] transition-colors duration-700 ${theme.glow}`} aria-hidden="true" />

      <div className="container-x relative">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div id="process-heading">
            <SectionHeading dark align="left" eyebrow="How we work" title="From Concept to Completion." intro="A clear, collaborative process inspired by Agile." />
          </div>
          <div className="flex shrink-0 gap-3">
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              className="grid size-12 place-items-center rounded-full bg-white/5 text-white ring-1 ring-white/15 transition hover:bg-white/10 hover:ring-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
              aria-label="Previous step"
            >
              <ArrowLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              className="grid size-12 place-items-center rounded-full bg-white text-navy-900 shadow-lg transition hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
              aria-label="Next step"
            >
              <ArrowRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <Reveal delay={0.1}>
          <ol
            ref={trackRef}
            onScroll={onScroll}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onTouchStart={() => setPaused(true)}
            className="-mx-2 mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-2 py-4 [scrollbar-width:none] sm:mt-8 [&::-webkit-scrollbar]:hidden"
          >
            {processSteps.map((step, i) => {
              const t = themes[i % themes.length]
              const isActive = i === active
              return (
                <li
                  key={step.title}
                  aria-roledescription="slide"
                  aria-label={`${step.title} (step ${i + 1} of ${total})`}
                  className="w-[84%] shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
                >
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    className={`group relative flex h-full w-full flex-col overflow-hidden rounded-3xl p-7 text-left ring-1 transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400 sm:p-8 ${
                      isActive
                        ? `-translate-y-1 bg-white/[0.08] shadow-[0_30px_60px_-30px_rgb(0_0_0/0.8)] ${t.ring}`
                        : 'bg-white/[0.03] ring-white/10 hover:bg-white/[0.06] hover:ring-white/20'
                    }`}
                    aria-current={isActive ? 'step' : undefined}
                  >
                    {/* corner glow + oversized watermark icon */}
                    <span className={`pointer-events-none absolute -top-16 -right-16 size-44 rounded-full blur-3xl transition-opacity duration-500 ${t.glow} ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'}`} aria-hidden="true" />
                    <Icon name={step.icon} className="pointer-events-none absolute -right-4 -bottom-4 size-36 text-white/[0.04] transition-transform duration-700 group-hover:-rotate-6" />

                    <span className={`relative grid size-16 place-items-center rounded-2xl bg-linear-to-br text-white shadow-[0_14px_30px_-12px_rgb(0_0_0/0.7)] transition-transform duration-500 ${t.icon} ${isActive ? 'scale-105 rotate-[-4deg]' : 'group-hover:scale-105'}`}>
                      <Icon name={step.icon} className="size-7" />
                    </span>
                    <h3 className="relative mt-7 text-xl leading-snug font-bold text-white">{step.title}</h3>
                    <p className="relative mt-3 flex-1 text-[0.9375rem] leading-relaxed text-slate-400">{step.text}</p>

                    <span className={`relative mt-6 inline-flex items-center gap-1 text-sm font-semibold ${t.text}`}>
                      {i < total - 1 ? (
                        <>
                          Next: {processSteps[i + 1].title} <ChevronRight className="size-4" aria-hidden="true" />
                        </>
                      ) : (
                        'Ongoing partnership'
                      )}
                    </span>

                    {/* autoplay progress on the active card */}
                    <span className="absolute inset-x-0 bottom-0 h-1 bg-white/5" aria-hidden="true">
                      {isActive && (
                        <span
                          key={`${active}-${running}`}
                          className={`block h-full bg-linear-to-r ${t.bar} ${running ? 'animate-[grow-x_linear_forwards]' : 'w-full'}`}
                          style={running ? { animationDuration: `${AUTOPLAY_MS}ms` } : undefined}
                        />
                      )}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </Reveal>

        {/* step selector */}
        <div className="mt-5 flex items-center justify-center gap-2.5" role="group" aria-label="Choose a step">
          {processSteps.map((step, i) => (
            <button
              key={step.title}
              type="button"
              onClick={() => goTo(i)}
              aria-label={step.title}
              aria-current={i === active ? 'step' : undefined}
              className={`h-2.5 rounded-full transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400 ${
                i === active ? `w-10 ${themes[i % themes.length].dot}` : 'w-2.5 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
