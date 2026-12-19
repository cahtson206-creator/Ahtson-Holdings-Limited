# AHTSON HOLDINGS LTD — Corporate Website

A fast, accessible, fully responsive one-page corporate website for **AHTSON HOLDINGS LTD**, a 100% nationally owned Papua New Guinea company providing international standard Oil & Gas consulting, training, manpower and consumable supply services.

Built with semantic **HTML5**, modern **CSS3** and dependency-free **vanilla JavaScript**. There is no build step, no framework and no runtime third-party dependency: fonts and photography are served from this folder.

---

## 1. Preview locally

A local web server is recommended so that the self-hosted fonts load with the intended typography.

Open PowerShell (or Terminal) in this folder and run **one** of the following:

```powershell
cd "C:\Users\User\Documents\AHL Website"

# Option A — Node.js (no install needed; npx downloads "serve" on first run)
npx serve .

# Option B — Node.js alternative
npx http-server -p 8080 -c-1

# Option C — Python 3 (if installed)
python -m http.server 8080
```

Then open the URL printed in the terminal (for example `http://localhost:3000` or `http://localhost:8080`).

In **VS Code** you can also right-click `index.html` and choose **Open with Live Server** if the Live Server extension is installed.

> **Opening `index.html` directly by double-clicking** also displays the page and all interactive features work, but Chrome and Edge block self-hosted web fonts on `file://` URLs. The page then falls back to system fonts. Use a local server above (or the deployed HTTPS site) for the exact design.

No installation, compilation or environment variables are required.

---

## 2. What is included

| File / folder | Purpose |
| --- | --- |
| `index.html` | Complete one-page website: SEO metadata, Open Graph/Twitter tags, JSON-LD, inline SVG icon sprite and all content. Add the canonical URL after the domain is connected (see section 5). |
| `assets/css/styles.css` | Full responsive stylesheet (mobile-first, design tokens, accessibility, animations, reduced-motion and print styles). |
| `assets/js/main.js` | Mobile menu, scroll spy, scroll-reveal animations, service filters, form validation and email composition. |
| `assets/fonts/` | Self-hosted **Barlow Condensed** (600/700/800) and **Inter** variable (400–700) Latin WOFF2 files. |
| `assets/images/` | Optimised WebP photography, logo mark, original logo, favicons, PWA icon and Open Graph share image. |
| `site.webmanifest` | Web app manifest (name, theme colour, icons). |
| `robots.txt` | Search engine crawling instructions. |
| `README.md` | This guide. |
| `logo.png`, `AHTSON HOLDINGS LTD _Company Profile.docx/.pdf`, `OIP.webp` | Original supplied source material. Not required by the website at runtime; do not upload these to public hosting. |

### Page sections (in order)

1. **Top utility bar** — location, ownership, IPA registration date and email.
2. **Sticky header** — logo mark + `AHTSON HOLDINGS LTD` wordmark + `Success Stays On Track`, navigation (`Home`, `About`, `Services`, `Why Us`, `Values`, `Contact`) and a `Contact Us` button.
3. **Hero** — exact headline and sub-headline, `Our Services` / `Get In Touch` buttons, four service-area pills, with refinery-at-dusk photography.
4. **Trust bar** — `100% PNG Owned`, `IPA Registered 2021`, `60+ Years Combined Experience`.
5. **About Us** — supplied company paragraph, consultants locally and abroad, mentoring/coaching PNG national graduates, commitment to employing locals.
6. **Mission & Vision** — supplied mission statement, commitment image and three vision-in-practice factors.
7. **Services** — all 14 services, category filter, capability photo mosaic (refinery, LNG terminal, marine terminal, tanker, safety training) and enquiry call-to-action.
8. **Why Choose Us** — the five supplied differentiators with a 60+ years stat card.
9. **Core Values** — Integrity, Quality and Respect cards with the exact supplied copy.
10. **Contact** — email/location/registration details and the validated enquiry form.
11. **Footer** — company description, quick links, service links, contact details, dynamic copyright year and `Success Stays On Track` tagline.

---

## 3. Features

- **Responsive** from 320 px phones to wide desktops; no horizontal scrolling at any width.
- **Accessible**: skip link, semantic landmarks, one `h1`, labelled form controls, visible keyboard focus, `aria-expanded` mobile menu with focus trap and `Escape` to close, live regions for filter counts and form status, `prefers-reduced-motion` support, high-contrast/forced-colors support.
- **Mobile menu**: keyboard-friendly hamburger panel with backdrop, body scroll lock and automatic reset when resizing to desktop.
- **Service filtering**: `All Services (14)`, `Operations Consulting (5)`, `Safety & Quality (6)`, `Training (1)` and `Inspection & Surveying (2)`. Filtering is progressive enhancement — without JavaScript all 14 cards remain visible.
- **Footer service links**: clicking a service link while a filter is active resets the filter so the target card is visible, then scrolls to it.
- **Enquire pre-selection**: each card's `Enquire` link opens the contact section with that service pre-selected in the dropdown.
- **Scroll experience**: sticky header shadow, active nav highlighting, scroll-reveal animations, back-to-top button, and staggered card entrances.
- **SEO**: exact page title, meta description, Open Graph and Twitter cards, 1200×630 share image, descriptive alt text, JSON-LD `ProfessionalService` schema, `robots.txt` and web manifest. Production-domain steps for adding canonical/`og:url` absolute URLs are listed below.
- **Performance**: self-hosted subset fonts, preloaded above-the-fold fonts and hero image, WebP photography, lazy loading below the fold, width/height attributes to prevent layout shift, and compact hand-written CSS/JS with zero runtime libraries.

---

## 4. Contact form behaviour

The contact form is **front-end only** (there is no server or third-party form service):

1. JavaScript validates **Name** (required, at least 2 characters), **Company** (optional), **Email** (required, valid format), **Phone** (optional; if entered, 7–15 digits with allowed spacing/punctuation), **Service Interested In** (required) and **Message** (required, at least 10 characters).
2. Invalid fields receive inline messages, `aria-invalid="true"`, a live error count, and focus moves to the first invalid field.
3. On a valid submission, the browser opens the visitor's default email app with a pre-filled message addressed to **`ahtsonholdings@gmail.com`**, including name, company, email, phone, selected service and message.
4. A success panel confirms that the email app should be open, offers an **Open Email App Again** link with the same pre-filled message, and a **Send Another Message** button that resets the form.

**Important:** the website does not send email itself. The visitor must press **Send** in their own email application. If a visitor has no email app configured, the success panel and the visible `mailto:ahtsonholdings@gmail.com` links still let them contact the company manually.

If you later want messages delivered without opening the visitor's email app, connect the form to a form backend (for example Formspree, Basin, Netlify Forms or your own endpoint), remove the `novalidate` attribute, and replace the `mailto:` composition in `assets/js/main.js` with a `fetch` request to that endpoint.

---

## 5. Deployment

The site is a static bundle. Deploy the contents of this folder (or at minimum `index.html` and the `assets/` folder plus `site.webmanifest` and `robots.txt`) to any static host. No build command or output directory transformation is needed.

### Netlify

- **Drag-and-drop:** open <https://app.netlify.com/drop> and drag this folder (or a zip containing `index.html` and `assets/`). Do not include the supplied `.docx`/`.pdf` if you prefer to keep them private.
- **Git-connected:** create a site from the repository, leave the build command empty and set the publish directory to `.`.

### Vercel

- Import the repository, choose **Other** as the framework preset, leave the build command empty and set the output directory to `.`.
- Or deploy from the CLI with `npx vercel --prod` from this folder.

### GitHub Pages

1. Push the folder contents to a GitHub repository.
2. Go to **Settings → Pages**, choose **Deploy from a branch**, select `main` and the `/ (root)` folder.
3. Save and wait for the published URL.

### cPanel / shared hosting

1. Open **File Manager → `public_html`** (or a subfolder for a staging site).
2. Upload `index.html`, `assets/` (with all subfolders), `site.webmanifest` and `robots.txt`.
3. Confirm file permissions (folders `755`, files `644`) and visit your domain. HTTPS is normally provided by the host; enable it if available.

### After the production domain is connected

The design intentionally ships without an invented domain, so no canonical URL is hard-coded yet (a relative or placeholder canonical would be treated as invalid by search engines and audits). Once the real address is known (for example `https://www.ahtsonholdings.com`), make these updates in `index.html`:

- **Add** `<link rel="canonical" href="https://www.your-domain.com/">` in the `<head>`
- **Add** `<meta property="og:url" content="https://www.your-domain.com/">`
- Change `<meta property="og:image" content="assets/images/og-image.jpg">` to the full absolute URL (`https://www.your-domain.com/assets/images/og-image.jpg`)
- Change `<meta name="twitter:image" content="assets/images/og-image.jpg">` to the full absolute URL
- In the JSON-LD block, change `"logo"` and `"image"` to absolute URLs
- Uncomment and complete the `Sitemap:` line in `robots.txt` if you add a sitemap

Social networks generally require absolute image URLs for link previews, so this step matters for sharing.

---

## 6. Editing content

- **Text, links, phone/email details, service copy and metadata** live in `index.html`, written with clear section comments.
- **Colours, spacing, typography and breakpoints** are design tokens at the top of `assets/css/styles.css` (`:root`). The main palette is navy `#0B1F35`, dark navy `#071626`, slate greys, white and amber `#F59E0B` / `#FBBF24`.
- **Service categories** are controlled by `data-category` on each `.service-card` (`operations`, `safety`, `training`, `inspection`). If you add or remove a service, update:
  1. the card in `#services-grid`,
  2. the count badges on the filter buttons,
  3. the matching `<option>` in `#cf-service`,
  4. `filterLabels` in `assets/js/main.js` if a new category is introduced.
- **Dynamic copyright year** is set from the visitor's system clock by `assets/js/main.js` (`#current-year`).
- **Images** should ideally be WebP, around 1600–2000 px wide for hero/large photos and 1000–1400 px for cards. Keep the existing `width`/`height` attributes in proportion to avoid layout shift.

---

## 7. Quality checks completed

The finished site was tested in Chromium/Playwright across **320, 375, 414, 768, 1024, 1280 and 1440 px** widths:

- No horizontal overflow, broken images or console errors at any tested width.
- All scroll-reveal elements resolve to full visibility.
- Mobile menu: open/close via button, backdrop click, `Escape`, focus wrap (forward and backward), close on navigation and close when resizing to desktop.
- Service filters: 14/5/6/1/2 counts and category mapping verified; footer service links reset filters and land the target card below the sticky header; `Enquire` links pre-select the correct service.
- Contact form: empty-submit errors, live re-validation, invalid email/phone/short-message errors, valid submission producing the correct `mailto:ahtsonholdings@gmail.com` subject/body, success panel focus, and `Send Another Message` reset.
- No-JavaScript fallback: filters hidden, all 14 service cards and the form remain visible.
- Reduced-motion mode: content immediately visible, hero zoom disabled, smooth scrolling disabled, filters still functional.
- Automated **axe-core** scan (WCAG 2.0/2.1/2.2 A/AA + best practices) at desktop and mobile widths: **0 violations**.
- **Lighthouse** audit of the local preview at the time of testing: **desktop 100 / 100 / 100 / 100** and **mobile 94 / 100 / 100 / 100** (Performance / Accessibility / Best Practices / SEO), with **0 layout shift (CLS)** in both modes. Mobile Performance can vary slightly between runs and networks; re-run Lighthouse after deployment and after any content changes.

---

## 8. Photo credits

Photography is sourced from **Pexels** under the [Pexels License](https://www.pexels.com/license/) (free to use; attribution not required, appreciated here). Images were resized and converted to WebP for this site.

| Website asset | Pexels photo | Photographer |
| --- | --- | --- |
| `hero-refinery-2000.webp`, `hero-refinery-1200.webp`, `og-image.jpg` (background) | [15893881](https://www.pexels.com/photo/15893881/) | Michael Pointner |
| `about-engineers.webp`, `capability-safety.webp` | [1216589](https://www.pexels.com/photo/1216589/) | Pexels contributor (see photo page) |
| `mission-facility.webp` | [32399139](https://www.pexels.com/photo/32399139/) | Igor Passchier |
| `why-worker.webp` | [2760241](https://www.pexels.com/photo/2760241/) | Pexels contributor (see photo page) |
| `capability-refinery.webp` | [41742093](https://www.pexels.com/photo/41742093/) | Selim Sengul |
| `capability-lng.webp` | [24244231](https://www.pexels.com/photo/24244231/) | Diego F. Parra |
| `capability-marine.webp` | [38601494](https://www.pexels.com/photo/38601494/) | Ian Panelo |
| `capability-tanker.webp` | [38646186](https://www.pexels.com/photo/38646186/) | eduraw |

The AHTSON HOLDINGS LTD logo (`logo.png`, `logo-mark.png`, favicons and manifest icons derived from it) is supplied company artwork and remains the property of AHTSON HOLDINGS LTD.

## 9. Font credits

- **Barlow Condensed** (SemiBold, Bold, ExtraBold) — Google Fonts, [SIL Open Font License 1.1](https://openfontlicense.org/).
- **Inter** (variable, 400–700) — Google Fonts, [SIL Open Font License 1.1](https://openfontlicense.org/).

Both families are self-hosted from `assets/fonts/` as Latin-subset WOFF2 files; the site makes no runtime requests to Google Fonts.
