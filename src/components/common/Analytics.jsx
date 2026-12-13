import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const GA_ID = import.meta.env.VITE_GA_ID
const GTM_ID = import.meta.env.VITE_GTM_ID

/**
 * Optional analytics. Nothing loads unless VITE_GA_ID (Google Analytics 4)
 * or VITE_GTM_ID (Google Tag Manager) is set at build time.
 */
export default function Analytics() {
  const { pathname, search } = useLocation()

  useEffect(() => {
    if (GTM_ID && !document.getElementById('gtm-script')) {
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
      const s = document.createElement('script')
      s.id = 'gtm-script'
      s.async = true
      s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`
      document.head.appendChild(s)
    }
    if (GA_ID && !document.getElementById('ga-script')) {
      window.dataLayer = window.dataLayer || []
      window.gtag = function gtag() {
        window.dataLayer.push(arguments)
      }
      window.gtag('js', new Date())
      window.gtag('config', GA_ID, { send_page_view: false })
      const s = document.createElement('script')
      s.id = 'ga-script'
      s.async = true
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`
      document.head.appendChild(s)
    }
  }, [])

  useEffect(() => {
    if (GA_ID && window.gtag) window.gtag('event', 'page_view', { page_path: pathname + search })
    if (GTM_ID && window.dataLayer) window.dataLayer.push({ event: 'page_view', page_path: pathname + search })
  }, [pathname, search])

  return null
}
