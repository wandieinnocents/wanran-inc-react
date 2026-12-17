/**
 * Central company profile. Every page reads company details from here.
 * Field names mirror the CMS `/api/v1/site` resource where one exists,
 * so this file can later be replaced by an API call.
 */
export const company = {
  name: 'WANDIE GLOBAL INC.',
  formalName: 'Wandie Global Inc.',
  shortMark: 'WANDIE',
  industry: 'Technology and Digital Solutions',
  established: 2019,
  tagline: 'Repetition beats talent',
  positioning:
    'Wandie Global Inc. is a technology and digital solutions company helping businesses, startups, institutions and individuals leverage technology to improve operations, solve challenges and achieve sustainable growth.',
  footerIntro:
    'A technology and digital solutions company helping businesses, startups, institutions and individuals turn ideas into practical, impactful digital solutions since 2019.',

  contact: {
    address: 'Bweyogerere, Kampala, Uganda',
    locality: 'Bweyogerere',
    region: 'Kampala',
    country: 'Uganda',
    countryCode: 'UG',
    phones: [
      { label: 'Primary', display: '+256 706 382 817', tel: '+256706382817' },
      { label: 'Alternative', display: '+256 770 440 053', tel: '+256770440053' },
    ],
    email: 'wandieinnocent2@gmail.com',
    whatsapp: '256790022849', // +256 790 022 849
  },

  /** Production domain: set VITE_SITE_URL. Never invented here. */
  siteUrl: (import.meta.env.VITE_SITE_URL || '').replace(/\/$/, ''),

  /**
   * Official social profiles. Left empty on purpose: add verified links only.
   * Example: { name: 'LinkedIn', href: 'https://www.linkedin.com/company/…', icon: 'linkedin' }
   */
  socials: [],

  mission:
    'To develop innovative, user-friendly and impactful technology solutions that empower businesses, organisations and individuals to achieve more through technology.',
  vision:
    'To become a leading technology and digital transformation company in Africa, recognised for delivering world-class solutions, innovation and professional technology training.',
  qualityPromise:
    'To deliver reliable, well-tested and user-friendly solutions, with honest communication and attention to detail from the first conversation to ongoing support.',
}

/** Company-provided statistics (Part 6.5). */
export const stats = [
  { value: 2019, label: 'Year Established', format: 'year' },
  { value: 800, suffix: '+', label: 'Organisations and Clients Served' },
  { value: 1000, suffix: '+', label: 'Learners Trained' },
  { value: 9, label: 'Technology and Creative Service Areas' },
]

export const coreValues = [
  { title: 'Integrity', icon: 'ShieldCheck', text: 'We uphold honesty, accountability and ethical business practices.' },
  { title: 'Professionalism', icon: 'BriefcaseBusiness', text: 'We maintain high standards in our work and client relationships.' },
  { title: 'Innovation', icon: 'Lightbulb', text: 'We embrace new technologies and creative approaches to problem-solving.' },
  { title: 'Excellence', icon: 'Award', text: 'We strive to deliver quality in everything we do.' },
  { title: 'Teamwork', icon: 'Users', text: 'We collaborate to achieve better outcomes.' },
  { title: 'Transparency', icon: 'Eye', text: 'We believe in open communication and building lasting trust.' },
  { title: 'Efficiency', icon: 'Gauge', text: 'We focus on delivering practical solutions that create value.' },
]

export const whyChooseUs = [
  {
    title: 'Client-Focused Solutions',
    icon: 'Handshake',
    text: 'Built around your goals and your users.',
  },
  {
    title: 'Experienced Technical Team',
    icon: 'Code2',
    text: 'Developers, designers and consultants who deliver.',
  },
  {
    title: 'Innovative Technologies',
    icon: 'Cpu',
    text: 'Modern, proven tools built to last.',
  },
  {
    title: 'User-Centred Design',
    icon: 'MousePointerClick',
    text: 'Clear, easy products people enjoy using.',
  },
  {
    title: 'Scalable Solutions',
    icon: 'Layers',
    text: 'Systems that grow with your business.',
  },
  {
    title: 'Professional Technical Support',
    icon: 'LifeBuoy',
    text: 'Reliable help long after launch.',
  },
]

export const processSteps = [
  { number: '01', title: 'Discovery & Planning', icon: 'Compass', text: 'Understand the business, goals and project requirements.' },
  { number: '02', title: 'Research & Analysis', icon: 'Search', text: 'Evaluate requirements and identify the most appropriate technical approach.' },
  { number: '03', title: 'UI/UX & Design', icon: 'PenTool', text: 'Develop the user experience and visual direction.' },
  { number: '04', title: 'Development', icon: 'Code2', text: 'Build and integrate the required digital solutions.' },
  { number: '05', title: 'Testing & Quality Assurance', icon: 'BadgeCheck', text: 'Validate functionality, performance, usability and reliability.' },
  { number: '06', title: 'Deployment & Support', icon: 'Rocket', text: 'Launch the solution and provide ongoing technical assistance.' },
]

/** Options shared by the contact and quote forms. Edit freely. */
export const budgetOptions = [
  'Under UGX 1,000,000',
  'UGX 1,000,000 – 3,000,000',
  'UGX 3,000,000 – 7,000,000',
  'UGX 7,000,000 – 15,000,000',
  'Above UGX 15,000,000',
  'Not sure yet',
]

export const timelineOptions = [
  'As soon as possible',
  'Within 1 month',
  '1 – 3 months',
  '3 – 6 months',
  'More than 6 months',
  'Flexible',
]
