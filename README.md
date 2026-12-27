# WANDIE GLOBAL INC. — Corporate Website

The corporate website of **Wandie Global Inc.**, a technology and digital solutions company in Bweyogerere, Kampala, Uganda.
*Technology. Innovation. Possibilities.*

Built with React 19, Vite, Tailwind CSS v4, React Router, Framer Motion and Lucide icons.

> **Status: UI only.** No backend or API connection yet. All content comes from local data files in `src/data/`.
> Forms validate on the client and then tell the visitor that online submission is not connected yet, pointing them to WhatsApp, phone or email. They never pretend a message was sent.

---

## Requirements

- Node.js 20.19+ (22 LTS recommended)
- npm 10+

## Installation

```bash
npm install
cp .env.example .env   # then edit values as needed
```

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server at http://localhost:5173 |
| `npm run build` | Builds for production into `dist/`, then writes `robots.txt` and `sitemap.xml` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Lints the code with oxlint |

## Environment variables (`.env`)

| Variable | Purpose |
|---|---|
| `VITE_SITE_URL` | Production domain, e.g. `https://www.example.com`. Used for canonical URLs, Open Graph URLs, structured data and `sitemap.xml`. **Leave empty until the official domain is confirmed.** Without it the sitemap is skipped and canonical tags are omitted. |
| `VITE_GA_ID` | Optional Google Analytics 4 measurement ID. Nothing loads when empty. |
| `VITE_GTM_ID` | Optional Google Tag Manager container ID. Nothing loads when empty. |
| `VITE_API_BASE_URL` | Reserved for the future Wandie CMS API connection (not used yet). |

Variables are read at **build time**: rebuild after changing them.

---

## Editing content

All content is centralised. Edit these files instead of components:

| File | Contents |
|---|---|
| `src/data/company.js` | Name, tagline, contacts, WhatsApp number, social links, mission, vision, statistics, core values, why-choose-us items, process steps, budget and timeline options |
| `src/data/services.js` | The nine services and the full content of each service page (copy, offers, benefits, approach, FAQs, images) |
| `src/data/hosting.js` | Domain prices, SSL price, hosting packages, features, benefits, hosting FAQs |
| `src/data/portfolio.js` | Portfolio categories and projects |
| `src/data/insights.js` | Insight categories and articles |
| `src/data/testimonials.js` | Approved client testimonials (empty by default) |
| `src/data/team.js` | Team members (empty by default) |
| `src/data/navigation.js` | Header and footer navigation |
| `src/utils/whatsapp.js` | Prefilled WhatsApp messages per context |

### Content you need to replace or supply

- **Portfolio**: all projects are **demonstration concepts** (`isDemo: true`) and are labelled on the site. Replace them with verified case studies and set `isDemo: false`. Add `outcomes: [...]` only for verified results.
- **Insights**: all articles are **draft samples** (`isDraft: true`) and are labelled. Replace them with genuine articles. Set `author` only when verified.
- **Testimonials**: empty, so an honest empty state shows. Add only client-approved testimonials.
- **Team**: empty, so a "coming soon" state shows. Add real members with photos in `public/images/team/`.
- **Social links**: `company.socials` is empty. Add only official profiles, e.g. `{ name: 'LinkedIn', href: 'https://…', icon: 'linkedin' }` (icons: `linkedin`, `x`, `facebook`, `instagram`).
- **Logo**: a typographic temporary wordmark in `src/components/ui/Logo.jsx`. Replace its contents with an `<img>` of the official logo. Also replace `public/favicon.svg` and `public/og-image.png` (1200×630).
- **Legal pages**: Privacy Policy and Terms are general templates and should be reviewed by a legal professional.

### Images

Photos are stored locally in `public/images/` as optimised WebP (sourced from Unsplash under the Unsplash License, except these from Pexels under the Pexels License: `software-developer.webp` and `developer-smiling.webp` by Naboth Otieno, `consultant-video-call.webp` by Okurut Eric, `consultant-light-suit.webp` by Musinga Pictures, `laptop-office-kigali.webp` by placiderapson). They are not of Wandie Global Inc. staff or clients. Replace them with company photography when available, keeping similar dimensions (about 1400px wide).

---

## Project structure

```
src/
  components/
    cards/        ServiceCard, ProjectCard, ArticleCard
    common/       Analytics (optional GA4 / GTM)
    forms/        Fields, FormStatus, NewsletterForm
    layout/       Header (dropdown + mobile drawer), Footer, PageHero, Breadcrumbs, ScrollManager
    sections/     Home and shared sections (HeroVisual, Stats, Process, CTA, …)
    ui/           Button, Icon, Accordion, Counter, SmartImage, WhatsAppButton, Logo, …
  data/           Centralised content (see above)
  hooks/          useForm
  layouts/        MainLayout
  pages/          Home, About, Services (index, shared ServicePage, Hosting), Portfolio, Insights,
                  Contact, Quote, Legal, NotFound
  routes/         AppRoutes (code-split pages)
  seo/            Seo (title, meta, Open Graph, canonical, JSON-LD), jsonLd builders
  services/       enquiryService (submission layer, not connected)
  styles/         index.css (Tailwind theme tokens)
  utils/          format, validation, whatsapp
scripts/generate-sitemap.mjs
```

The eight standard service pages share `pages/Services/ServicePage.jsx`, driven by `services.js`. Each has its own copy, images, layout variant, offers, benefits, approach and FAQs. Hosting has a dedicated page (`Hosting.jsx`) with pricing.

## Routes

`/`, `/about`, `/services`, `/services/website-development`, `/services/software-development`, `/services/mobile-app-development`, `/services/ui-ux-design`, `/services/branding`, `/services/ecommerce`, `/services/hosting`, `/services/ict-consultancy`, `/services/technical-training`, `/portfolio`, `/portfolio/:slug`, `/insights`, `/insights/:slug`, `/contact`, `/request-quote`, `/privacy-policy`, `/terms`, and a custom 404 page for everything else.

---

## What needs a backend or external service

| Feature | Current behaviour | To connect |
|---|---|---|
| Contact form | Validates, then shows "not sent: contact us directly" | Implement `post()` in `src/services/enquiryService.js`. The Wandie CMS endpoint is `POST /api/v1/forms/contact` (`name`, `phone`, `email`, `subject`, `message`). Return `{ ok: true, message }` only when the API confirms. |
| Request a Quote | Same as above | Already mapped to `/forms/contact` with subject `Quotation`; extra fields are folded into the message |
| Newsletter | Validates, then shows "not live yet" | Needs a newsletter provider or endpoint (`subscribeNewsletter()` in `enquiryService.js`) |
| Content (projects, articles, testimonials, team) | Local data files | Field names already mirror the Wandie CMS API resources (`projects`, `blogs`, `testimonials`, `team-members`), so files can be swapped for API calls |
| Google Maps | Embedded by place name (no coordinates) | None needed; edit `company.map.query` if required |
| Analytics | Off | Set `VITE_GA_ID` or `VITE_GTM_ID` |

WhatsApp, telephone and email links work without a backend.

---

## Deployment

1. Set `VITE_SITE_URL` to the production domain in `.env` (or in your host's build environment).
2. Run `npm run build`.
3. Upload the contents of `dist/` to any static host.

Because this is a single-page application, the server must send `index.html` for unknown paths:

- **Netlify**: add `public/_redirects` with `/*  /index.html  200`
- **Vercel**: add `vercel.json` with `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`
- **Apache / cPanel**: add `.htaccess` in the web root:
  ```apache
  RewriteEngine On
  RewriteBase /
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
  ```
- **Nginx**: `location / { try_files $uri $uri/ /index.html; }`

Unknown URLs render the custom 404 page in the browser. Note that with this fallback the HTTP status is still 200.
