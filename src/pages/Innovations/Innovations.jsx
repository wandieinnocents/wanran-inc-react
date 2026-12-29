import { ArrowRight, Lightbulb } from 'lucide-react'
import Seo from '../../seo/Seo'
import { breadcrumbLd } from '../../seo/jsonLd'
import PageHero from '../../components/layout/PageHero'
import Button from '../../components/ui/Button'
import Reveal from '../../components/ui/Reveal'
import WhatsAppButton from '../../components/ui/WhatsAppButton'
import InnovationCard from '../../components/cards/InnovationCard'
import CTASection from '../../components/sections/CTASection'
import { innovations } from '../../data/innovations'

const crumbs = [{ label: 'Home', to: '/' }, { label: 'Innovations' }]

export default function Innovations() {
  return (
    <>
      <Seo
        title="Innovations"
        description="Explore new ideas and technology projects from Wandie Global Inc. in Kampala, Uganda."
        jsonLd={breadcrumbLd(crumbs)}
      />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Innovations"
        title="New Ideas, Built With Technology."
        intro="We embrace new technologies and creative approaches to problem-solving. This is where we share the ideas we are working on."
        image="/images/workspace.webp"
        imageAlt="Large open-plan office with people working at computers"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button to="/contact" size="lg">
            Share Your Idea <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
          <WhatsAppButton size="lg" message="Hello Wandie Global Inc., I would like to talk about an idea or innovation." />
        </div>
      </PageHero>

      <section className="section bg-surface" aria-labelledby="innovations-list">
        <div className="container-x">
          <h2 id="innovations-list" className="sr-only">
            Our innovations
          </h2>
          {innovations.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {innovations.map((item, i) => (
                <Reveal key={item.id} delay={(i % 3) * 0.07}>
                  <InnovationCard item={item} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <Lightbulb className="mx-auto size-10 text-slate-300" aria-hidden="true" />
              <p className="mt-4 font-semibold text-ink">No innovations listed yet</p>
              <p className="mt-1 text-base font-normal text-ink">Have an idea of your own? We would like to hear about it.</p>
            </div>
          )}
        </div>
      </section>

      <CTASection title="Have an idea worth building?" text="Tell us about the problem you want to solve and our team will get back to you." />
    </>
  )
}
