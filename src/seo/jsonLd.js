import { company } from '../data/company'
import { absoluteUrl } from './url'

/** schema.org builders. Only verified company details are used. */

const orgId = absoluteUrl('/#organization')

export function organizationLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    '@id': orgId,
    name: company.formalName,
    legalName: company.formalName,
    slogan: company.tagline,
    description: company.positioning,
    foundingDate: String(company.established),
    email: company.contact.email,
    telephone: company.contact.phones.map((p) => p.tel),
    ...(company.siteUrl ? { url: company.siteUrl, logo: absoluteUrl('/favicon.svg') } : {}),
    address: {
      '@type': 'PostalAddress',
      addressLocality: `${company.contact.locality}, ${company.contact.region}`,
      addressCountry: company.contact.countryCode,
    },
    areaServed: ['Uganda', 'Africa'],
    ...(company.socials.length ? { sameAs: company.socials.map((s) => s.href) } : {}),
  }
}

export function breadcrumbLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      ...(item.to ? { item: absoluteUrl(item.to) } : {}),
    })),
  }
}

export function serviceLd(service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    serviceType: service.title,
    description: service.summary,
    provider: { '@type': 'Organization', name: company.formalName, '@id': orgId },
    areaServed: 'Uganda',
  }
}

export function articleLd(article) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: absoluteUrl(article.featured_image),
    datePublished: article.published_at,
    publisher: { '@type': 'Organization', name: company.formalName, '@id': orgId },
    ...(article.author ? { author: { '@type': 'Person', name: article.author } } : {}),
  }
}
