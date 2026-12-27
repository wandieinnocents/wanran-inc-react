/**
 * The nine service areas. Field names follow the CMS `services` resource
 * (title, slug, icon, summary, description, image) plus page-specific content.
 * `layout` varies the service page presentation so pages don't feel cloned.
 */
export const services = [
  {
    slug: 'website-development',
    title: 'Website Design & Development',
    shortTitle: 'Website Development',
    icon: 'Globe',
    whatsapp: 'website',
    portfolioCategory: 'websites',
    image: '/images/laptop-code.webp',
    imageAlt: 'Laptop on a bright desk showing website source code',
    secondaryImage: '/images/analytics-laptop.webp',
    secondaryAlt: 'Website analytics dashboard open on a laptop',
    offersImage: '/images/code-monitors.webp',
    offersAlt: 'Laptop displaying website code on a desk',
    overviewImage: '/images/office-team.webp',
    overviewFocus: 'md:max-lg:object-right',
    overviewAlt: 'Developers building websites at their desks in a bright office',
    layout: 'imageRight',
    summary:
      'Professional, responsive websites that communicate your brand, showcase your services and turn visitors into customers.',
    headline: 'Websites That Build Trust, Engage Customers and Grow Businesses.',
    description: [
      'Your website is often the first interaction customers have with your business. At Wandie Global Inc., we design and develop professional websites that communicate your brand, showcase your services and create meaningful digital experiences.',
      'Our websites are built with usability, responsiveness, performance and search engine visibility in mind. Whether you need a corporate website, institutional website, portfolio, business website or a custom web platform, we deliver solutions tailored to your objectives.',
    ],
    detail: {
      heading: 'More than a digital brochure',
      text: [
        'A strong website works for your organisation around the clock. It answers questions, builds credibility and guides visitors towards the next step, whether that is a phone call, an enquiry or a purchase.',
        'We plan every website around your audience and goals first, then design clear page structures, write-friendly layouts and fast, mobile-ready interfaces that are easy for your team to manage after launch.',
      ],
      highlights: ['Responsive on every screen size', 'Search-friendly structure and metadata', 'Content you can update yourself'],
    },
    offers: [
      'Corporate and business websites',
      'Institutional websites',
      'WordPress development',
      'Custom website development',
      'Portfolio websites',
      'Website redesign',
      'Website maintenance',
      'SEO and performance optimisation',
      'Website security',
    ],
    benefits: [
      { title: 'Stronger online presence', icon: 'Globe2' },
      { title: 'Improved customer engagement', icon: 'MessagesSquare' },
      { title: 'Professional brand presentation', icon: 'Sparkles' },
      { title: 'Mobile-friendly experiences', icon: 'Smartphone' },
      { title: 'Better discoverability', icon: 'Search' },
      { title: 'Easier content management', icon: 'LayoutDashboard' },
    ],
    approach: [
      { title: 'Discovery', text: 'We learn about your organisation, audience, competitors and goals for the website.' },
      { title: 'Sitemap & content plan', text: 'We define the pages, user journeys and the content each page needs.' },
      { title: 'Design', text: 'We create the visual direction and key page layouts for your review.' },
      { title: 'Build & optimise', text: 'We develop a responsive, fast and search-friendly website.' },
      { title: 'Launch & handover', text: 'We go live, set up analytics where requested and train your team.' },
    ],
    faqs: [
      {
        question: 'How long does it take to build a website?',
        answer:
          'Timelines depend on the number of pages, features and how quickly content is available. A simple business website is usually faster than a custom web platform. We confirm a timeline once we understand your requirements.',
      },
      {
        question: 'Will I be able to update the website myself?',
        answer:
          'Yes. Where appropriate we build on a content management system and show your team how to update pages, news and images.',
      },
      {
        question: 'Do you redesign existing websites?',
        answer:
          'Yes. We can review your current website, keep what works and redesign the structure, look and performance where it needs improvement.',
      },
      {
        question: 'Can you host the website for us?',
        answer:
          'Yes. We offer domain registration and hosting packages. See our Hosting & Domain Services page for current prices.',
      },
    ],
  },
  {
    slug: 'software-development',
    title: 'Custom Software Development',
    shortTitle: 'Software Development',
    icon: 'Code2',
    whatsapp: 'software',
    portfolioCategory: 'software',
    image: '/images/software-developer.webp',
    imageAlt: 'Software developer writing code on a laptop and desktop computer in an office',
    secondaryImage: '/images/dashboard.webp',
    secondaryAlt: 'Business analytics dashboard on a tablet screen',
    overviewImage: '/images/code-screen.webp',
    overviewAlt: 'Application source code open on a laptop',
    layout: 'imageLeft',
    summary:
      'Tailored business systems that automate processes, centralise data and support better decisions as you grow.',
    headline: 'Transform Your Business Processes Through Intelligent Software.',
    description: [
      'We develop customised software solutions that help businesses and organisations automate processes, manage resources and make informed decisions.',
      'Our development approach focuses on understanding your operational requirements before designing and building software that addresses your specific challenges.',
      'From business management platforms to enterprise applications, we create scalable solutions that support operational efficiency and long-term growth.',
    ],
    detail: {
      heading: 'Software shaped around how you work',
      text: [
        'Off-the-shelf tools often force organisations to change their processes to fit the software. Custom software works the other way: it is designed around your workflows, roles, approvals and reporting needs.',
        'We analyse your operations, design a clear data model and build secure, maintainable systems that can integrate with the tools you already use and grow with your organisation.',
      ],
      highlights: ['Role-based access and audit trails', 'Integrations through secure APIs', 'Reports designed for decision-makers'],
    },
    offers: [
      'Business management systems',
      'Enterprise Resource Planning (ERP)',
      'Customer Relationship Management (CRM)',
      'Inventory and stock management',
      'Point of Sale (POS) systems',
      'Financial management systems',
      'Human Resource Management Systems',
      'School management systems',
      'Custom API development',
      'System integrations',
      'Database design and architecture',
    ],
    benefits: [
      { title: 'Improved operational efficiency', icon: 'Gauge' },
      { title: 'Reduced manual processes', icon: 'Workflow' },
      { title: 'Better data management', icon: 'Database' },
      { title: 'Centralised operations', icon: 'Network' },
      { title: 'Improved reporting', icon: 'BarChart3' },
      { title: 'Scalable business systems', icon: 'Layers' },
    ],
    approach: [
      { title: 'Requirements analysis', text: 'We map your processes, users, data and pain points in detail.' },
      { title: 'System architecture', text: 'We design the data model, modules, integrations and security approach.' },
      { title: 'Iterative development', text: 'We build in stages and share working releases for feedback.' },
      { title: 'Testing & data migration', text: 'We test thoroughly and help move existing data into the new system.' },
      { title: 'Training & support', text: 'We train users and support the system as your needs evolve.' },
    ],
    faqs: [
      {
        question: 'Why choose custom software over an off-the-shelf product?',
        answer:
          'Custom software fits your exact processes, can integrate with your existing tools and can grow with you. For some needs an existing product is the better choice, and we will tell you when that is the case.',
      },
      {
        question: 'Can you integrate with systems we already use?',
        answer:
          'Often, yes. Integration depends on whether the other system offers an API or data export. We assess this during the analysis phase.',
      },
      {
        question: 'Who owns the software when it is finished?',
        answer:
          'Ownership and licensing terms are agreed in the project contract before development begins. Contact us to discuss the arrangement that suits your organisation.',
      },
      {
        question: 'Do you provide support after launch?',
        answer:
          'Yes. We offer ongoing support and maintenance arrangements, agreed according to the size and needs of the system.',
      },
    ],
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile Application Development',
    shortTitle: 'Mobile Applications',
    icon: 'Smartphone',
    whatsapp: 'mobile',
    portfolioCategory: 'mobile',
    image: '/images/mobile-app.webp',
    imageAlt: 'Hand holding a smartphone showing a mobile app interface beside design screens',
    secondaryImage: '/images/woman-developer.webp',
    secondaryAlt: 'Developer working on a tablet device',
    offersImage: '/images/ui-wireframes.webp',
    offersAlt: 'Mobile app screens being wireframed on a tablet',
    overviewImage: '/images/team-laptops.webp',
    overviewAlt: 'Team working with laptops and phones around a shared table',
    layout: 'imageRight',
    summary:
      'Android, iOS and cross-platform applications that bring your services closer to customers with seamless experiences.',
    headline: 'Powerful Mobile Applications. Seamless Digital Experiences.',
    description: [
      'We transform ideas into powerful mobile applications that help businesses bring their services closer to customers.',
      'Our team focuses on creating applications that combine functionality, performance and intuitive user experiences.',
    ],
    detail: {
      heading: 'Your services, in your customers’ pockets',
      text: [
        'Mobile applications let customers, members and staff interact with your organisation anywhere. A well-designed app can simplify ordering, bookings, payments, field reporting and communication.',
        'We help you decide between native and cross-platform approaches, design the experience, connect the app to secure backend services and guide you through publishing.',
      ],
      highlights: ['Native and cross-platform options', 'Secure API and backend integration', 'Store publishing assistance'],
    },
    offers: [
      'Android application development',
      'iOS application development',
      'Cross-platform mobile applications',
      'Business applications',
      'E-commerce applications',
      'API and backend integration',
      'Mobile application maintenance',
      'Application deployment and publishing assistance',
    ],
    benefits: [
      { title: 'Improved customer engagement', icon: 'HeartHandshake' },
      { title: 'Convenient service delivery', icon: 'Zap' },
      { title: 'Better accessibility', icon: 'Accessibility' },
      { title: 'Digital business expansion', icon: 'TrendingUp' },
      { title: 'Improved user experience', icon: 'Smile' },
    ],
    approach: [
      { title: 'Concept & scope', text: 'We define the app’s users, core features and success measures.' },
      { title: 'UX & prototyping', text: 'We design key screens and test the flow before development.' },
      { title: 'App & API development', text: 'We build the application and the services it connects to.' },
      { title: 'Device testing', text: 'We test across screen sizes, operating system versions and network conditions.' },
      { title: 'Publishing & updates', text: 'We assist with store submission and plan future updates.' },
    ],
    faqs: [
      {
        question: 'Should my app be native or cross-platform?',
        answer:
          'It depends on your budget, timeline and the device features you need. Cross-platform is often efficient for business apps; native can suit apps with demanding performance needs. We recommend an approach after understanding your requirements.',
      },
      {
        question: 'Can you publish the app on Google Play and the App Store?',
        answer:
          'We provide publishing assistance. Store accounts are usually registered in your organisation’s name, and each store applies its own review process.',
      },
      {
        question: 'Does the app need a backend?',
        answer:
          'Most business apps need a backend for accounts, data and notifications. We can build one or integrate with your existing systems.',
      },
    ],
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    shortTitle: 'UI/UX Design',
    icon: 'PenTool',
    whatsapp: 'uiux',
    portfolioCategory: 'uiux',
    image: '/images/ux-sticky-notes.webp',
    imageAlt: 'Designer sketching wireframes for user goals on paper',
    secondaryImage: '/images/ui-wireframes.webp',
    secondaryAlt: 'Interface wireframes being drawn on a tablet with a stylus',
    overviewImage: '/images/business-meeting.webp',
    overviewAlt: 'Team mapping out ideas with sticky notes on a wall',
    layout: 'imageLeft',
    summary:
      'Research-led interface and experience design that makes digital products intuitive, accessible and enjoyable to use.',
    headline: 'Great Experiences Begin with Great Design.',
    description: [
      'We create meaningful digital experiences through user-centred design. Our UI/UX process focuses on understanding users, simplifying interactions and creating interfaces that are visually appealing and easy to use.',
      'We combine research, design thinking and modern interface design practices to develop digital products that improve usability and customer satisfaction.',
    ],
    detail: {
      heading: 'Design decisions grounded in people',
      text: [
        'Good design is not only about how a product looks. It is about whether people can find what they need, complete tasks confidently and come back again.',
        'We start with users and their goals, turn insights into wireframes and prototypes, and refine high-fidelity interfaces supported by reusable design systems your developers can implement consistently.',
      ],
      highlights: ['User research and journey mapping', 'Clickable prototypes before development', 'Scalable design systems'],
    },
    offers: [
      'User interface design',
      'User experience research',
      'Website interface design',
      'Mobile application design',
      'Wireframing',
      'Interactive prototyping',
      'Dashboard and admin panel design',
      'Design systems',
      'Usability evaluation',
    ],
    benefits: [
      { title: 'Higher usability and satisfaction', icon: 'Smile' },
      { title: 'Fewer costly development changes', icon: 'Coins' },
      { title: 'Consistent product experience', icon: 'Component' },
      { title: 'Clearer user journeys', icon: 'Route' },
      { title: 'Accessible interfaces', icon: 'Accessibility' },
      { title: 'Stronger brand perception', icon: 'Sparkles' },
    ],
    approach: [
      { title: 'Research', text: 'We learn about your users, their goals and current frustrations.' },
      { title: 'Information architecture', text: 'We organise content and flows so they make sense to users.' },
      { title: 'Wireframes', text: 'We sketch layouts and interactions quickly for early feedback.' },
      { title: 'Visual design & prototype', text: 'We create polished, interactive screens ready for testing.' },
      { title: 'Evaluate & hand off', text: 'We test, refine and hand over specs and components to developers.' },
    ],
    faqs: [
      {
        question: 'What is the difference between UI and UX?',
        answer:
          'UX (user experience) is about how a product works for people: structure, flows and ease of use. UI (user interface) is the visual layer: layout, typography, colour and components. We handle both.',
      },
      {
        question: 'Can you redesign an existing product?',
        answer:
          'Yes. We can run a usability evaluation of your current product and propose improvements, from quick fixes to a full redesign.',
      },
      {
        question: 'Which tools do you deliver designs in?',
        answer:
          'We work with modern collaborative design tools and agree the deliverable format with you at the start of the project.',
      },
    ],
  },
  {
    slug: 'branding',
    title: 'Graphics Design & Corporate Branding',
    shortTitle: 'Branding',
    icon: 'Palette',
    whatsapp: 'branding',
    portfolioCategory: 'branding',
    image: '/images/design-studio.webp',
    imageAlt: 'Colour swatches and brand design sketches on a designer’s desk',
    secondaryImage: '/images/business-meeting.webp',
    secondaryAlt: 'Creative team planning a brand campaign with sticky notes',
    offersImage: '/images/ux-sticky-notes.webp',
    offersAlt: 'Designer sketching layouts with a pen',
    overviewImage: '/images/ui-wireframes.webp',
    overviewAlt: 'Designer sketching layouts on a tablet',
    layout: 'imageRight',
    summary:
      'Memorable brand identities and marketing materials that stay consistent across digital and print platforms.',
    headline: 'Build a Brand That People Recognise and Remember.',
    description: [
      'Your brand is more than a logo. It is the identity, personality and visual representation of your organisation.',
      'At Wandie Global Inc., we help businesses establish professional brand identities through creative design and strategic visual communication.',
      'Our creative team delivers branding materials that maintain consistency across digital and print platforms.',
    ],
    detail: {
      heading: 'A consistent identity everywhere you appear',
      text: [
        'Customers form impressions quickly. A coherent visual identity, applied consistently from business cards to billboards and social media, makes your organisation look established and trustworthy.',
        'We develop brand foundations such as logos, colour palettes and typography, then design the everyday materials your team needs to communicate with confidence.',
      ],
      highlights: ['Logo and identity systems', 'Print-ready and digital formats', 'Brand guidelines for consistency'],
    },
    offers: [
      'Logo design',
      'Brand identity',
      'Corporate profiles',
      'Business cards',
      'Brochures',
      'Flyers and posters',
      'Banners and billboards',
      'Product and packaging design',
      'Social media graphics',
      'Vehicle branding',
      'Marketing materials',
    ],
    benefits: [
      { title: 'Professional first impressions', icon: 'Sparkles' },
      { title: 'Stronger brand recognition', icon: 'Eye' },
      { title: 'Consistency across channels', icon: 'Layers' },
      { title: 'Marketing that stands out', icon: 'Megaphone' },
      { title: 'Ready-to-use brand assets', icon: 'FolderOpen' },
    ],
    approach: [
      { title: 'Brand discovery', text: 'We explore your values, audience, competitors and personality.' },
      { title: 'Concepts', text: 'We develop creative directions for your review.' },
      { title: 'Refinement', text: 'We refine the chosen direction based on your feedback.' },
      { title: 'Brand toolkit', text: 'We prepare logo files, colours, typography and usage guidance.' },
      { title: 'Applications', text: 'We design print and digital materials using the new identity.' },
    ],
    faqs: [
      {
        question: 'What files will I receive for my logo?',
        answer:
          'We provide your logo in formats suitable for print and digital use, including vector files and web-friendly images, with colour and monochrome versions.',
      },
      {
        question: 'Can you refresh an existing brand instead of starting over?',
        answer:
          'Yes. We can modernise your existing identity while keeping the recognition you have already built.',
      },
      {
        question: 'Do you handle printing?',
        answer:
          'We prepare print-ready artwork. Please contact us to discuss printing arrangements for your specific materials.',
      },
    ],
  },
  {
    slug: 'ecommerce',
    title: 'E-Commerce Solutions',
    shortTitle: 'E-Commerce',
    icon: 'ShoppingCart',
    whatsapp: 'ecommerce',
    portfolioCategory: 'ecommerce',
    image: '/images/ecommerce-payment.webp',
    imageAlt: 'Customer paying with a mobile phone at a modern retail counter',
    secondaryImage: '/images/analytics-laptop.webp',
    secondaryAlt: 'Sales analytics dashboard on a laptop',
    overviewImage: '/images/mobile-app.webp',
    overviewAlt: 'Hand holding a smartphone with an app open',
    layout: 'imageLeft',
    summary:
      'Secure online stores with product, order, payment and delivery management that let you sell beyond physical locations.',
    headline: 'Take Your Business Beyond Physical Stores.',
    description: [
      'We build secure and scalable e-commerce platforms that enable businesses to sell products and services online.',
      'Our solutions provide businesses with the tools to manage products, process orders, receive payments and monitor their online operations from a centralised platform.',
    ],
    detail: {
      heading: 'Sell online with confidence',
      text: [
        'An online store opens your business to customers beyond your physical location and opening hours. Success depends on a smooth shopping experience and reliable operations behind the scenes.',
        'We design clear product browsing and checkout experiences, integrate suitable payment options and give your team the tools to manage stock, orders and deliveries efficiently.',
      ],
      highlights: ['Payment gateway integrations', 'Order and delivery management', 'Sales insights for growth'],
    },
    offers: [
      'Custom online stores',
      'Product management',
      'Shopping cart and checkout',
      'Payment gateway integrations',
      'Order management',
      'Delivery management',
      'Customer accounts',
      'Sales analytics',
      'Multi-vendor marketplaces',
    ],
    benefits: [
      { title: 'Sell around the clock', icon: 'Clock' },
      { title: 'Reach new customers', icon: 'Users' },
      { title: 'Streamlined order handling', icon: 'PackageCheck' },
      { title: 'Convenient online payments', icon: 'CreditCard' },
      { title: 'Data-driven decisions', icon: 'BarChart3' },
    ],
    approach: [
      { title: 'Business model review', text: 'We understand your products, customers, payments and logistics.' },
      { title: 'Store experience design', text: 'We design product pages, cart and checkout for conversion.' },
      { title: 'Platform build', text: 'We develop the store and its management back office.' },
      { title: 'Payments & delivery', text: 'We integrate payment providers and delivery workflows.' },
      { title: 'Launch & growth', text: 'We launch, monitor and help you improve sales performance.' },
    ],
    faqs: [
      {
        question: 'Which payment methods can my store accept?',
        answer:
          'This depends on the payment providers available for your business and region. We will advise on suitable options, such as mobile money and card payments, during planning.',
      },
      {
        question: 'Can I manage products and orders myself?',
        answer:
          'Yes. Your store includes a management dashboard for products, stock, orders and customers.',
      },
      {
        question: 'Can you build a marketplace with multiple vendors?',
        answer:
          'Yes. Multi-vendor marketplaces are part of our e-commerce services. Contact us to discuss your model and requirements.',
      },
    ],
  },
  {
    slug: 'hosting',
    title: 'Hosting & Domain Services',
    shortTitle: 'Hosting',
    icon: 'Server',
    whatsapp: 'hosting',
    portfolioCategory: null,
    image: '/images/server-room.webp',
    imageAlt: 'Rows of networked servers in a data centre',
    overviewImage: '/images/circuit-board.webp',
    overviewAlt: 'Close-up of a computer circuit board',
    layout: 'custom',
    summary:
      'Affordable domain registration, hosting, SSL and professional email to keep your business online and connected.',
    headline: 'Reliable Hosting. Professional Support. Your Business Online.',
    description: [
      'We provide affordable website hosting and domain registration services designed to help individuals, startups and established organisations establish and maintain their online presence.',
      'From registering your preferred domain to hosting your website and managing professional email accounts, we provide the essential services needed to keep your business connected.',
    ],
    offers: [
      'Domain name registration',
      'Shared website hosting',
      'SSL certificates',
      'Professional business email hosting',
      'cPanel hosting',
      'Website migration assistance',
      'Database hosting',
      'Technical support',
      'Hosting upgrades and customisation',
    ],
  },
  {
    slug: 'ict-consultancy',
    title: 'ICT Consultancy',
    shortTitle: 'ICT Consultancy',
    icon: 'Lightbulb',
    whatsapp: 'consultancy',
    portfolioCategory: 'software',
    image: '/images/consultant-video-call.webp',
    imageAlt: 'Smiling consultant explaining an idea on a laptop video call in an office',
    secondaryImage: '/images/consultant-light-suit.webp',
    secondaryAlt: 'Confident consultant in a light suit standing with arms folded outside a modern building',
    offersImage: '/images/laptop-office-kigali.webp',
    offersAlt: 'Man smiling while working on a laptop at a bright office desk',
    overviewImage: '/images/developer-smiling.webp',
    overviewAlt: 'Smiling technology professional at a desk with code on the screen behind him',
    overviewFocus: 'md:max-lg:object-[90%_50%]', // keeps the face in the narrow tablet crop
    layout: 'imageRight',
    summary:
      'Practical technology strategy, systems evaluation and digital transformation advice aligned with your objectives.',
    headline: 'Smarter Technology Decisions. Better Business Outcomes.',
    description: [
      'Technology should support your organisational objectives, not complicate them.',
      'Wandie Global Inc. provides ICT consultancy services to businesses and organisations seeking to improve their technology infrastructure, modernise operations and implement effective digital solutions.',
      'We assess existing systems, identify opportunities for improvement and recommend practical technology strategies that align with organisational needs.',
    ],
    detail: {
      heading: 'Independent, practical technology advice',
      text: [
        'Technology investments are significant, and the wrong choice can be costly. We help leaders understand their options, prioritise the right initiatives and plan implementation realistically.',
        'Our recommendations are grounded in your budget, people and processes, not in technology for its own sake.',
      ],
      highlights: ['Current-state systems assessment', 'Roadmaps with clear priorities', 'Vendor-neutral recommendations'],
    },
    offers: [
      'ICT strategy and planning',
      'Digital transformation consultancy',
      'Systems analysis and evaluation',
      'Technology infrastructure consultancy',
      'Software selection and implementation',
      'Database and systems architecture',
      'Business process automation',
      'IT support and technical advisory',
    ],
    benefits: [
      { title: 'Clear technology direction', icon: 'Compass' },
      { title: 'Better use of ICT budgets', icon: 'Coins' },
      { title: 'Reduced operational risk', icon: 'ShieldCheck' },
      { title: 'Modernised operations', icon: 'RefreshCw' },
      { title: 'Informed decision-making', icon: 'BrainCircuit' },
    ],
    approach: [
      { title: 'Stakeholder engagement', text: 'We interview leaders and users to understand priorities and challenges.' },
      { title: 'Assessment', text: 'We evaluate existing systems, infrastructure and processes.' },
      { title: 'Recommendations', text: 'We present options with trade-offs, costs and risks.' },
      { title: 'Roadmap', text: 'We agree a phased plan with clear priorities and responsibilities.' },
      { title: 'Implementation support', text: 'We support selection, rollout and adoption as needed.' },
    ],
    faqs: [
      {
        question: 'What does an ICT consultancy engagement look like?',
        answer:
          'Engagements vary from a short systems review to longer digital transformation support. We agree the scope, deliverables and timeline at the start.',
      },
      {
        question: 'Do you only recommend your own solutions?',
        answer:
          'No. Our aim is to recommend what best fits your needs, whether that is an existing product, a custom solution or a process change.',
      },
      {
        question: 'Can you help implement the recommendations?',
        answer:
          'Yes. We can support implementation directly or work alongside your internal team and other vendors.',
      },
    ],
  },
  {
    slug: 'technical-training',
    title: 'Technical Training',
    shortTitle: 'Technical Training',
    icon: 'GraduationCap',
    whatsapp: 'training',
    portfolioCategory: null,
    image: '/images/training-class.webp',
    imageAlt: 'Learners attending a technology training session in a classroom',
    secondaryImage: '/images/team-collaboration.webp',
    secondaryAlt: 'Learners collaborating on laptops during a practical session',
    overviewImage: '/images/learning.webp',
    overviewAlt: 'Learner taking notes at a wooden desk',
    layout: 'imageLeft',
    summary:
      'Practical, mentor-led programmes that build relevant digital skills for individuals, students, startups and organisations.',
    headline: 'Building Practical Technology Skills for the Digital Economy.',
    description: [
      'We believe in empowering individuals and organisations with the skills required to participate and compete in an increasingly digital world.',
      'Our technical training programmes combine practical learning, mentorship and industry-oriented instruction to help learners develop relevant digital skills.',
    ],
    detail: {
      heading: 'Learn by building real projects',
      text: [
        'We offer training opportunities for individuals, students, startups and organisations seeking to strengthen their technical capabilities.',
        'Our sessions emphasise hands-on practice and project work, so learners leave with skills they can apply immediately, whether in a job, a business or further study.',
      ],
      highlights: ['Hands-on, project-based learning', 'Mentorship from practitioners', 'Programmes for teams and individuals'],
    },
    offers: [
      'Website design and development',
      'Software development',
      'Mobile application development',
      'Graphics design',
      'UI/UX design',
      'Digital marketing',
      'Computer applications',
      'ICT fundamentals',
      'Practical project development',
    ],
    offersHeading: 'Training Areas',
    benefits: [
      { title: 'Job-ready practical skills', icon: 'Wrench' },
      { title: 'Guidance from practitioners', icon: 'UserCheck' },
      { title: 'Portfolio-building projects', icon: 'FolderKanban' },
      { title: 'Stronger team capability', icon: 'Users' },
      { title: 'Confidence with technology', icon: 'Rocket' },
    ],
    approach: [
      { title: 'Skills assessment', text: 'We understand each learner’s or team’s starting point and goals.' },
      { title: 'Programme design', text: 'We select the training areas and pace that fit.' },
      { title: 'Guided learning', text: 'Learners build skills through instruction, demonstrations and practice.' },
      { title: 'Project work', text: 'Learners apply skills on practical projects with mentorship.' },
      { title: 'Review & next steps', text: 'We review progress and recommend continued learning paths.' },
    ],
    faqs: [
      {
        question: 'Who can enrol in your training programmes?',
        answer:
          'Our programmes are designed for individuals, students, startups and organisations. Contact us to find a programme that suits your level and goals.',
      },
      {
        question: 'Do you offer corporate or group training?',
        answer:
          'Yes. We can arrange training for teams and organisations. Contact us to discuss your group size, focus areas and schedule.',
      },
      {
        question: 'How much do the programmes cost and how long are they?',
        answer:
          'Fees and duration depend on the training area and format. Please contact our team for current programme details and intake dates.',
      },
    ],
  },
]

export const getService = (slug) => services.find((s) => s.slug === slug)
export const servicePath = (slug) => `/services/${slug}`

/** Short title for use mid-sentence: lower case, but acronyms (UI/UX, ICT) keep their capitals. */
export const serviceNameInline = (service) =>
  service.shortTitle
    .split(' ')
    .map((w) => (w === w.toUpperCase() ? w : w.toLowerCase()))
    .join(' ')
    .replaceAll('-', '-\u2060') // word joiner: stops "e-commerce" breaking across lines
