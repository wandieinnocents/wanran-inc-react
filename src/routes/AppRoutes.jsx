import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import Home from '../pages/Home/Home'
import { services } from '../data/services'

// Home is eager (first paint); every other page is code-split.
const About = lazy(() => import('../pages/About/About'))
const Services = lazy(() => import('../pages/Services/Services'))
const ServicePage = lazy(() => import('../pages/Services/ServicePage'))
const Hosting = lazy(() => import('../pages/Services/Hosting'))
const Portfolio = lazy(() => import('../pages/Portfolio/Portfolio'))
const ProjectDetails = lazy(() => import('../pages/Portfolio/ProjectDetails'))
const Inventory = lazy(() => import('../pages/Inventory/Inventory'))
const Innovations = lazy(() => import('../pages/Innovations/Innovations'))
const Insights = lazy(() => import('../pages/Insights/Insights'))
const ArticleDetails = lazy(() => import('../pages/Insights/ArticleDetails'))
const Contact = lazy(() => import('../pages/Contact/Contact'))
const RequestQuote = lazy(() => import('../pages/Quote/RequestQuote'))
const PrivacyPolicy = lazy(() => import('../pages/Legal/PrivacyPolicy'))
const Terms = lazy(() => import('../pages/Legal/Terms'))
const NotFound = lazy(() => import('../pages/NotFound'))

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="services/hosting" element={<Hosting />} />
        {/* One explicit route per service; all share the ServicePage template. */}
        {services
          .filter((s) => s.slug !== 'hosting')
          .map((s) => (
            <Route key={s.slug} path={`services/${s.slug}`} element={<ServicePage slug={s.slug} />} />
          ))}
        <Route path="portfolio" element={<Portfolio />} />
        <Route path="portfolio/:slug" element={<ProjectDetails />} />
        <Route path="inventory" element={<Inventory />} />
        <Route path="innovations" element={<Innovations />} />
        <Route path="insights" element={<Insights />} />
        <Route path="insights/:slug" element={<ArticleDetails />} />
        <Route path="contact" element={<Contact />} />
        <Route path="request-quote" element={<RequestQuote />} />
        <Route path="privacy-policy" element={<PrivacyPolicy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
