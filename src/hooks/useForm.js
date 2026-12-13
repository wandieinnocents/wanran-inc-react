import { useRef, useState } from 'react'
import { validate } from '../utils/validation'

/**
 * Small form state hook: values, per-field errors (validated on blur after
 * first touch, and fully on submit), a submitting flag and the last result.
 * Focuses the first invalid field on a failed submit.
 */
export default function useForm({ initial, rules, onSubmit }) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState(null)
  const formRef = useRef(null)

  const field = (name) => ({
    value: values[name] ?? '',
    error: touched[name] ? errors[name] : undefined,
    onChange: (e) => {
      const next = { ...values, [name]: e.target.value }
      setValues(next)
      if (touched[name]) setErrors(validate(next, rules))
    },
    onBlur: () => {
      setTouched((t) => ({ ...t, [name]: true }))
      setErrors(validate(values, rules))
    },
  })

  async function handleSubmit(e) {
    e.preventDefault()
    setResult(null)
    const errs = validate(values, rules)
    setErrors(errs)
    setTouched(Object.fromEntries(Object.keys(rules).map((k) => [k, true])))
    const first = Object.keys(rules).find((k) => errs[k])
    if (first) {
      formRef.current?.querySelector(`[name="${first}"]`)?.focus()
      return
    }
    setSubmitting(true)
    try {
      const res = await onSubmit(values)
      setResult(res)
      if (res?.ok) {
        setValues(initial)
        setTouched({})
      }
    } catch {
      setResult({ ok: false, reason: 'error', message: 'Something went wrong while sending. Please try again, or contact us directly.' })
    } finally {
      setSubmitting(false)
    }
  }

  const errorCount = Object.keys(errors).filter((k) => touched[k]).length

  return { values, setValues, field, handleSubmit, submitting, result, formRef, errorCount }
}
