import { services, servicePath } from './services'

export const mainNav = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  {
    label: 'Services',
    to: '/services',
    children: services.map((s) => ({ label: s.title, to: servicePath(s.slug), icon: s.icon })),
  },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Inventory', to: '/inventory' },
  { label: 'Innovations', to: '/innovations' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact Us', to: '/contact' },
]

export const footerQuickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Inventory', to: '/inventory' },
  { label: 'Innovations', to: '/innovations' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'Request a Quote', to: '/request-quote' },
]

export const footerServiceLinks = services.map((s) => ({ label: s.shortTitle, to: servicePath(s.slug) }))

export const legalLinks = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms and Conditions', to: '/terms' },
]
