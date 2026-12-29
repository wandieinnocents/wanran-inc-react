import { useState } from 'react'
import { ArrowRight, Package } from 'lucide-react'
import Seo from '../../seo/Seo'
import { breadcrumbLd } from '../../seo/jsonLd'
import PageHero from '../../components/layout/PageHero'
import Button from '../../components/ui/Button'
import FilterTabs from '../../components/ui/FilterTabs'
import Reveal from '../../components/ui/Reveal'
import WhatsAppButton from '../../components/ui/WhatsAppButton'
import InventoryCard from '../../components/cards/InventoryCard'
import CTASection from '../../components/sections/CTASection'
import { inventory } from '../../data/inventory'

const crumbs = [{ label: 'Home', to: '/' }, { label: 'Inventory' }]
const categories = [...new Set(inventory.map((item) => item.category))]
const options = [
  { value: 'all', label: 'All Items', count: inventory.length },
  ...categories.map((c) => ({ value: c, label: c, count: inventory.filter((item) => item.category === c).length })),
]
const enquiry = 'Hello Wandie Global Inc., I would like to ask about the items in your inventory.'

export default function Inventory() {
  const [active, setActive] = useState('all')
  const list = active === 'all' ? inventory : inventory.filter((item) => item.category === active)

  return (
    <>
      <Seo
        title="Inventory"
        description="See the items listed by Wandie Global Inc. in Kampala, Uganda, and enquire about prices and availability."
        jsonLd={breadcrumbLd(crumbs)}
      />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Inventory"
        title="See What We Have Available."
        intro="Check items, prices and availability, then message us on WhatsApp to enquire."
        image="/images/tech-laptop.webp"
        imageAlt="Close-up of a laptop screen and keyboard"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button to="/contact" size="lg">
            Contact Us <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
          <WhatsAppButton size="lg" message={enquiry} />
        </div>
      </PageHero>

      <section className="section bg-surface" aria-labelledby="inventory-list">
        <div className="container-x">
          <h2 id="inventory-list" className="sr-only">
            Items
          </h2>
          {inventory.length ? (
            <>
              {categories.length > 1 && <FilterTabs label="Filter items by category" options={options} value={active} onChange={setActive} />}
              <p className="sr-only" aria-live="polite">
                {list.length} {list.length === 1 ? 'item' : 'items'} shown
              </p>
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((item, i) => (
                  <Reveal key={item.id} delay={(i % 3) * 0.07}>
                    <InventoryCard item={item} />
                  </Reveal>
                ))}
              </div>
            </>
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <Package className="mx-auto size-10 text-slate-300" aria-hidden="true" />
              <p className="mt-4 font-semibold text-ink">No items listed yet</p>
              <p className="mt-1 text-base font-normal text-ink">Message us to ask what is currently available.</p>
            </div>
          )}
        </div>
      </section>

      <CTASection title="Looking for something specific?" text="Tell us what you need and our team will get back to you." />
    </>
  )
}
