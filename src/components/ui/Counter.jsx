import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

/** Counts up once when visible. Years are shown as-is (no thousands separator). */
export default function Counter({ value, suffix = '', format }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -80px 0px' })
  const reduce = useReducedMotion()
  const isYear = format === 'year'
  const [display, setDisplay] = useState(isYear || reduce ? value : 0)

  useEffect(() => {
    if (!inView || isYear || reduce) return
    let frame
    const start = performance.now()
    const duration = 1400
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setDisplay(Math.round(value * eased))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, value, isYear, reduce])

  const text = isYear ? String(display) : display.toLocaleString('en-US')
  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden="true">
        {text}
        {suffix}
      </span>
      <span className="sr-only">
        {isYear ? value : value.toLocaleString('en-US')}
        {suffix}
      </span>
    </span>
  )
}
