/**
 * Portfolio records. Field names follow the CMS `projects` resource.
 *
 * IMPORTANT: every record below is DEMONSTRATION content (isDemo: true) that
 * illustrates the type of work Wandie Global Inc. delivers. None of them names
 * or implies a real client, approval or result. Replace them with verified
 * case studies (and set isDemo: false) when real material is available.
 */
export const portfolioCategories = [
  { slug: 'websites', name: 'Websites' },
  { slug: 'software', name: 'Software Systems' },
  { slug: 'mobile', name: 'Mobile Applications' },
  { slug: 'branding', name: 'Graphics & Branding' },
  { slug: 'uiux', name: 'UI/UX Design' },
  { slug: 'ecommerce', name: 'E-Commerce' },
]

const cat = (slug) => portfolioCategories.find((c) => c.slug === slug)

export const projects = [
  {
    slug: 'corporate-website-concept',
    title: 'Corporate Website Concept',
    category: cat('websites'),
    isDemo: true,
    is_featured: true,
    image: '/images/analytics-laptop.webp',
    imageAlt: 'Responsive corporate website concept displayed on a laptop',
    summary: 'A demonstration of a fast, responsive corporate website with clear service pages and enquiry journeys.',
    overview:
      'This demonstration project shows how we approach a corporate website for a services organisation: a clear information architecture, modern visual identity and pages designed to convert visitors into enquiries.',
    requirements: [
      'Present services clearly to different audiences',
      'Make it easy for visitors to get in touch',
      'Allow staff to update news and pages without a developer',
    ],
    challenges:
      'Corporate websites often grow into collections of disconnected pages. The challenge is creating a structure that stays simple as content grows.',
    solution:
      'A modular page system with reusable sections, a content management back office and consistent calls to action across every page.',
    technologies: ['React', 'Tailwind CSS', 'Laravel', 'MySQL'],
    gallery: ['/images/laptop-code.webp', '/images/code-monitors.webp', '/images/ui-wireframes.webp', '/images/business-meeting.webp', '/images/developer-laptop.webp'],
  },
  {
    slug: 'business-management-system-concept',
    title: 'Business Management System Concept',
    category: cat('software'),
    isDemo: true,
    is_featured: true,
    image: '/images/dashboard.webp',
    imageAlt: 'Business management dashboard with charts on a tablet',
    summary: 'A demonstration ERP-style platform covering sales, inventory, finance and reporting in one system.',
    overview:
      'This demonstration project illustrates a modular business management system that brings sales, stock, purchasing, finance and reporting into one centralised platform.',
    requirements: [
      'Centralise operations across departments and branches',
      'Reduce manual record keeping',
      'Provide real-time reports for management',
    ],
    challenges:
      'Organisations often run critical processes on spreadsheets and paper, which makes reporting slow and data inconsistent.',
    solution:
      'Role-based modules sharing a single database, with dashboards, audit trails and exportable reports for decision-makers.',
    technologies: ['Laravel', 'PHP', 'MySQL', 'REST API', 'Tailwind CSS'],
    gallery: ['/images/developers-discussing.webp', '/images/office-team.webp', '/images/analytics-laptop.webp', '/images/presentation.webp', '/images/code-screen.webp'],
  },
  {
    slug: 'mobile-service-app-concept',
    title: 'Mobile Service App Concept',
    category: cat('mobile'),
    isDemo: true,
    is_featured: true,
    image: '/images/mobile-app.webp',
    imageAlt: 'Smartphone displaying a mobile app dashboard interface',
    summary: 'A demonstration cross-platform app for bookings, notifications and account management.',
    overview:
      'This demonstration project shows a cross-platform mobile application that lets customers book services, receive notifications and manage their accounts.',
    requirements: [
      'Work on both Android and iOS',
      'Connect securely to an existing backend',
      'Deliver timely notifications to customers',
    ],
    challenges:
      'Mobile users expect fast, intuitive apps that work well on varied devices and network conditions.',
    solution:
      'A cross-platform application with a lightweight interface, offline-friendly screens and a secure API connection.',
    technologies: ['React Native', 'REST API', 'Laravel', 'Push notifications'],
    gallery: ['/images/woman-developer.webp', '/images/ui-wireframes.webp', '/images/ux-sticky-notes.webp', '/images/team-laptops.webp', '/images/developer-laptop.webp'],
  },
  {
    slug: 'brand-identity-system-concept',
    title: 'Brand Identity System Concept',
    category: cat('branding'),
    isDemo: true,
    is_featured: false,
    image: '/images/design-studio.webp',
    imageAlt: 'Brand colour palettes and design sketches on a desk',
    summary: 'A demonstration identity system: logo, palette, typography and applied marketing materials.',
    overview:
      'This demonstration project illustrates how we develop a cohesive brand identity and apply it across print and digital materials.',
    requirements: [
      'A distinctive, versatile logo',
      'A colour and typography system',
      'Templates for everyday marketing materials',
    ],
    challenges:
      'Without clear guidelines, brand materials quickly become inconsistent across teams and suppliers.',
    solution:
      'A brand toolkit with logo variations, colour palette, typography and practical guidelines, applied to stationery and social media templates.',
    technologies: ['Adobe Illustrator', 'Adobe Photoshop', 'Figma'],
    gallery: ['/images/business-meeting.webp', '/images/ux-sticky-notes.webp', '/images/ui-wireframes.webp', '/images/team-laptops.webp', '/images/consulting-meeting.webp'],
  },
  {
    slug: 'dashboard-ux-redesign-concept',
    title: 'Dashboard UX Redesign Concept',
    category: cat('uiux'),
    isDemo: true,
    is_featured: false,
    image: '/images/ui-wireframes.webp',
    imageAlt: 'Dashboard wireframes being sketched on a tablet',
    summary: 'A demonstration of a research-led redesign of a complex admin dashboard.',
    overview:
      'This demonstration project shows a user-centred redesign of an admin dashboard, from research and wireframes to a reusable design system.',
    requirements: [
      'Simplify navigation for daily tasks',
      'Make key information visible at a glance',
      'Create reusable components for developers',
    ],
    challenges:
      'Admin dashboards tend to accumulate features until everyday tasks become hard to find.',
    solution:
      'Task-based navigation, clearer information hierarchy and a component library documented for consistent implementation.',
    technologies: ['Figma', 'Design systems', 'Usability testing'],
    gallery: ['/images/ux-sticky-notes.webp', '/images/dashboard.webp', '/images/business-meeting.webp', '/images/analytics-laptop.webp', '/images/developers-discussing.webp'],
  },
  {
    slug: 'online-store-concept',
    title: 'Online Store Concept',
    category: cat('ecommerce'),
    isDemo: true,
    is_featured: true,
    image: '/images/ecommerce-payment.webp',
    imageAlt: 'Customer paying by phone, illustrating an online store concept',
    summary: 'A demonstration online store with product management, checkout and order tracking.',
    overview:
      'This demonstration project illustrates an online store with catalogue management, a streamlined checkout and order fulfilment tools.',
    requirements: [
      'Easy product and stock management',
      'A simple, trustworthy checkout',
      'Order and delivery tracking for staff',
    ],
    challenges:
      'Complicated checkouts lead to abandoned carts, and disconnected stock records cause overselling.',
    solution:
      'A clean storefront, short checkout with payment integration and a back office linking orders to inventory.',
    technologies: ['Laravel', 'React', 'MySQL', 'Payment gateway API'],
    gallery: ['/images/analytics-laptop.webp', '/images/tech-laptop.webp', '/images/mobile-app.webp', '/images/ui-wireframes.webp', '/images/office-team.webp'],
  },
]

export const getProject = (slug) => projects.find((p) => p.slug === slug)
