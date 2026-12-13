/**
 * Hosting and domain pricing (Part 9). Prices and storage allocations are
 * company-provided: change them here only.
 */
export const domainPrices = [
  { tld: '.com', price: 55000 },
  { tld: '.org', price: 65000 },
  { tld: '.biz', price: 85000 },
  { tld: '.net', price: 75000 },
  { tld: '.info', price: 105000 },
  { tld: '.co', price: 150000 },
  { tld: '.ug', price: 150000 },
  { tld: '.ac', price: 150000 },
  { tld: '.sc', price: 150000 },
  { tld: '.ai', price: 150000 },
]

export const sslCertificate = { name: 'SSL Certificate', price: 50000, period: 'per year' }

export const hostingPlans = [
  { name: 'BASIC', storage: '1 GB', price: 90000, ideal: 'Personal sites and simple landing pages' },
  { name: 'BRONZE', storage: '5 GB', price: 150000, ideal: 'Small business websites' },
  { name: 'SILVER', storage: '10 GB', price: 200000, ideal: 'Growing business and portfolio sites' },
  { name: 'GOLD', storage: '15 GB', price: 250000, ideal: 'Established organisations and busy sites', featured: true },
  { name: 'PLATINUM', storage: '20 GB', price: 300000, ideal: 'Content-rich and institutional websites' },
  { name: 'EXECUTIVE', storage: '25 GB', price: 350000, ideal: 'Multiple sites and larger web applications' },
].map((plan) => ({ ...plan, priceLabel: `UGX ${plan.price.toLocaleString('en-US')} / Year` }))

export const hostingFeatures = [
  'SSL certificate',
  'Professional email accounts',
  'SMTP support',
  'Virus protection',
  'IMAP/POP support',
  'MySQL and PostgreSQL databases',
  'Supported PHP, Python and Node.js environments',
  'Supported WordPress, Joomla and Drupal installations',
  'Technical support',
]

export const hostingBenefits = [
  { title: 'Domain registration', icon: 'Globe', text: 'Register the domain that represents your brand, from popular global extensions to country domains.' },
  { title: 'SSL certificates', icon: 'Lock', text: 'Encrypt traffic between your website and visitors, and show the trusted padlock in browsers.' },
  { title: 'Professional technical support', icon: 'LifeBuoy', text: 'Speak to a team that helps you set up, troubleshoot and grow your online presence.' },
  { title: 'Affordable hosting', icon: 'Coins', text: 'Transparent annual pricing designed for individuals, startups and established organisations.' },
  { title: 'cPanel management', icon: 'LayoutDashboard', text: 'Manage files, databases, email accounts and installations from a familiar control panel.' },
  { title: 'Performance-focused hosting', icon: 'Gauge', text: 'Hosting environments configured with website speed and stability in mind.' },
  { title: 'Customisation and upgrades', icon: 'RefreshCw', text: 'Move to a larger package or request customisation as your needs grow.' },
  { title: 'Ugandan domain registration', icon: 'MapPin', text: 'Get a local .ug domain to show customers you are proudly based in Uganda.' },
]

export const hostingFaqs = [
  {
    question: 'How do I register a domain?',
    answer:
      'Contact us by WhatsApp, phone or email with the domain name you would like. We will check its availability, confirm the price for the extension and guide you through registration.',
  },
  {
    question: 'How do I pay for hosting?',
    answer:
      'Our team will share the available payment options and invoice details when you choose a package. Please contact us to confirm current payment methods.',
  },
  {
    question: 'How long does domain registration take?',
    answer:
      'Many domains are activated shortly after registration and payment are confirmed, but timing varies by extension and registry. Some country domains, such as .ug, may require additional verification. Contact us for an estimate for your chosen domain.',
  },
  {
    question: 'Can I migrate from another hosting provider?',
    answer:
      'Yes. We offer website migration assistance. Contact our team with details of your current hosting so we can advise on the steps involved.',
  },
  {
    question: 'Can I use a domain I already own?',
    answer:
      'In most cases, yes. You can point your existing domain to our hosting or transfer it to us. We will advise on the best option for your situation.',
  },
  {
    question: 'Can I upgrade my hosting package?',
    answer:
      'Yes. You can move to a larger package as your website grows. Contact us and we will explain how the upgrade and any price difference are handled.',
  },
  {
    question: 'What happens when my hosting expires?',
    answer:
      'We recommend renewing before the expiry date to avoid interruption to your website and email. Please contact our team for details of our renewal and expiry policy.',
  },
]
