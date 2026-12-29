/**
 * Writes dist/sitemap.xml and dist/robots.txt after `vite build`.
 * Uses VITE_SITE_URL (from the environment or .env / .env.production).
 * Without a production domain, a sitemap cannot contain valid absolute URLs,
 * so it is skipped with a warning and robots.txt omits the Sitemap line.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')

function readEnv() {
  let url = process.env.VITE_SITE_URL || ''
  for (const file of ['.env', '.env.production', '.env.local', '.env.production.local']) {
    const p = resolve(root, file)
    if (!existsSync(p)) continue
    const m = readFileSync(p, 'utf8').match(/^VITE_SITE_URL\s*=\s*["']?([^"'\r\n]*)/m)
    if (m && m[1]) url = m[1]
  }
  return url.replace(/\/$/, '')
}

// Slugs are read from the data files with a light regex to avoid importing Vite-specific code.
function slugsFrom(file, marker) {
  const src = readFileSync(resolve(root, 'src/data', file), 'utf8')
  const start = src.indexOf(marker)
  return [...src.slice(start).matchAll(/^\s{4}slug: '([^']+)'/gm)].map((m) => m[1])
}

const siteUrl = readEnv()
const services = slugsFrom('services.js', 'export const services')
const projects = slugsFrom('portfolio.js', 'export const projects')
const articles = slugsFrom('insights.js', 'export const articles')

const paths = [
  ['/', '1.0', 'weekly'],
  ['/about', '0.8', 'monthly'],
  ['/services', '0.9', 'monthly'],
  ...services.map((s) => [`/services/${s}`, '0.8', 'monthly']),
  ['/portfolio', '0.7', 'weekly'],
  ...projects.map((s) => [`/portfolio/${s}`, '0.5', 'monthly']),
  ['/inventory', '0.7', 'weekly'],
  ['/innovations', '0.7', 'weekly'],
  ['/insights', '0.7', 'weekly'],
  ...articles.map((s) => [`/insights/${s}`, '0.5', 'monthly']),
  ['/contact', '0.8', 'yearly'],
  ['/request-quote', '0.8', 'yearly'],
  ['/privacy-policy', '0.2', 'yearly'],
  ['/terms', '0.2', 'yearly'],
]

const dist = resolve(root, 'dist')
const today = new Date().toISOString().slice(0, 10)

if (siteUrl) {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map(([p, pr, f]) => `  <url><loc>${siteUrl}${p}</loc><lastmod>${today}</lastmod><changefreq>${f}</changefreq><priority>${pr}</priority></url>`).join('\n')}
</urlset>
`
  writeFileSync(resolve(dist, 'sitemap.xml'), xml)
  console.log(`sitemap.xml written with ${paths.length} URLs for ${siteUrl}`)
} else {
  console.warn('VITE_SITE_URL is not set: sitemap.xml skipped. Set it to the production domain and rebuild.')
}

writeFileSync(
  resolve(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n${siteUrl ? `\nSitemap: ${siteUrl}/sitemap.xml\n` : ''}`,
)
