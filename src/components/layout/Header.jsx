import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Mail, Menu, Phone, X } from 'lucide-react'
import Logo from '../ui/Logo'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import { mainNav } from '../../data/navigation'
import { company } from '../../data/company'

const linkBase = 'relative rounded-full px-3.5 py-2 text-[0.9375rem] font-medium transition-colors'

function ServicesDropdown({ item, onTop }) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)
  const btnRef = useRef(null)
  const location = useLocation()
  const active = location.pathname.startsWith('/services')
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const onDoc = (e) => !wrapRef.current?.contains(e.target) && setOpen(false)
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btnRef.current?.focus()
      }
    }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <li
      ref={wrapRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => !wrapRef.current?.contains(e.relatedTarget) && setOpen(false)}
    >
      <button
        ref={btnRef}
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => setOpen((v) => !v)}
        className={`${linkBase} inline-flex items-center gap-1 ${active ? (onTop ? 'text-white' : 'text-brand-500') : onTop ? 'text-slate-200 hover:text-white' : 'text-slate-700 hover:text-ink'}`}
      >
        {item.label}
        <ChevronDown className={`size-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        {active && <span className={`absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full ${onTop ? 'bg-accent-400' : 'bg-brand-500'}`} />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="services-menu"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            className="absolute top-full left-1/2 w-[min(860px,calc(100vw-3rem))] -translate-x-1/2 pt-4"
          >
            <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-lift">
              <ul className="grid grid-cols-3 gap-1 p-3">
                {item.children.map((child) => (
                  <li key={child.to}>
                    <NavLink
                      to={child.to}
                      onClick={close}
                      className={({ isActive }) =>
                        `group flex gap-3 rounded-xl p-3 transition-colors ${isActive ? 'bg-brand-50' : 'hover:bg-surface'}`
                      }
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-500 transition-colors group-hover:bg-brand-500 group-hover:text-white">
                        <Icon name={child.icon} className="size-5" />
                      </span>
                      <span>
                        <span className="block text-sm leading-snug font-semibold text-ink">{child.label}</span>
                        <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-muted">{child.summary}</span>
                      </span>
                    </NavLink>
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between gap-4 border-t border-line bg-surface px-6 py-4">
                <p className="text-sm text-muted">Not sure what you need? We&apos;ll help you scope it.</p>
                <Link to="/services" onClick={close} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-500 hover:text-brand-600">
                  View all services <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

function MobileDrawer({ open, onClose }) {
  const panelRef = useRef(null)
  const [servicesOpen, setServicesOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const prev = document.activeElement
    document.body.style.overflow = 'hidden'
    const panel = panelRef.current
    panel?.querySelector('button, a')?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && panel) {
        const els = panel.querySelectorAll('a[href], button:not([disabled])')
        const first = els[0]
        const last = els[els.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
      prev?.focus?.()
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <motion.div
            className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Main menu"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <Logo onClick={onClose} />
              <button
                type="button"
                onClick={onClose}
                className="grid size-10 place-items-center rounded-full bg-surface text-ink hover:bg-slate-200"
                aria-label="Close menu"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-3 py-4">
              <ul className="space-y-1">
                {mainNav.map((item) =>
                  item.children ? (
                    <li key={item.to}>
                      <button
                        type="button"
                        aria-expanded={servicesOpen}
                        aria-controls="mobile-services"
                        onClick={() => setServicesOpen((v) => !v)}
                        className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-semibold text-ink hover:bg-surface"
                      >
                        {item.label}
                        <ChevronDown className={`size-5 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                      </button>
                      {servicesOpen && (
                        <ul id="mobile-services" className="mt-1 mb-2 ml-4 space-y-0.5 border-l border-line pl-3">
                          <li>
                            <NavLink to="/services" end onClick={onClose} className={({ isActive }) => `block rounded-lg px-3 py-2.5 text-sm font-semibold ${isActive ? 'bg-brand-50 text-brand-600' : 'text-brand-500 hover:bg-surface'}`}>
                              All services
                            </NavLink>
                          </li>
                          {item.children.map((child) => (
                            <li key={child.to}>
                              <NavLink
                                to={child.to}
                                onClick={onClose}
                                className={({ isActive }) =>
                                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${isActive ? 'bg-brand-50 font-semibold text-brand-600' : 'text-slate-700 hover:bg-surface'}`
                                }
                              >
                                <Icon name={child.icon} className="size-4 shrink-0 text-brand-500" />
                                {child.label}
                              </NavLink>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ) : (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        end={item.to === '/'}
                        onClick={onClose}
                        className={({ isActive }) =>
                          `block rounded-xl px-4 py-3 text-base font-semibold ${isActive ? 'bg-brand-50 text-brand-600' : 'text-ink hover:bg-surface'}`
                        }
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  ),
                )}
              </ul>
            </nav>
            <div className="space-y-3 border-t border-line p-5">
              <Button to="/request-quote" onClick={onClose} className="w-full">
                Request a Quote <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <a href={`tel:${company.contact.phones[0].tel}`} className="flex items-center justify-center gap-2 rounded-full bg-surface py-2.5 font-medium text-ink">
                  <Phone className="size-4" aria-hidden="true" /> Call
                </a>
                <a href={`mailto:${company.contact.email}`} className="flex items-center justify-center gap-2 rounded-full bg-surface py-2.5 font-medium text-ink">
                  <Mail className="size-4" aria-hidden="true" /> Email
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

/**
 * Sticky header. `overlay` pages (with a dark hero) start transparent with
 * light text, and switch to a solid white bar after scrolling.
 */
export default function Header({ overlay = false }) {
  const [scrolled, setScrolled] = useState(false)
  const [drawer, setDrawer] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeDrawer = useCallback(() => setDrawer(false), [])
  const onTop = overlay && !scrolled

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${onTop ? 'bg-transparent' : 'border-b border-line/80 bg-white/90 shadow-[0_1px_20px_-12px_rgb(15_23_42/0.25)] backdrop-blur-xl'}`}
    >
      <div className={`container-x flex items-center justify-between gap-6 transition-all duration-300 ${scrolled ? 'h-16' : 'h-20'}`}>
        <Logo dark={onTop} />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {mainNav.map((item) =>
              item.children ? (
                <ServicesDropdown key={item.to} item={item} onTop={onTop} />
              ) : (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `${linkBase} ${isActive ? (onTop ? 'text-white' : 'text-brand-500') : onTop ? 'text-slate-200 hover:text-white' : 'text-slate-700 hover:text-ink'}`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {item.label}
                        {isActive && <span className={`absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full ${onTop ? 'bg-accent-400' : 'bg-brand-500'}`} />}
                      </>
                    )}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
<span className="hidden sm:block">
          <Button to="/request-quote" size="sm" variant={onTop ? 'white' : 'primary'}>
            Request a Quote
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Button>
          </span>
          <button
            type="button"
            onClick={() => setDrawer(true)}
            className={`grid size-11 place-items-center rounded-full lg:hidden ${onTop ? 'bg-white/10 text-white ring-1 ring-white/20' : 'bg-surface text-ink'}`}
            aria-label="Open menu"
            aria-expanded={drawer}
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
    {/* Rendered outside <header>: its backdrop-filter would otherwise contain the fixed drawer. */}
    <MobileDrawer open={drawer} onClose={closeDrawer} />
    </>
  )
}
