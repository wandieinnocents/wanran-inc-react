import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { company } from '../data/company'
import { absoluteUrl } from './url'

const DEFAULT_IMAGE = '/og-image.png'

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!content) {
    el?.remove()
    return
  }
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!href) {
    el?.remove()
    return
  }
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/**
 * Per-page head management without an extra dependency.
 * `jsonLd` accepts an object or array of schema.org objects.
 */
export default function Seo({ title, description, image = DEFAULT_IMAGE, type = 'website', jsonLd, noindex = false }) {
  const { pathname } = useLocation()
  const fullTitle = title ? `${title} | ${company.name}` : `${company.name} | ${company.tagline}`
  const url = absoluteUrl(pathname)
  const img = absoluteUrl(image)
  const ld = jsonLd ? JSON.stringify(jsonLd) : ''

  useEffect(() => {
    document.title = fullTitle
    setMeta('name', 'description', description)
    setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', type)
    setMeta('property', 'og:url', company.siteUrl ? url : null)
    setMeta('property', 'og:image', img)
    setMeta('property', 'og:site_name', company.formalName)
    setMeta('property', 'og:locale', 'en_GB')
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', img)
    // Canonical only when the production domain is known.
    setLink('canonical', company.siteUrl ? url : null)

    let script = document.getElementById('page-jsonld')
    if (ld) {
      if (!script) {
        script = document.createElement('script')
        script.type = 'application/ld+json'
        script.id = 'page-jsonld'
        document.head.appendChild(script)
      }
      script.textContent = ld
    } else {
      script?.remove()
    }
  }, [fullTitle, description, type, url, img, ld, noindex])

  return null
}
