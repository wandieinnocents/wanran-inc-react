import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, MessageSquareQuote, Quote, ShieldCheck, Star } from 'lucide-react'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { testimonials } from '../../data/testimonials'

const AUTOPLAY_MS = 6500

function Stars({ rating }) {
  if (!rating) return null
  return (
    <p className="flex justify-center gap-1" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className={`size-5 ${i < rating ? 'fill-amber-400 text-amber-400' : 'text-white/20'}`} aria-hidden="true" />
      ))}
    </p>
  )
}

function Avatar({ t, className = '' }) {
  return t.photo ? (
    <img src={t.photo} alt="" className={`shrink-0 rounded-full object-cover ${className}`} loading="lazy" />
  ) : (
    <span className={`grid shrink-0 place-items-center rounded-full bg-linear-to-br from-brand-500 to-violet-500 font-semibold text-white ${className}`} aria-hidden="true">
      {t.author_name[0]}
    </span>
  )
}

/** Sliding testimonials: one large quote at a time, swipe / arrows / client avatars, gentle autoplay. */
function TestimonialSlider() {
  const reduceMotion = useReducedMotion()
  const ref = useRef(null)
  const [[index, dir], setSlide] = useState([0, 1])
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)
  const total = testimonials.length
  const t = testimonials[index]

  const go = (step) => setSlide(([i]) => [(i + step + total) % total, step])

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const running = total > 1 && visible && !paused && !reduceMotion
  useEffect(() => {
    if (!running) return
    const id = setTimeout(() => setSlide(([i]) => [(i + 1) % total, 1]), AUTOPLAY_MS)
    return () => clearTimeout(id)
  }, [running, index, total])

  const variants = {
    enter: (d) => ({ opacity: 0, x: reduceMotion ? 0 : d * 60 }),
    center: { opacity: 1, x: 0 },
    exit: (d) => ({ opacity: 0, x: reduceMotion ? 0 : d * -60 }),
  }

  return (
    <div ref={ref} aria-roledescription="carousel" aria-label="Client testimonials">
      <Reveal
        delay={0.1}
        className="dark-surface relative mx-auto mt-8 max-w-4xl overflow-hidden rounded-[2rem] bg-navy-900 shadow-[0_40px_80px_-40px_rgb(11_22_48/0.7)]"
      >
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="grid-pattern pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
          <div className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-brand-500/35 blur-[100px]" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-24 -bottom-24 size-72 rounded-full bg-violet-500/30 blur-[100px]" aria-hidden="true" />
          <Quote className="pointer-events-none absolute top-6 left-1/2 size-24 -translate-x-1/2 fill-white/[0.04] text-white/[0.04] sm:size-32" aria-hidden="true" />

          <div className="relative min-h-[320px] px-7 pt-10 pb-8 sm:min-h-[300px] sm:px-14 sm:pt-14">
            <AnimatePresence mode="wait" custom={dir} initial={false}>
              <motion.figure
                key={index}
                custom={dir}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                drag={total > 1 && !reduceMotion ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) go(1)
                  else if (info.offset.x > 60) go(-1)
                }}
                className="cursor-grab active:cursor-grabbing"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${total}`}
              >
                <Stars rating={t.rating} />
                <blockquote className="mx-auto mt-6 max-w-3xl text-center font-display text-base leading-relaxed font-medium text-white sm:text-lg">“{t.quote}”</blockquote>
                <figcaption className="mt-8 flex flex-col items-center gap-3 text-center">
                  <Avatar t={t} className="size-14 ring-2 ring-white/20" />
                  <span>
                    <span className="block font-semibold text-white">{t.author_name}</span>
                    <span className="block text-sm text-slate-400">{[t.author_title, t.organization].filter(Boolean).join(', ')}</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {total > 1 && (
            <div className="relative flex flex-col items-center justify-center gap-4 border-t border-white/10 px-7 py-5 sm:flex-row sm:gap-8 sm:px-14">
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  className="grid size-11 place-items-center rounded-full bg-white/5 text-white ring-1 ring-white/15 transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
                  aria-label="Previous testimonial"
                >
                  <ArrowLeft className="size-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="grid size-11 place-items-center rounded-full bg-white text-navy-900 transition hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
                  aria-label="Next testimonial"
                >
                  <ArrowRight className="size-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* autoplay progress */}
          {total > 1 && (
            <span className="absolute inset-x-0 bottom-0 h-1 bg-white/5" aria-hidden="true">
              <span
                key={`${index}-${running}`}
                className={`block h-full bg-linear-to-r from-brand-400 to-violet-400 ${running ? 'animate-[grow-x_linear_forwards]' : 'w-0'}`}
                style={running ? { animationDuration: `${AUTOPLAY_MS}ms` } : undefined}
              />
            </span>
          )}
        </div>
      </Reveal>
    </div>
  )
}

/** Same frame as the slider, shown until approved testimonials are added. */
function InviteCard() {
  return (
    <Reveal
      delay={0.1}
      className="dark-surface relative mx-auto mt-8 max-w-4xl overflow-hidden rounded-[2rem] bg-navy-900 px-7 py-12 text-center shadow-[0_40px_80px_-40px_rgb(11_22_48/0.7)] sm:px-14 sm:py-14"
    >
      <div className="grid-pattern pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-brand-500/35 blur-[100px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 -bottom-24 size-72 rounded-full bg-violet-500/30 blur-[100px]" aria-hidden="true" />
      <div className="relative">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-linear-to-br from-brand-500 to-violet-500 text-white shadow-glow">
          <MessageSquareQuote className="size-7" aria-hidden="true" />
        </span>
        <p className="mx-auto mt-6 max-w-2xl font-display text-2xl leading-snug font-semibold text-white sm:text-3xl">Worked with us? Your story could be featured here.</p>
        <Button to="/contact" variant="white" className="mt-8">
          Share your feedback <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
        <p className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-400">
          <ShieldCheck className="size-4 text-brand-400" aria-hidden="true" /> Only client-approved feedback is published
        </p>
      </div>
    </Reveal>
  )
}

/** Centered heading + full-width testimonial slider (or the invite card while there are none). */
export default function TestimonialsSection() {
  return (
    <section className="section relative overflow-hidden bg-surface" aria-labelledby="testimonials-heading">
      <div className="grid-pattern-light pointer-events-none absolute inset-x-0 top-0 h-64 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
      <div className="container-x relative">
        <div id="testimonials-heading">
          <SectionHeading eyebrow="Testimonials" title="What Our Clients Say." />
        </div>
        {testimonials.length ? <TestimonialSlider /> : <InviteCard />}
      </div>
    </section>
  )
}
