export const formatUGX = (amount) => `UGX ${Number(amount).toLocaleString('en-US')}`

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

/** Approximate reading time from plain or HTML-ish content blocks. */
export function readingTime(blocks = []) {
  const text = blocks
    .map((b) => (typeof b === 'string' ? b : [b.text, ...(b.items || [])].filter(Boolean).join(' ')))
    .join(' ')
  const words = text.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 220))
}
