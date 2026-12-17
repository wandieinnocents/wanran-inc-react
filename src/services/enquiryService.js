/**
 * Enquiry submission layer.
 *
 * No backend is connected yet, so every function returns
 * `{ ok: false, reason: 'not_configured' }` and the UI tells the visitor to
 * use WhatsApp, phone or email instead. Nothing ever pretends to have sent.
 *
 * To connect the wandiecms Laravel API later:
 *   1. Set VITE_API_BASE_URL=https://<tenant-host>/api/v1 in .env
 *   2. Implement `post()` below with fetch(), e.g. POST `${base}/forms/contact`
 *      with { name, phone, email, subject, message }; the API answers with
 *      { success, message, errors } (errors = field → messages on 422).
 *   3. Return { ok: true, message } only when the API confirms success.
 */

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')

export const isSubmissionConfigured = () => Boolean(API_BASE)

const notConfigured = {
  ok: false,
  reason: 'not_configured',
  message:
    'Online submission is not connected yet, so this message has not been sent. Please contact us directly on WhatsApp, by phone or by email and we will be glad to help.',
}

async function post(path, payload) { // eslint-disable-line no-unused-vars
  // Intentionally not implemented: UI-only build (no API connection yet).
  await new Promise((r) => setTimeout(r, 450))
  return notConfigured
}

/** Contact page form. Maps to POST /forms/contact when connected. */
export function submitContact(values) {
  return post('/forms/contact', {
    name: values.name,
    phone: values.phone,
    email: values.email,
    subject: 'General enquiry',
    message: [
      `Service required: ${values.service}`,
      values.budget && `Budget: ${values.budget}`,
      '',
      values.message,
    ]
      .filter((l) => l !== undefined && l !== false && l !== null)
      .join('\n'),
  })
}

/** Request a Quote form. Maps to POST /forms/contact (subject "Quotation") when connected. */
export function submitQuote(values) {
  return post('/forms/contact', {
    name: values.name,
    phone: values.phone,
    email: values.email,
    subject: 'Quotation',
    message: [
      values.company && `Organisation: ${values.company}`,
      `Services required: ${values.service.join(', ')}`,
      values.budget && `Estimated budget: ${values.budget}`,
      values.timeline && `Timeline: ${values.timeline}`,
      '',
      values.description,
      values.notes && `\nAdditional notes: ${values.notes}`,
    ]
      .filter((l) => l !== undefined && l !== false && l !== null && l !== '')
      .join('\n'),
  })
}

/** Newsletter sign-up. No newsletter endpoint exists yet. */
export async function subscribeNewsletter() {
  await new Promise((r) => setTimeout(r, 350))
  return {
    ok: false,
    reason: 'not_configured',
    message: 'Newsletter sign-up is not live yet, so you have not been subscribed. Please check back soon.',
  }
}
