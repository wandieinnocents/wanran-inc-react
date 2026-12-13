import { company } from '../data/company'

/** Prefilled WhatsApp messages per context (Part 14). */
export const whatsappMessages = {
  general: 'Hello Wandie Global Inc., I would like to make an enquiry about your services.',
  hosting: 'Hello Wandie Global Inc., I am interested in your hosting and domain services.',
  website: 'Hello Wandie Global Inc., I would like to discuss a website design and development project.',
  software: 'Hello Wandie Global Inc., I would like to discuss a custom software development project.',
  mobile: 'Hello Wandie Global Inc., I would like to discuss a mobile application project.',
  uiux: 'Hello Wandie Global Inc., I would like to discuss UI/UX design for my product.',
  branding: 'Hello Wandie Global Inc., I would like to discuss graphics design and corporate branding.',
  ecommerce: 'Hello Wandie Global Inc., I would like to discuss an e-commerce solution.',
  consultancy: 'Hello Wandie Global Inc., I would like to discuss ICT consultancy for my organisation.',
  training: 'Hello Wandie Global Inc., I would like to know more about your technical training programmes.',
}

/**
 * Build a wa.me link. `context` picks a prefilled message; `message` overrides it.
 */
export function whatsappLink({ context = 'general', message } = {}) {
  const text = message || whatsappMessages[context] || whatsappMessages.general
  return `https://wa.me/${company.contact.whatsapp}?text=${encodeURIComponent(text)}`
}

export function hostingPlanMessage(plan) {
  return `Hello Wandie Global Inc., I am interested in the ${plan.name} hosting package (${plan.storage} storage, ${plan.priceLabel}). Please share the next steps.`
}
