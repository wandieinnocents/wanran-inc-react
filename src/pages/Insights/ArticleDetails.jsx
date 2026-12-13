import { useState } from 'react'
import { useLocation, useParams } from 'react-router-dom'
import { Check, Clock3, Link2 } from 'lucide-react'
import Seo from '../../seo/Seo'
import { absoluteUrl } from '../../seo/url'
import { articleLd, breadcrumbLd } from '../../seo/jsonLd'
import Breadcrumbs from '../../components/layout/Breadcrumbs'
import Notice, { Tag } from '../../components/ui/Notice'
import SmartImage from '../../components/ui/SmartImage'
import SectionHeading from '../../components/ui/SectionHeading'
import ArticleCard from '../../components/cards/ArticleCard'
import CTASection from '../../components/sections/CTASection'
import { FacebookIcon, LinkedInIcon, WhatsAppIcon, XIcon } from '../../components/ui/BrandIcons'
import NotFound from '../NotFound'
import { articles, getArticle } from '../../data/insights'
import { formatDate, readingTime } from '../../utils/format'

function ArticleBody({ blocks }) {
  return (
    <div className="prose-article">
      {blocks.map((b, i) => {
        if (typeof b === 'string') return <p key={i}>{b}</p>
        if (b.type === 'h2') return <h2 key={i}>{b.text}</h2>
        if (b.type === 'list')
          return (
            <ul key={i}>
              {b.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          )
        return null
      })}
    </div>
  )
}

function ShareLinks({ title }) {
  const { pathname } = useLocation()
  const [copied, setCopied] = useState(false)
  const url = typeof window !== 'undefined' ? window.location.origin + pathname : absoluteUrl(pathname)
  const u = encodeURIComponent(url)
  const t = encodeURIComponent(title)
  const links = [
    { name: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, Icon: LinkedInIcon },
    { name: 'X', href: `https://twitter.com/intent/tweet?url=${u}&text=${t}`, Icon: XIcon },
    { name: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, Icon: FacebookIcon },
    { name: 'WhatsApp', href: `https://wa.me/?text=${t}%20${u}`, Icon: WhatsAppIcon },
  ]
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm font-semibold text-ink">Share:</span>
      {links.map(({ name, href, Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${name} (opens in a new tab)`}
          className="grid size-10 place-items-center rounded-full bg-surface text-slate-600 ring-1 ring-line transition-colors hover:bg-navy-900 hover:text-white"
        >
          <Icon className="size-4" />
        </a>
      ))}
      <button
        type="button"
        onClick={copy}
        className="inline-flex h-10 items-center gap-2 rounded-full bg-surface px-4 text-sm font-medium text-slate-700 ring-1 ring-line transition-colors hover:bg-navy-900 hover:text-white"
      >
        {copied ? <Check className="size-4" aria-hidden="true" /> : <Link2 className="size-4" aria-hidden="true" />}
        <span aria-live="polite">{copied ? 'Link copied' : 'Copy link'}</span>
      </button>
    </div>
  )
}

export default function ArticleDetails() {
  const { slug } = useParams()
  const article = getArticle(slug)
  if (!article) return <NotFound />

  const crumbs = [{ label: 'Home', to: '/' }, { label: 'Insights', to: '/insights' }, { label: article.title }]
  const sameCat = articles.filter((a) => a.slug !== article.slug && a.category.slug === article.category.slug)
  const related = [...sameCat, ...articles.filter((a) => a.slug !== article.slug && !sameCat.includes(a))].slice(0, 3)

  return (
    <>
      <Seo title={article.title} description={article.excerpt} image={article.featured_image} type="article" jsonLd={[articleLd(article), breadcrumbLd(crumbs)]} />

      <section className="dark-surface relative overflow-hidden bg-navy-900 pt-32 pb-40 sm:pt-36">
        <div className="grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" aria-hidden="true" />
        <div className="pointer-events-none absolute -top-40 right-[-10%] size-[520px] rounded-full bg-brand-500/25 blur-[120px]" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl px-5 sm:px-6">
          <Breadcrumbs items={crumbs} />
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <Tag tone="white">{article.category.name}</Tag>
            {article.isDraft && <Tag>Draft article</Tag>}
          </div>
          <h1 className="mt-5 text-3xl leading-tight font-extrabold text-white sm:text-5xl">{article.title}</h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-400">
            {article.author && <span className="font-medium text-slate-200">By {article.author}</span>}
            <time dateTime={article.published_at}>{formatDate(article.published_at)}</time>
            <span aria-hidden="true">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="size-4" aria-hidden="true" /> {readingTime(article.content)} min read
            </span>
          </div>
        </div>
      </section>

      <article className="relative bg-white pb-20">
        <div className="mx-auto -mt-28 max-w-4xl px-5 sm:px-6">
          <SmartImage src={article.featured_image} alt={article.imageAlt} ratio="aspect-16/9" priority className="rounded-3xl shadow-lift ring-1 ring-black/5" />
        </div>
        <div className="mx-auto mt-12 max-w-3xl px-5 sm:px-6">
          {article.isDraft && <Notice className="mb-8">This is draft sample content for layout review. It will be replaced by a genuine, approved article.</Notice>}
          <p className="mb-8 text-xl leading-relaxed font-medium text-ink">{article.excerpt}</p>
          <ArticleBody blocks={article.content} />
          <div className="mt-12 border-t border-line pt-8">
            <ShareLinks title={article.title} />
          </div>
        </div>
      </article>

      <section className="section bg-surface" aria-labelledby="related-articles">
        <div className="container-x">
          <div id="related-articles">
            <SectionHeading align="left" eyebrow="Keep reading" title="Related articles" />
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  )
}
