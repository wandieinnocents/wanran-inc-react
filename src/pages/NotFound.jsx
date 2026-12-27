import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import Seo from '../seo/Seo'
import Button from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import { services, servicePath } from '../data/services'

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found" description="The page you are looking for could not be found." noindex />
      <section className="dark-surface relative flex min-h-[85vh] items-center overflow-hidden bg-navy-900 pt-32 pb-20">
        <div className="grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" aria-hidden="true" />
        <div className="pointer-events-none absolute top-1/3 left-1/2 size-[500px] -translate-x-1/2 rounded-full bg-brand-500/25 blur-[120px]" aria-hidden="true" />
        <div className="container-x relative text-center">
          <p className="font-display text-[7rem] leading-none font-extrabold text-transparent sm:text-[10rem]" style={{ WebkitTextStroke: '2px rgb(56 189 248 / 0.6)' }}>
            404
          </p>
          <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">This page could not be found.</h1>
          <p className="text-base font-normal mx-auto mt-4 max-w-lg text-slate-300">The link may be broken or the page may have moved. Let&apos;s get you back on track.</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button to="/" size="lg">
              <ArrowLeft className="size-4" aria-hidden="true" /> Back to Home
            </Button>
            <Button to="/contact" variant="ghostLight" size="lg">
              Contact Us
            </Button>
          </div>
          <div className="mx-auto mt-14 max-w-3xl">
            <p className="text-sm font-semibold text-slate-400">Popular services</p>
            <ul className="mt-4 flex flex-wrap justify-center gap-2">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link
                    to={servicePath(s.slug)}
                    className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm text-slate-200 ring-1 ring-white/10 hover:bg-white/10 hover:text-white"
                  >
                    <Icon name={s.icon} className="size-4 text-accent-400" />
                    {s.shortTitle}
                    <ArrowUpRight className="size-3.5 opacity-60" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
