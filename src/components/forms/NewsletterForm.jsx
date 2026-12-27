import { useState } from 'react'
import { ArrowRight, Loader2 } from 'lucide-react'
import { isEmail } from '../../utils/validation'
import { subscribeNewsletter } from '../../services/enquiryService'
import FormStatus from './FormStatus'

/** Newsletter UI. Reports honestly when no backend is connected. */
export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [status, setStatus] = useState(null)
  const [loading, setLoading] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    setStatus(null)
    if (!isEmail(email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setLoading(true)
    const result = await subscribeNewsletter({ email })
    setLoading(false)
    setStatus(result)
    if (result.ok) setEmail('')
  }

  return (
    <form onSubmit={onSubmit} noValidate className="w-full">
      <label htmlFor="newsletter-email" className="text-sm font-semibold text-white">
        Subscribe to our newsletter
      </label>
      <p className="text-base font-normal mt-1 text-slate-400">Technology insights and company updates, occasionally.</p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          aria-invalid={!!error}
          aria-describedby={error ? 'newsletter-error' : undefined}
          className="h-12 min-w-0 flex-1 rounded-full border border-white/15 bg-white/5 px-5 text-sm text-white placeholder:text-slate-500 focus:border-accent-400 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-500 px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-600 disabled:opacity-60"
        >
          {loading ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
          Subscribe
          {!loading && <ArrowRight className="size-4" aria-hidden="true" />}
        </button>
      </div>
      {error && (
        <p id="newsletter-error" className="mt-2 text-sm text-red-300">
          {error}
        </p>
      )}
      {status && <FormStatus result={status} dark compact className="mt-3" />}
    </form>
  )
}
