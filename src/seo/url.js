import { company } from '../data/company'

/** Absolute URL when a production domain is configured, otherwise a root-relative path. */
export const absoluteUrl = (path = '/') => (company.siteUrl ? `${company.siteUrl}${path}` : path)
