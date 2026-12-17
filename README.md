# Estech Solutions Website

Estech Solutions is positioned as an AI Operations Partner for logistics, haulage, freight forwarding, customs brokerage, warehousing, and supply chain companies.

## Mission
Reduce repetitive operational work so logistics companies can lower operating costs, respond faster to customers, reduce mistakes, and improve visibility.

## Vision
A logistics industry where routine coordination is automated, exceptions are visible, and operations teams spend more time solving customer and revenue problems.

## Creative direction
The site uses an original "Paper to Process" art direction: warm paper ground, ink typography, one safety-orange signal, thin editorial rules, and numbered chapters. The signature interaction is an illustrative workflow model — toggle a five-task operation stream between manual and assisted modes to watch an honest, transparent hours estimate change (the arithmetic is shown on the page).

## Architecture
Static website: semantic HTML, one hand-rolled CSS design system, and vanilla JavaScript. No frameworks or third-party runtimes.

### Technology
- HTML5 with semantic landmarks, structured data, and a skip link
- `assets/style.css` — full design system (typography, grid, components, responsive rules, reduced-motion handling)
- `assets/app.js` — mobile menu, scroll reveals, active nav, and the leak interaction
- `assets/roi-calculator.js` — ROI estimator logic
- Self-hosted variable fonts: Archivo (display) and Inter (body) in `assets/fonts/`
- Optimized imagery: WebP (900 px card variants + 1600 px large variants), lazy-loaded, with intrinsic width/height to prevent layout shift
- XML sitemap (generated from all pages) and robots directives
- Schema.org structured data on key pages

## Project structure
- `index.html` — homepage with the signature workflow interaction
- `ai-for-*.html` — dedicated industry landing pages
- `ai-workflow-systems.html`, `ai-agents-for-operations.html`, `ai-automation-for-saas.html` — services pages
- `resources.html` and `resources/*.html` — SEO resource library
- `roi-calculator.html` — interactive productivity estimator
- `works.html` — workflow examples
- `contact.html` — operations review form (Web3Forms)
- `about.html`, `hire.html`, `privacy.html`, `terms.html` — company and legal pages
- `assets/` — CSS, JS, fonts, and images
- `sitemap.xml` and `robots.txt` — technical SEO files

## Deployment
Deploy the repository as a static site on Vercel, Netlify, GitHub Pages, or any static hosting provider. The production domain used in metadata is `https://estechsolutions.vercel.app/`.

## Contribution guide
Keep copy outcome-led and executive-friendly. Do not lead with generic AI language. Every page should answer: what operational cost is reduced, what process gets faster, why the buyer should trust Estech, and what happens next.

## Company Positioning
Estech is not positioned as a software agency. Estech is an AI Operations Company helping logistics and supply chain businesses improve operational performance.

## Accessibility & performance
- Target WCAG 2.2 AA: semantic structure, visible focus, labelled forms, keyboard-supported menu and FAQ, and `prefers-reduced-motion` fallbacks
- All interactive controls meet minimum target sizes; content is visible without JavaScript
- Homepage and key pages ship in a few hundred kilobytes before images; images are lazy-loaded and served in next-gen formats