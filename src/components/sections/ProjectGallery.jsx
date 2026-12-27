import { useCallback, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Reveal from '../ui/Reveal'
import SmartImage from '../ui/SmartImage'

const arrow =
  'grid size-11 place-items-center rounded-full transition disabled:pointer-events-none disabled:opacity-40'

/** Sliding image gallery: swipe, mouse drag, arrows and thumbnails. */
export default function ProjectGallery({ images, title }) {
  const reduceMotion = useReducedMotion()
  const trackRef = useRef(null)
  const settleTimer = useRef(0)
  const snapTimer = useRef(0)
  const drag = useRef(null)
  const [active, setActive] = useState(0)
  const total = images.length

  // Scroll position that shows slide i (the last slides stop at the end of the track).
  const offsetOf = (track, i) => Math.min(track.children[i].offsetLeft - track.children[0].offsetLeft, track.scrollWidth - track.clientWidth)

  const nearest = (track) => {
    let best = 0
    for (let i = 1; i < track.children.length; i++) {
      if (Math.abs(offsetOf(track, i) - track.scrollLeft) < Math.abs(offsetOf(track, best) - track.scrollLeft)) best = i
    }
    return best
  }

  const goTo = useCallback(
    (i) => {
      const track = trackRef.current
      const next = Math.min(Math.max(i, 0), total - 1)
      setActive(next)
      track?.scrollTo({ left: offsetOf(track, next), behavior: reduceMotion ? 'auto' : 'smooth' })
    },
    [reduceMotion, total],
  )

  // Follow swipes and trackpad scrolling once they settle.
  const onScroll = () => {
    clearTimeout(settleTimer.current)
    settleTimer.current = setTimeout(() => {
      if (trackRef.current && !drag.current) setActive(nearest(trackRef.current))
    }, 120)
  }

  // Touch already scrolls natively; this adds the same gesture for a mouse.
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    clearTimeout(snapTimer.current)
    const track = trackRef.current
    track.setPointerCapture(e.pointerId)
    track.style.scrollSnapType = 'none'
    drag.current = { x: e.clientX, left: track.scrollLeft, from: active }
  }
  const onPointerMove = (e) => {
    if (drag.current) trackRef.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x)
  }
  const onPointerEnd = (e) => {
    if (!drag.current) return
    const { x, from } = drag.current
    const moved = e.clientX - x
    const track = trackRef.current
    drag.current = null
    const landed = nearest(track)
    // A short flick still moves one slide.
    goTo(landed === from && Math.abs(moved) > 50 ? from - Math.sign(moved) : landed)
    snapTimer.current = setTimeout(() => (track.style.scrollSnapType = ''), 700)
  }

  useEffect(
    () => () => {
      clearTimeout(settleTimer.current)
      clearTimeout(snapTimer.current)
    },
    [],
  )

  return (
    <section className="overflow-hidden bg-surface py-10 lg:py-14" aria-labelledby="gallery-heading" aria-roledescription="carousel">
      <div className="container-x">
        <div className="flex items-end justify-between gap-6 max-sm:flex-col max-sm:items-center max-sm:gap-4">
          <h2 id="gallery-heading" className="text-2xl font-bold text-ink sm:text-3xl">
            Project gallery
          </h2>
          {total > 1 && (
            <div className="flex shrink-0 items-center gap-3">
              <p className="mr-2 hidden text-sm font-medium text-muted tabular-nums sm:block" aria-live="polite">
                <span className="sr-only">Image </span>
                <span className="text-ink">{active + 1}</span> / {total}
              </p>
              <button type="button" onClick={() => goTo(active - 1)} disabled={active === 0} className={`${arrow} bg-white text-ink ring-1 ring-line hover:ring-slate-300`} aria-label="Previous image">
                <ArrowLeft className="size-5" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => goTo(active + 1)} disabled={active === total - 1} className={`${arrow} bg-navy-900 text-white hover:bg-navy-800`} aria-label="Next image">
                <ArrowRight className="size-5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        <Reveal className="mt-6">
          <ul
            ref={trackRef}
            onScroll={onScroll}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerEnd}
            onPointerCancel={onPointerEnd}
            onDragStart={(e) => e.preventDefault()}
            className={`relative flex snap-x snap-mandatory gap-4 overflow-x-auto rounded-2xl select-none [scrollbar-width:none] lg:gap-5 [&::-webkit-scrollbar]:hidden ${total > 1 ? 'cursor-grab active:cursor-grabbing' : ''}`}
          >
            {images.map((src, i) => (
              <li key={src} className={`shrink-0 snap-start ${total > 1 ? 'w-[85%] sm:w-[64%] lg:w-[56%]' : 'w-full'}`}>
                <SmartImage
                  src={src}
                  alt={`${title}: image ${i + 1} of ${total}`}
                  ratio="aspect-4/3 sm:aspect-16/9"
                  className={`rounded-2xl transition-opacity duration-500 ${i === active ? '' : 'opacity-50'}`}
                />
              </li>
            ))}
          </ul>
        </Reveal>

        {total > 1 && (
          <div
            className="mx-auto mt-6 flex w-full gap-2 overflow-x-auto rounded-2xl bg-white p-2 shadow-soft ring-1 ring-line [scrollbar-width:none] sm:w-fit sm:max-w-full sm:gap-2.5 sm:p-2.5 [&::-webkit-scrollbar]:hidden"
            role="group"
            aria-label="Choose an image"
          >
            {/* The current thumbnail widens and gains colour; the rest stay compact and muted. */}
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show image ${i + 1}`}
                aria-current={i === active ? 'true' : undefined}
                className={`group relative min-w-11 overflow-hidden rounded-xl transition-all duration-500 ease-out sm:shrink-0 ${i === active ? 'flex-[2] sm:w-32 sm:flex-none' : 'flex-1 sm:w-16 sm:flex-none'}`}
              >
                <SmartImage
                  src={src}
                  alt=""
                  ratio="h-12 sm:h-16"
                  imgClassName={`transition duration-500 ${i === active ? '' : 'opacity-60 grayscale group-hover:opacity-100 group-hover:grayscale-0'}`}
                />
                <span className={`pointer-events-none absolute inset-0 rounded-xl ring-inset transition ${i === active ? 'ring-2 ring-brand-500' : 'ring-1 ring-black/5'}`} aria-hidden="true" />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
