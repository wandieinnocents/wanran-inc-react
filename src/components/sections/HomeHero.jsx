import { Component, Suspense, lazy, useState } from 'react'
import { Link } from 'react-router-dom'
import { useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import WhatsAppButton from '../ui/WhatsAppButton'
import { company } from '../../data/company'
import { getService, servicePath } from '../../data/services'

// Three.js is large: load the 3D scene on its own, after the page text.
const DeveloperScene = lazy(() => import('../three/DeveloperScene'))
const highlights = ['website-development', 'software-development', 'mobile-app-development', 'branding', 'ui-ux-design'].map(getService)

/** The 3D scene is decoration: if it fails, hide it and keep the page. */
class SceneBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

function HeroScene() {
  const reduce = useReducedMotion()
  const [failed, setFailed] = useState(false)

  return (
    <div className="relative mx-auto aspect-[1/0.88] w-full max-w-[600px] lg:mr-[-2rem] lg:max-w-none">
      <div className="pointer-events-none absolute inset-x-[10%] top-[48%] bottom-[4%] rounded-[50%] bg-brand-500/25 blur-3xl" aria-hidden="true" />

      {!failed && (
        <SceneBoundary>
          <Suspense fallback={null}>
            <DeveloperScene reduceMotion={!!reduce} onError={() => setFailed(true)} />
          </Suspense>
        </SceneBoundary>
      )}

    </div>
  )
}

const orbThemes = [
  {
    ring: 'bg-[conic-gradient(from_0deg,#3b82f6,#7dd3fc,transparent_60%,#3b82f6)]',
    face: 'from-white via-white to-blue-50',
    dash: 'border-blue-200',
    icon: 'from-blue-600 to-sky-400 shadow-blue-500/40',
    halo: 'group-hover:bg-blue-400/35',
    text: 'text-blue-600',
  },
  {
    ring: 'bg-[conic-gradient(from_0deg,#8b5cf6,#d8b4fe,transparent_60%,#8b5cf6)]',
    face: 'from-white via-white to-violet-50',
    dash: 'border-violet-200',
    icon: 'from-violet-600 to-fuchsia-400 shadow-violet-500/40',
    halo: 'group-hover:bg-violet-400/35',
    text: 'text-violet-600',
  },
  {
    ring: 'bg-[conic-gradient(from_0deg,#14b8a6,#99f6e4,transparent_60%,#14b8a6)]',
    face: 'from-white via-white to-teal-50',
    dash: 'border-teal-200',
    icon: 'from-teal-500 to-cyan-400 shadow-teal-500/40',
    halo: 'group-hover:bg-teal-400/35',
    text: 'text-teal-600',
  },
  {
    ring: 'bg-[conic-gradient(from_0deg,#f43f5e,#fda4af,transparent_60%,#f43f5e)]',
    face: 'from-white via-white to-rose-50',
    dash: 'border-rose-200',
    icon: 'from-rose-500 to-orange-400 shadow-rose-500/40',
    halo: 'group-hover:bg-rose-400/35',
    text: 'text-rose-600',
  },
  {
    ring: 'bg-[conic-gradient(from_0deg,#f59e0b,#fde68a,transparent_60%,#f59e0b)]',
    face: 'from-white via-white to-amber-50',
    dash: 'border-amber-200',
    icon: 'from-amber-500 to-yellow-400 shadow-amber-500/40',
    halo: 'group-hover:bg-amber-400/35',
    text: 'text-amber-600',
  },
]

/** Circular "orb" link with a spinning gradient ring. */
function ServiceOrb({ service, index }) {
  const title = service.slug === 'branding' ? 'Corporate Branding' : service.shortTitle
  const t = orbThemes[index % orbThemes.length]
  return (
    <Link to={servicePath(service.slug)} className="group flex w-36 flex-col items-center text-center sm:w-44 lg:w-52">
      <span className="relative grid size-28 place-items-center sm:size-36 lg:size-40">
        <span className={`absolute -inset-3 rounded-full bg-transparent blur-xl transition-colors duration-500 ${t.halo}`} aria-hidden="true" />
        <span className={`absolute inset-0 animate-spin rounded-full opacity-90 [animation-duration:8s] group-hover:[animation-duration:2s] ${t.ring}`} aria-hidden="true" />
        <span
          className={`absolute inset-[5px] rounded-full bg-linear-to-b shadow-[inset_0_2px_6px_rgb(255_255_255/0.9),0_22px_40px_-18px_rgb(11_22_48/0.55)] transition-transform duration-500 group-hover:scale-[1.03] ${t.face}`}
          aria-hidden="true"
        />
        <span className={`absolute inset-[14px] rounded-full border border-dashed sm:inset-[16px] ${t.dash}`} aria-hidden="true" />
        <span
          className={`relative grid size-14 place-items-center rounded-full bg-linear-to-br text-white shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[360deg] sm:size-16 ${t.icon}`}
        >
          <Icon name={service.icon} className="size-6 sm:size-7" />
        </span>
      </span>
      <span className="mt-4 font-display text-sm leading-snug font-bold text-ink sm:text-base">{title}</span>
      <span className={`mt-1 inline-flex items-center gap-1 text-xs font-semibold opacity-80 transition-all group-hover:gap-2 group-hover:opacity-100 sm:text-sm ${t.text}`}>
        Explore <ArrowUpRight className="size-3.5" aria-hidden="true" />
      </span>
    </Link>
  )
}

export default function HomeHero() {
  return (
    <>
      <section className="dark-surface relative overflow-hidden bg-navy-900 pt-24 pb-28 sm:pt-28 lg:pt-28 lg:pb-32">
        <div className="grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_left,black_25%,transparent_70%)]" aria-hidden="true" />
        <div className="pointer-events-none absolute -top-48 -right-40 size-[640px] rounded-full bg-brand-500/20 blur-[140px]" aria-hidden="true" />
        <div className="pointer-events-none absolute bottom-[-30%] left-[-15%] size-[520px] rounded-full bg-accent-400/10 blur-[140px]" aria-hidden="true" />

        <div className="container-x relative grid items-center gap-6 lg:grid-cols-[1fr_1.05fr] lg:gap-4">
          <div className="text-center lg:text-left">
            <Reveal>
              <p className="inline-flex items-center gap-2.5 rounded-full bg-white/5 py-1.5 pr-4 pl-1.5 text-sm text-slate-300 ring-1 ring-white/10">
                <span className="rounded-full bg-brand-500 px-2.5 py-0.5 text-xs font-semibold text-white">{company.name}</span>
                <span className="hidden sm:inline">{company.tagline}</span>
              </p>
              <h1 className="mt-6 text-[2.5rem] leading-[1.05] font-extrabold text-white sm:text-6xl lg:text-[4.25rem]">
                Looking for a <span className="text-gradient">Tech Partner?</span>
              </h1>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-xl sm:leading-relaxed lg:mx-0">
                Wandie Global Inc. is a leading technology company specializing in professional website design and development, software development, mobile application development, corporate branding and UI/UX design.
              </p>
            </Reveal>
            <Reveal delay={0.14} className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Button to="/about" size="lg" className="w-full sm:w-auto">
                Learn More
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Button>
              <WhatsAppButton label="WhatsApp Us" size="lg" className="w-full sm:w-auto" />
            </Reveal>
          </div>

          <Reveal delay={0.12} y={30}>
            <HeroScene />
          </Reveal>
        </div>
      </section>

      {/* Service orbs overlapping the hero edge, in one straight row */}
      <div className="relative z-10 -mt-16 pb-2 sm:-mt-20 lg:-mt-20 lg:pb-4">
        <div className="container-x relative">
          {/* straight connector through the orb centres (desktop) */}
          <span
            className="pointer-events-none absolute inset-x-[10%] top-20 hidden h-0.5 bg-linear-to-r from-blue-400/0 via-violet-300 to-amber-400/0 lg:block"
            aria-hidden="true"
          />
          <ul className="relative flex flex-wrap justify-center gap-x-4 gap-y-8 sm:gap-x-8 lg:grid lg:grid-cols-5 lg:justify-items-center lg:gap-x-4">
            {highlights.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={i * 0.08}>
                <ServiceOrb service={s} index={i} />
              </Reveal>
            ))}
          </ul>
        </div>
      </div>

    </>
  )
}
