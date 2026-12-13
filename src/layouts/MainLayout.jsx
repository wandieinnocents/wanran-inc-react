import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import { ScrollReset, ScrollToTopButton } from '../components/layout/ScrollManager'
import PageLoader from '../components/ui/PageLoader'

/** Every page starts with a dark hero, so the header begins transparent. */
export default function MainLayout() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-brand-500 px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to main content
      </a>
      <ScrollReset />
      <Header overlay />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <ScrollToTopButton />
    </>
  )
}
