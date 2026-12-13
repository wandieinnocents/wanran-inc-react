/**
 * Insights / blog articles. Field names follow the CMS `blogs` resource.
 *
 * IMPORTANT: all articles below are DRAFT sample content (isDraft: true) shown
 * so the layout can be reviewed. Replace them with genuine, approved articles.
 * `author` is null until a verified author is supplied.
 */
export const insightCategories = [
  { slug: 'software-development', name: 'Software Development' },
  { slug: 'business-technology', name: 'Business Technology' },
  { slug: 'digital-transformation', name: 'Digital Transformation' },
  { slug: 'website-development', name: 'Website Development' },
  { slug: 'design-innovation', name: 'Design & Innovation' },
  { slug: 'technology-training', name: 'Technology Training' },
]

const cat = (slug) => insightCategories.find((c) => c.slug === slug)

export const articles = [
  {
    slug: 'signs-your-business-needs-custom-software',
    title: 'Five Signs Your Business Is Ready for Custom Software',
    category: cat('software-development'),
    isDraft: true,
    author: null,
    published_at: '2026-11-20',
    featured_image: '/images/code-screen.webp',
    imageAlt: 'Source code on a laptop screen in a dark room',
    excerpt:
      'Spreadsheets and disconnected tools can only take a growing organisation so far. Here are practical signs it may be time for a system built around your processes.',
    content: [
      'Many organisations begin with spreadsheets, messaging apps and off-the-shelf tools. That is a sensible start, but as operations grow, these tools can create duplicated work, inconsistent data and slow reporting.',
      { type: 'h2', text: '1. Your team re-enters the same data in several places' },
      'When staff copy information between spreadsheets and systems, errors creep in and time is lost. A centralised system captures data once and makes it available wherever it is needed.',
      { type: 'h2', text: '2. Reports take days instead of minutes' },
      'If management reports require manual compilation, decisions are made on outdated information. Custom software can generate reports on demand.',
      { type: 'h2', text: '3. Your processes do not fit available products' },
      'Generic products may force you to change how you work. Custom software is designed around your workflows, approvals and roles.',
      { type: 'h2', text: 'What to do next' },
      'Start by documenting your key processes and the problems they cause. A short requirements discussion with a technology partner can clarify whether custom software, an existing product or a process change is the right step.',
    ],
  },
  {
    slug: 'what-makes-a-business-website-effective',
    title: 'What Makes a Business Website Effective in 2026?',
    category: cat('website-development'),
    isDraft: true,
    author: null,
    published_at: '2026-11-05',
    featured_image: '/images/laptop-code.webp',
    imageAlt: 'Website code on a laptop in a bright workspace',
    excerpt:
      'Beyond good looks: the essentials of speed, clarity, mobile experience and trust that turn website visitors into enquiries.',
    content: [
      'A business website has one main job: help the right visitors understand what you offer and take the next step. Design matters, but clarity, speed and trust matter just as much.',
      { type: 'h2', text: 'Clear messaging above the fold' },
      'Visitors should understand who you are, what you do and how to contact you within seconds of arriving.',
      { type: 'h2', text: 'Mobile-first experience' },
      'Many visitors browse on phones. Layouts, buttons and forms must work comfortably on small screens.',
      { type: 'h2', text: 'Performance and discoverability' },
      'Fast pages keep visitors engaged and support search visibility. Optimised images, clean code and good metadata all contribute.',
      { type: 'list', items: ['Clear calls to action on every page', 'Visible contact details', 'Real, verifiable content and case studies'] },
    ],
  },
  {
    slug: 'practical-first-steps-digital-transformation',
    title: 'Practical First Steps in Digital Transformation',
    category: cat('digital-transformation'),
    isDraft: true,
    author: null,
    published_at: '2026-10-22',
    featured_image: '/images/strategy-meeting.webp',
    imageAlt: 'Team attending a technology strategy presentation',
    excerpt:
      'Digital transformation does not have to start with a large project. Small, well-chosen improvements often deliver the fastest value.',
    content: [
      'Digital transformation is often described in large, abstract terms. In practice, successful organisations usually start small, prove value and build momentum.',
      { type: 'h2', text: 'Start with a real problem' },
      'Identify a process that frustrates staff or customers, such as manual approvals or slow reporting, and improve it first.',
      { type: 'h2', text: 'Involve the people who do the work' },
      'Staff who use a process daily know where the friction is. Involving them early improves adoption.',
      { type: 'h2', text: 'Measure and iterate' },
      'Define what success looks like before you begin, then review progress and adjust.',
    ],
  },
  {
    slug: 'why-ui-ux-design-saves-development-costs',
    title: 'How Good UI/UX Design Reduces Development Costs',
    category: cat('design-innovation'),
    isDraft: true,
    author: null,
    published_at: '2026-10-08',
    featured_image: '/images/ux-sticky-notes.webp',
    imageAlt: 'Designer sketching user goals and wireframes',
    excerpt:
      'Testing ideas with wireframes and prototypes is far cheaper than rewriting finished code. Here is why design should come first.',
    content: [
      'Changing a wireframe takes minutes. Changing a finished, tested feature can take days. That is the core economic argument for investing in UI/UX design early.',
      { type: 'h2', text: 'Validate before you build' },
      'Prototypes let stakeholders and users experience a product before development, revealing misunderstandings early.',
      { type: 'h2', text: 'Design systems speed up delivery' },
      'Reusable components and clear specifications reduce guesswork for developers and keep interfaces consistent.',
    ],
  },
  {
    slug: 'choosing-the-right-domain-and-hosting',
    title: 'Choosing the Right Domain and Hosting for Your Business',
    category: cat('business-technology'),
    isDraft: true,
    author: null,
    published_at: '2026-09-24',
    featured_image: '/images/server-room.webp',
    imageAlt: 'Server racks in a data centre',
    excerpt:
      'Your domain and hosting affect credibility, email and website performance. A simple guide to making a sound choice.',
    content: [
      'Your domain is your address online, and your hosting is where your website and email live. Both influence how professional and reliable your organisation appears.',
      { type: 'h2', text: 'Pick a memorable domain' },
      'Choose a short, easy-to-spell name. Consider a local extension such as .ug if you serve Ugandan customers.',
      { type: 'h2', text: 'Match hosting to your needs' },
      'Consider storage, email accounts, databases and support. Start with what you need and upgrade as you grow.',
      { type: 'h2', text: 'Secure it with SSL' },
      'An SSL certificate encrypts traffic and shows visitors your site is secure.',
    ],
  },
  {
    slug: 'building-practical-tech-skills',
    title: 'Building Practical Technology Skills That Employers Value',
    category: cat('technology-training'),
    isDraft: true,
    author: null,
    published_at: '2026-09-10',
    featured_image: '/images/team-collaboration.webp',
    imageAlt: 'Learners collaborating on laptops',
    excerpt:
      'Certificates help, but practical projects and problem-solving ability set learners apart. How to approach learning technology effectively.',
    content: [
      'Learning technology is most effective when theory is quickly applied to real problems. Projects build confidence, reveal gaps and create a portfolio others can see.',
      { type: 'h2', text: 'Learn by building' },
      'Choose small projects that solve real problems, then gradually increase complexity.',
      { type: 'h2', text: 'Seek feedback and mentorship' },
      'Reviews from experienced practitioners accelerate learning and build good habits.',
    ],
  },
]

export const getArticle = (slug) => articles.find((a) => a.slug === slug)
