# AHTSON HOLDINGS LTD — Corporate Website

A fast, accessible, fully responsive one-page corporate website for **AHTSON HOLDINGS LTD (AHL)**, a 100% Papua New Guinean owned company based in Port Moresby. AHL delivers international-standard consulting, operations support, inspection, specialised training, HSE and quality systems, project management and renewable energy & water services to the oil and gas, marine and renewable energy sectors in Papua New Guinea.

The content has been updated to reflect the supplied **`Ahtson Holdings Ltd Company Profile.pdf`** (7 pages), which supersedes the earlier draft profile. The site presents AHL's seven capability areas, its value proposition, industries served, six reasons clients choose AHL, its service pledge, national content and human capability commitments (including the 88% → 11% expatriate workforce result), four core values and five strategic goals.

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
| `assets/js/main.js` | Mobile menu, scroll spy, scroll-reveal animations, capability filters, footer capability links, enquiry pre-selection, form validation and email composition. |
| `assets/fonts/` | Self-hosted **Barlow Condensed** (600/700/800) and **Inter** variable (400–700) Latin WOFF2 files. |
| `assets/images/` | Optimised WebP photography, logo mark, logo, favicons, PWA icon and Open Graph share image. |
| `site.webmanifest` | Web app manifest (name, description, theme colour, icons). |
| `robots.txt` | Search engine crawling instructions. |
| `README.md` | This guide. |
| `logo.png`, `OIP.webp` | Original supplied artwork. `OIP.webp` is only a palette reference and is not used by the site; `logo.png` is the original company logo. Do not upload these source files to public hosting unless you intend to publish them. |

### Company facts shown on the site

All company information comes from the supplied profile and prior supplied company facts. No contact details, statistics or client names have been invented.

| Item | Value used on the site |
| --- | --- |
| Business name | Ahtson Holdings Ltd (AHL) / AHTSON HOLDINGS LTD |
| Business type | Private company, 100% Papua New Guinean owned |
| Location | Port Moresby, National Capital District, Papua New Guinea |
| Postal address | P.O. Box 1103, Port Moresby 121, NCD, Papua New Guinea |
| Phone | `(+675) 769 40493` (`tel:+67576940493`) |
| Email | `ahtsonholdings@gmail.com` |
| Registration | IPA Registered 11 August 2021 |
| Experience | 80+ years of combined hands-on oil, gas and marine experience across the leadership and consultant network |
| Tagline | `Success Stays On Track` |
| Sectors | Oil & gas, marine and renewable energy |

### Page sections (in order)

1. **Top utility bar** — Port Moresby location, 100% PNG owned, phone number, IPA registration date and email.
2. **Sticky header** — logo mark + `AHTSON HOLDINGS LTD` wordmark + `Success Stays On Track`, navigation (`Home`, `About`, `Services`, `Why Us`, `Values`, `Contact`) and a `Contact Us` button.
3. **Hero** — headline `International Standard Oil & Gas Consulting in Papua New Guinea`, lead paragraph built around 80+ years of combined global experience and 100% PNG ownership, `Our Services` / `Get In Touch` buttons and six sector/capability pills, with refinery-at-dusk photography.
4. **Trust bar** — `100% PNG Owned`, `IPA Registered 2021` and `80+ Years Combined Experience`.
5. **About Us** — supplied company paragraph, global expertise delivered locally, national capability (mentoring and coaching Papua New Guinean graduates and pairing expatriate specialists with national counterparts) and local employment.
6. **Mission & Vision** — the full supplied Vision statement, the revised Mission statement, the `Success Stays On Track` commitment image and the **five strategic goals**.
7. **Services** — the **seven capability areas** from the profile, category filters, progressive-enhancement `Full capability scope` expanders containing every profile service bullet, a five-photo capability gallery (refinery, LNG terminal, marine terminal, tanker, safety training) and an enquiry call-to-action.
8. **How We Add Value** — a seven-row client-need table (`How AHL helps` and `Benefit to the client`) and the eight **Industries We Serve**.
9. **Why Choose Us** — the six reasons clients choose AHL, the supplied **Service Pledge**, and an 80+ years stat card.
10. **National Content & Human Capability** — the 88% → 11% expatriate workforce result achieved by training nationals, and the six commitments (national ownership and employment, accredited training, graduate development, knowledge transfer, client localisation support, community development).
11. **Core Values** — Integrity, Quality, Respect and Commitment to PNG, with the exact supplied copy.
12. **Contact** — email, phone, location, postal address, IPA registration, the `mailto:` explanation note and the validated enquiry form (capability list includes all seven areas plus `General Enquiry`).
13. **Footer** — company description, postal address, quick links, capability links, email/phone/location, `Contact Us` button, dynamic copyright year and `Success Stays On Track` tagline.

### Seven capability areas

The cards in `#services-grid` are grouped into four filter categories:

| Filter | Count | Capability areas |
| --- | --- | --- |
| `All Capabilities` | 7 | Everything below |
| `Operations` | 2 | Oil Refinery & LNG Operations; Marine Terminals, Bulk Oil Cargoes, Bunkering & Cargo Operations and Surveying |
| `Integrity & HSE` | 2 | Inspection & Asset Integrity; HSE, Quality & Work Management Systems |
| `Training & Advisory` | 3 | Specialised Training; Consulting & Project Management; Renewable Energy & Water |

Every bullet from the profile is included:

- **Oil Refinery & LNG Operations** — 10 bullets (card summary + `Full capability scope` expander).
- **Inspection & Asset Integrity** — 11 bullets (summary + expander).
- **Marine Terminals, Bulk Oil Cargoes, Bunkering & Cargo Operations and Surveying** — 5 bullets (summary + expander).
- **Specialised Training** — 4 bullets.
- **HSE, Quality & Work Management Systems** — 10 bullets (summary + expander).
- **Consulting & Project Management** — 9 bullets (summary + expander).
- **Renewable Energy & Water** — 4 bullets.

---

## 3. Features

- **Responsive** from 320 px phones to wide desktops; no horizontal scrolling at any width. On small screens the value table reflows into labelled cards and the capability gallery becomes a single column.
- **Accessible**: skip link, semantic landmarks, one `h1`, labelled form controls, visible keyboard focus, `aria-expanded` mobile menu with focus trap and `Escape` to close, live regions for filter counts and form status, native `<details>`/`<summary>` expanders, `prefers-reduced-motion` support, high-contrast/forced-colors support.
- **Mobile menu**: keyboard-friendly hamburger panel with backdrop, body scroll lock and automatic reset when resizing to desktop.
- **Capability filtering**: `All Capabilities (7)`, `Operations (2)`, `Integrity & HSE (2)` and `Training & Advisory (3)`. Filtering is progressive enhancement — without JavaScript the filter buttons are hidden and all seven capability cards remain visible.
- **Footer capability links**: clicking a capability link while a filter is active resets the filter to `All Capabilities` so the target card is visible, then scrolls to it below the sticky header.
- **Enquire pre-selection**: each card's `Enquire` link opens the contact section with that capability pre-selected in the dropdown.
- **Scroll experience**: sticky header shadow, active nav highlighting, scroll-reveal animations, back-to-top button, and staggered card entrances.
- **SEO**: exact page title `AHTSON HOLDINGS LTD | Oil & Gas Consulting Papua New Guinea`, meta description, Open Graph and Twitter cards, 1200×630 share image, descriptive alt text, JSON-LD `ProfessionalService` schema (including postal address, phone, email, founding date and capability topics), `robots.txt` and web manifest. Production-domain steps for adding canonical/`og:url` absolute URLs are listed below.
- **Performance**: self-hosted subset fonts, preloaded above-the-fold fonts and hero image, WebP photography, lazy loading below the fold, explicit width/height attributes to prevent layout shift, and compact hand-written CSS/JS with zero runtime libraries.

---

## 4. Contact form behaviour

The contact form is **front-end only** (there is no server or third-party form service):

1. JavaScript validates **Name** (required, at least 2 characters), **Company** (optional), **Email** (required, valid format), **Phone** (optional; if entered, 7–15 digits with allowed spacing/punctuation), **Service Interested In** (required; one of the seven capability areas or `General Enquiry`) and **Message** (required, at least 10 characters).
2. Invalid fields receive inline messages, `aria-invalid="true"`, a live error count, and focus moves to the first invalid field.
3. On a valid submission, the browser opens the visitor's default email app with a pre-filled message addressed to **`ahtsonholdings@gmail.com`**, including name, company, email, phone, selected capability area and message.
4. A success panel confirms that the email app should be open, offers an **Open Email App Again** link with the same pre-filled message, and a **Send Another Message** button that resets the form.

**Important:** the website does not send email itself. The visitor must press **Send** in their own email application. If a visitor has no email app configured, the success panel and the visible `mailto:ahtsonholdings@gmail.com` links still let them contact the company manually. The phone number `(+675) 769 40493` is shown in the top bar, contact section and footer.

If you later want messages delivered without opening the visitor's email app, connect the form to a form backend (for example Formspree, Basin, Netlify Forms or your own endpoint), remove the `novalidate` attribute, and replace the `mailto:` composition in `assets/js/main.js` with a `fetch` request to that endpoint.

---

## 5. Deployment

The site is a static bundle. Deploy the contents of this folder (or at minimum `index.html` and the `assets/` folder plus `site.webmanifest` and `robots.txt`) to any static host. No build command or output directory transformation is needed.

### Netlify

- **Drag-and-drop:** open <https://app.netlify.com/drop> and drag this folder (or a zip containing `index.html` and `assets/`). Upload only the runtime files; keep source documents such as the supplied profile PDF/DOCX and `OIP.webp` private.
- **Git-connected:** create a site from the repository, leave the build command empty and set the publish directory to `.`.

### Vercel

- Import the repository, choose **Other** as the framework preset, leave the build command empty and set the output directory to `.`.
- Or deploy from the CLI with `npx vercel --prod` from this folder.

### GitHub Pages

1. Push the folder contents to a GitHub repository (omit the supplied profile PDF/DOCX and `OIP.webp`).
2. Go to **Settings → Pages**, choose **Deploy from a branch**, select `main` and the `/ (root)` folder.
3. Save and wait for the published URL.

### cPanel / shared hosting

1. Open **File Manager → `public_html`** (or a subfolder for a staging site).
2. Upload `index.html`, `assets/` (with all subfolders), `site.webmanifest` and `robots.txt`.
3. Confirm file permissions (folders `755`, files `644`) and visit your domain. HTTPS is normally provided by the host; enable it if available.

### After the production domain is connected

The design intentionally ships without an invented domain, so no canonical URL is hard-coded yet (a relative or placeholder canonical would be treated as invalid by search engines and audits). Once the real address is known (for example `https://www.your-domain.com`), make these updates in `index.html`:

- **Add** `<link rel="canonical" href="https://www.your-domain.com/">` in the `<head>`
- **Add** `<meta property="og:url" content="https://www.your-domain.com/">`
- Change `<meta property="og:image" content="assets/images/og-image.jpg">` to the full absolute URL (`https://www.your-domain.com/assets/images/og-image.jpg`)
- Change `<meta name="twitter:image" content="assets/images/og-image.jpg">` to the full absolute URL
- In the JSON-LD block, change `"logo"` and `"image"` to absolute URLs
- Uncomment and complete the `Sitemap:` line in `robots.txt` if you add a sitemap

Social networks generally require absolute image URLs for link previews, so this step matters for sharing.

---

## 6. Editing content

- **Text, links, phone/email details, capability copy and metadata** live in `index.html`, written with clear section comments.
- **Colours, spacing, typography and breakpoints** are design tokens at the top of `assets/css/styles.css` (`:root`). The main palette is navy `#0B1F35`, dark navy `#071626`, slate greys, white and amber `#F59E0B` / `#FBBF24`.
- **Capability categories** are controlled by `data-category` on each `.service-card` (`operations`, `integrity`, `advisory`). If you add, remove or re-group a capability, update:
  1. the card in `#services-grid` (including its `data-category`),
  2. the count badges on the filter buttons in `.services__filters`,
  3. the matching `<option>` in `#cf-service`,
  4. the footer link in the `Our Capabilities` column and its `data-footer-service` value,
  5. `filterLabels` in `assets/js/main.js` if a new category is introduced.
- **Capability details**: longer scope lists sit inside `<details class="service-card__details">` with a `<summary>Full capability scope</summary>`; the first part of the list is always visible on the card so the overview reads without expanding.
- **Dynamic copyright year** is set from the visitor's system clock by `assets/js/main.js` (`#current-year`).
- **Images** should ideally be WebP, around 1600–2000 px wide for hero/large photos and 1000–1400 px for cards. Keep the existing `width`/`height` attributes in proportion to avoid layout shift.
- The site was refreshed from the supplied **Company Profile PDF**; if a newer profile is supplied, update the Vision/Mission/values, capability bullets, value table, industries, why-choose-us points, national content stat/commitments, strategic goals and contact details together so the page stays internally consistent.

---

## 7. Quality checks completed

The refreshed site was tested in Chromium/Playwright at **320, 375, 414, 768, 1024, 1280 and 1440 px** widths:

- **Layout**: no horizontal overflow, no elements outside the viewport, no broken images and no console errors at any tested width. Table-to-card reflow verified down to 320 px.
- **Scroll-reveal**: all 46 reveal elements resolve to full visibility after scrolling at every width.
- **Mobile menu**: open/close via button, backdrop click, `Escape`, focus wrap (forward and backward), close on navigation and close when resizing to desktop.
- **Capability filters**: `operations` (2), `integrity` (2), `advisory` (3) and `all` (7) counts and category mapping verified; status text updates; reveal opacity resolves; footer capability links reset the filter and land the target card below the sticky header; `Enquire` links pre-select the correct capability and scroll to the contact section.
- **Contact form**: empty-submit errors, live re-validation, invalid email/phone/short-message errors, valid submission producing the correct `mailto:ahtsonholdings@gmail.com` subject/body with the selected capability (e.g. `Service Enquiry: Oil Refinery & LNG Operations - …`), success panel focus, and `Send Another Message` reset. Dropdown contains the seven capability areas plus `General Enquiry`.
- **No-JavaScript fallback**: filters hidden, all 7 capability cards and the form remain visible.
- **Reduced-motion mode**: content immediately visible, hero zoom disabled, smooth scrolling disabled, filters still functional.
- **Automated axe-core scan** (WCAG 2.0/2.1/2.2 A/AA + best practices) at desktop and mobile widths: **0 violations**. (Axe reports the gradient/pseudo-element-backed text in the hero, mission and national sections as "incomplete" because it cannot compute a single background colour; those combinations were chosen for high contrast and the solid-background components all pass.)
- **Lighthouse** audit of the local preview after the refresh: **desktop 100 / 100 / 100 / 100** and **mobile 93–94 / 100 / 100 / 100** (Performance / Accessibility / Best Practices / SEO), with **0 layout shift (CLS)** in both modes. Mobile Performance varies between runs and networks (a contended run scored lower); re-run Lighthouse after deployment and after any content changes.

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
