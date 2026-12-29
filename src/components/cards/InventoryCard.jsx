import { Package } from 'lucide-react'
import SmartImage from '../ui/SmartImage'
import WhatsAppButton from '../ui/WhatsAppButton'
import { formatUGX } from '../../utils/format'

/** One stock item with its price, availability and a WhatsApp enquiry button. */
export default function InventoryCard({ item }) {
  const inStock = item.quantity > 0
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-line">
      {item.image ? (
        <SmartImage src={item.image} alt={item.name} ratio="aspect-4/3" />
      ) : (
        <div className="grid aspect-4/3 place-items-center bg-surface">
          <Package className="size-12 text-slate-300" aria-hidden="true" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="text-ink">{item.category}</span>
          <span className={`rounded-full px-2.5 py-1 text-xs font-semibold text-ink ring-1 ${inStock ? 'bg-emerald-50 ring-emerald-200' : 'bg-slate-100 ring-slate-200'}`}>
            {inStock ? `${item.quantity} in stock` : 'Out of stock'}
          </span>
        </div>
        <h3 className="mt-3 text-xl leading-snug font-bold text-ink">{item.name}</h3>
        {item.description && <p className="mt-2 text-base leading-relaxed font-normal text-ink">{item.description}</p>}
        <div className="mt-auto pt-5">
          <p className="font-display text-xl font-bold text-ink">{item.price ? formatUGX(item.price) : 'Price on request'}</p>
          <WhatsAppButton
            className="mt-4 w-full"
            label={inStock ? 'Enquire on WhatsApp' : 'Ask about availability'}
            message={`Hello Wandie Global Inc., I would like to ask about this item from your inventory: ${item.name}.`}
          />
        </div>
      </div>
    </article>
  )
}
