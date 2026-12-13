export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).trim())

/** Same pattern the wandiecms backend uses for phone numbers. */
export const isPhone = (v) => /^[+0-9 ()-]{9,18}$/.test(String(v).trim())

/**
 * Validate `values` against a simple rule map:
 * { field: { required: 'Label', email: true, phone: true, max: 5000 } }
 */
export function validate(values, rules) {
  const errors = {}
  for (const [field, rule] of Object.entries(rules)) {
    const value = String(values[field] ?? '').trim()
    if (rule.required && !value) {
      errors[field] = `Please enter your ${rule.required.toLowerCase()}.`
      if (rule.select) errors[field] = `Please select ${rule.required.toLowerCase()}.`
      continue
    }
    if (!value) continue
    if (rule.email && !isEmail(value)) errors[field] = 'Please enter a valid email address.'
    else if (rule.phone && !isPhone(value)) errors[field] = 'Please enter a valid phone number, e.g. +256 700 000 000.'
    else if (rule.min && value.length < rule.min) errors[field] = `Please add a little more detail (at least ${rule.min} characters).`
    else if (rule.max && value.length > rule.max) errors[field] = `Please keep this under ${rule.max} characters.`
  }
  return errors
}
