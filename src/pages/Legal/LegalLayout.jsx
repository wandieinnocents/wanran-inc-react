import Seo from '../../seo/Seo'
import { breadcrumbLd } from '../../seo/jsonLd'
import PageHero from '../../components/layout/PageHero'
import Notice from '../../components/ui/Notice'

export default function LegalLayout({ title, description, updated, children }) {
  const crumbs = [{ label: 'Home', to: '/' }, { label: title }]
  return (
    <>
      <Seo title={title} description={description} jsonLd={breadcrumbLd(crumbs)} />
      <PageHero breadcrumbs={crumbs} eyebrow="Legal" title={title} intro={`Last updated: ${updated}`} />
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-6">
          <Notice className="mb-10">
            This document is a general template provided for transparency. It should be reviewed by a qualified legal professional before being relied upon.
          </Notice>
          <div className="prose-legal">{children}</div>
        </div>
      </section>
    </>
  )
}
