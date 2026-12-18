# Site evolution, phase 1: plan

Branch: `site-evolution-phase1` (from `main` at `b408117`). One commit per item. Nothing is deployed or pushed until you say so.

## Step 0: what is there today

| Area | How it works now |
| --- | --- |
| Framework | React 19 + Vite 8, plain JSX, React Router 7 (`src/App.jsx`), Tailwind 3 with colour tokens in `src/index.css`. No UI library. |
| Content | All copy is in `src/data/*.js` (`content.js`, `products.js`, `projects.js`, `valley.js`, `seo.js`, `company.js`). Pages in `src/pages/` only lay it out. |
| Products | **All 7 already have pages** at `/products/<slug>`, from one template (`src/pages/Product.jsx`) and one shared file (`src/data/products.js`). Each page already has SoftwareApplication JSON-LD, but only after JavaScript runs. |
| 3D map | Plain WebGL2 (`src/components/valley/gl.js`, `ValleyStage.jsx`), with open data stored in the repo. It starts as soon as the page mounts. It already falls back to a flat satellite picture when WebGL fails, and steps without animating under reduced motion. |
| SEO | `seo.js` holds titles and descriptions per route. `scripts/prerender-meta.mjs` writes `dist/<route>/index.html` with title, description, canonical and OG tags. The sitemap is hand-written (`public/sitemap.xml`). Organization JSON-LD is hand-written in `index.html`. |
| Contact | Email and phone are single values in `src/data/company.js`, but the email is also typed by hand in `index.html` (JSON-LD and noscript text). WhatsApp links are built from `company.phoneE164`. |
| Build and deploy | Dockerfile (Node build, then nginx). `nginx.conf` holds the SPA fallback and 301s. Container `kvi-website` sits behind the kvi-proxy Caddy. Tests: `tests/e2e/site.mjs` (Playwright, 21 routes, forbidden wording, overflow at 7 widths). |
| Fonts | Inter and Archivo, self-hosted through @fontsource. They already use `font-display: swap`, but nothing is preloaded. |

### Baseline Lighthouse, mobile, home page

Local build of `main`, Lighthouse 12 with default mobile throttling, 3 runs:

| Run | Performance | Accessibility | Best Practices | SEO | LCP | TBT |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 47 | 100 | 100 | 100 | 5.4 s | 2,260 ms |
| 2 | 50 | 100 | 96 | 100 | 5.0 s | 2,110 ms |
| 3 | 45 | 100 | 100 | 100 | 5.2 s | 4,570 ms |

What makes it slow:
- **One 149 KB JavaScript bundle** holds every page and all the data. 41% of it is unused on the home page, and it takes about 2.5 s to run on a throttled phone.
- **The 3D map** is built straight away: elevation mesh, textures and shaders, about 2 s of unattributed work.
- **The largest paint is the header wordmark image**, and the browser can't find it until the JavaScript runs.
- The Dhangarha film poster is 215 KB and loads even though the film itself waits for a click.

Accessibility is already 100. On the home page, no image is missing alt text. The 9 with `alt=""` are the logo images and the 4 product-card screenshots, and each sits inside a link that already carries the name. Headings run h1, h2, h3 with no gaps.

## Things to settle before or while I build

These are cases where the brief and what the site has, or may claim, pull in different directions. Each has a proposed default; I'll go with it unless you say otherwise.

1. **Product status labels.** The brief has Live / Beta / Coming soon. All 7 public sites respond, so all 7 would show **Live**. The site never calls anything Beta, and DineGrid's existing "new and still being completed" note stays. *Default: Live for all 7, plus each product's existing scope note.*
2. **"Pre-order" for the rice.** The site says "Pre-launch, not yet on sale". A WhatsApp pre-order button asks people to commit before there is a price or date. *Default: the button says "Pre-order on WhatsApp" and the line under it says "No payment now. We'll message you when the first harvest is packed." JSON-LD uses PreOrder with no price.* Change the wording if that's not how you'll handle orders.
3. **Location.** The brief says to show "Kaimur, India". The site already shows "Bhabua, Kaimur, Bihar" on About, as the Udyam registration address. *Default: visible text elsewhere stays "Kaimur, India", About keeps the registered address, and JSON-LD carries Bhabua, Kaimur, Bihar.*
4. **Instagram and YouTube.** I can't check that instagram.com/kvinnovations and youtube.com/@kvinnovations are yours. *Default: use them as you gave them, in JSON-LD `sameAs` and as footer links.*
5. **Numbers strip.** "4 farms" is already true and stated on the site. Everything else (acres, businesses using KVI software, structures) needs you. *Default: ship the strip empty and hidden. Fill in farms = 4 only if you say so.*
6. **Hindi font.** Inter and Archivo have no Devanagari letters. *Default: self-host Noto Sans Devanagari (via @fontsource, OFL licence) and load it only on `/hi/` pages. No third-party requests.*
7. **Performance target.** 85 on a simulated low-end phone, with a live 3D map in the hero, is a stretch. My plan is to start the map only after the page has loaded and gone idle, and only on capable devices. If that still falls short, I'll report the real number rather than remove the map. *Your call if it falls short: accept the score, or show the still picture to every phone and the 3D map only on desktop.*

## Items

### 1. Audience router ("What brings you here?")
Four links in one row at the bottom of the hero, above the Kaimur clock line, so the 3D scroll sequence is untouched. On phones they become a 2 × 2 grid, which avoids hidden horizontal scrolling.
- I run a farm → `/products/farmgrid`, with a short second link to KVI Greens partnership (`/contact?enquiry=agri-partnership`)
- I run a business → `/products`
- I want to buy produce → `/greens/mokari-gobindbhog-rice`
- I want to work with KVI → `/contact?enquiry=general`

Files: `src/data/content.js` (`home.audience`), `src/pages/Home.jsx`, `src/index.css`, `tests/e2e/site.mjs`.

### 2. Product content files and landing template
- Split `src/data/products.js` into **`src/data/products/<id>.js`**, one per product, with an index that keeps today's order and exports.
- New fields, filled only from copy already on the site or the product's own README:
  - `promise`: one line, taken from the existing summary
  - `audience`
  - `features`: 4 to 6 items, from today's `modules`
  - `screens`
  - `pricingNote` (optional)
  - `url`
  - `faq` (optional)
  - `status`: `live`, `beta` or `soon`

  A `// TODO(content)` comment marks anything unknown.
- **Template** (`src/pages/Product.jsx`):
  - The primary button becomes "Book a demo on WhatsApp", with a message written for each product, e.g. "Hi KVI, I'd like a demo of DineGrid for my restaurant." The secondary is "Open DineGrid".
  - With no screens, the page shows a placeholder band with the product name and "Screens coming soon", never an empty gallery. Today CampusGrid and ContractorOS fall back to an illustrative photo.
  - FAQ and pricing appear only when they are set.
  - SoftwareApplication JSON-LD gets `offers` only when a price is set. It is also written into the static HTML at build time.
- URLs stay `/products/<slug>`, so no redirects are needed.
- Home: the product cards and list show each `promise` and link to its page.

Files: `src/data/products.js` → `src/data/products/{index,farmgrid,dinegrid,billgrid,campusgrid,bhattagrid,contractoros,buildgrid,athletixgrid}.js`, `src/pages/Product.jsx`, `src/components/ProductScreens.jsx`, new `src/components/WhatsAppButton.jsx`, `src/lib/whatsapp.js`, `src/data/content.js`, `src/pages/Home.jsx`, `scripts/prerender-meta.mjs`, tests.

### 3. Mokari rice: WhatsApp pre-order
- A 500 g / 1 kg choice (radio buttons, keyboard-operable) on the rice page and on the home rice card.
- "Pre-order on WhatsApp" opens wa.me with a message that includes the chosen pack. "Register interest" moves to a secondary link to the contact form.
- `price` in config (empty) for each pack. Product JSON-LD with `offers.availability: PreOrder` and no price unless one is set.

Files: `src/data/content.js` (`ricePage`, `home.rice`), new `src/data/rice.js` (packs and prices), `src/pages/Rice.jsx`, `src/pages/Home.jsx`, new `src/components/PackChoice.jsx`, `scripts/prerender-meta.mjs`, tests.

### 4. Hindi at `/hi/`
- **Approach:** no i18n library. Pages read their text through a small `useT()` hook. English stays where it is in `src/data/`, and Hindi goes in `src/i18n/hi/*.js` with the same shape, so a missing Hindi string falls back to English and shows up in a dev-only console warning.
- **Routes:** `/hi`, `/hi/products`, `/hi/products/<slug>`, `/hi/greens/mokari-gobindbhog-rice`, `/hi/contact`. The nav and footer are translated too, since every Hindi page shows them.
- **Language switch** in the header and mobile menu. It goes to the same page in the other language, or to `/hi` when a page has no Hindi version.
- **Metadata:** `hreflang` (en-IN, hi-IN, x-default) on every translated pair, `<html lang>` set to `hi` on `/hi/` pages, prerendered Hindi meta, and sitemap entries with `xhtml:link` alternates.
- **Style:** plain everyday Hindi with product names in English. **`HINDI_REVIEW.md`** lists every string as English and Hindi side by side, for a native speaker to check.

Files: `src/App.jsx`, new `src/lib/locale.js`, new `src/i18n/hi/{ui,home,products,rice,contact}.js`, `src/components/{Nav,Footer}.jsx`, `src/pages/{Home,Product,Products,Rice,Contact}.jsx`, `src/components/ContactForm.jsx`, `src/lib/useDocumentMeta.js`, `scripts/prerender-meta.mjs`, `public/sitemap.xml` (generated from now on, see item 8), `src/main.jsx` (Devanagari font loaded only on Hindi pages), `HINDI_REVIEW.md`, tests.

### 5. Proof sections, hidden until real
Each section renders only when it has entries. Entries marked `draft: true` never render in a production build, and their routes return the not-found page.
- **Case studies** at `/work/<slug>`: `src/data/work/` with one file per study and an `_example.js` marked `draft: true`. They show on `/work` and on Projects only when one is published. The route is new, so nothing needs a redirect.
- **Numbers strip:** `src/data/numbers.js` (empty array). It renders on the home page between the farms and the rice only when filled, and each number must carry a `source` note.
- **KVI Infra projects:** `src/data/infraProjects.js` (empty). A section on `/infra` shows only when filled. Nothing about water-resources contract work appears until you supply the real entries.
- **Farm diary** at `/farms/<farm>/diary`: `src/data/diary/<farm>.js`, newest entry first. Each farm card links to its diary only when the diary has entries. nginx only redirects `/farms` itself, so `/farms/...` is free.

Files: new `src/data/{numbers,infraProjects}.js`, `src/data/work/`, `src/data/diary/`, new `src/pages/{Work,WorkItem,FarmDiary}.jsx`, `src/App.jsx`, `src/pages/{Home,Infra,Greens,Projects}.jsx`, `scripts/prerender-meta.mjs` (only routes that exist), tests.

### 6. Accessibility
- Keep the 9 empty alts and **check** that each link around them has an accessible name. Audit every page, not only the home page, for missing alt text.
- Measure grey captions on the dark background (`text-muted`, `text-ink-soft`, `/75` bone) against WCAG AA, and raise any token that falls short.
- Check focus rings on the new buttons, radio buttons and language switch, that the skip link goes to `#main`, and the heading order on every new page.
- Reduced motion: the map already avoids motion. I'll also make sure the new router and pack choice add no motion, and that the reduced-motion path never starts the idle animation.

Files: `src/index.css` (tokens if needed), the touched components, tests (contrast and alt checks over all routes, including `/hi/`).

### 7. Performance on low-end Android
- **Start the map later:** initialise WebGL only after the page has loaded, when the browser is idle and the map is on screen.
- **Still picture instead of 3D:** use the existing flat satellite picture of the same view when any of these is true:
  - `deviceMemory` is 2 GB or less
  - `hardwareConcurrency` is 4 or fewer
  - Save-Data is on
  - WebGL fails

  Today's live slowdown fallback stays.
- **Split the code by route** with `React.lazy`, so the home page doesn't ship the other pages' code and data.
- **Header logo:** inline it as SVG, or preload it with `fetchpriority=high`, so the largest paint no longer waits for JavaScript.
- **Fonts:** preload the two fonts used above the fold.
- **Images:** add AVIF next to WebP for photos and screens through `<picture>`, compress the 215 KB film poster, and give the logo images proper sizes.
- **Target:** home page Performance ≥ 85 and Accessibility ≥ 95, measured the same way as the baseline.

Files: `src/components/valley/ValleyStage.jsx`, new `src/lib/deviceTier.js`, `src/App.jsx`, `src/components/{Logo,Photo,PhotoSlot,ProductScreens}.jsx`, `index.html`, `vite.config.js`, image build script `scripts/images.mjs` (AVIF made at build in Docker), `src/assets/video/*-poster.webp`.

### 8. SEO basics
- **One** JSON-LD node typed `["Organization", "LocalBusiness"]`, which avoids a duplicate Organization entry. Address Bhabua, Kaimur, Bihar, IN; phone; email; `sameAs` for Instagram and YouTube. It is generated from `company.js` at build time, so `index.html` no longer holds a hand-typed email. Changing the email is then one edit, in `company.js`.
- Unique titles and descriptions are checked by a test over every route. Each product gets its own **OG image** (1200 × 630, made from its first screen, or a branded card when it has none) via a build script.
- The **sitemap is generated** at build from routes, products, published work, diaries and Hindi pairs. The hand-written file is removed.
- **Insights:**
  - Articles get `tags` (Farming, Software, Infra) and `lang` (`en` or `hi`).
  - New article route `/insights/<slug>` with Article JSON-LD.
  - The listing filters by tag and stays `noindex` until the first article exists.
  - **`INSIGHTS_IDEAS.md`** has 10 suggested titles, to be written from real KVI work only.

Files: `src/data/company.js` (`social`), `index.html`, `scripts/prerender-meta.mjs` (JSON-LD and sitemap), new `scripts/og-images.mjs`, `src/data/insights.js`, `src/pages/{Insights,Article}.jsx`, `src/App.jsx`, `INSIGHTS_IDEAS.md`, tests.

## Finish
- Lint, build, full acceptance suite (extended for new routes, `/hi/`, WhatsApp URLs and hidden sections), then Lighthouse again with before/after numbers.
- Check every page at 360, 768 and 1440 px. For each WhatsApp link, decode the message and confirm it goes to 918755948184. Opening WhatsApp itself can't be tested here.
- `CONTENT_TODO.md` lists what you need to supply, and the file and field it goes in.
- A summary per item, including anything skipped and why.

## Order of commits
7 (performance) first, so later items are measured against a fast base. Then 8, 2, 3, 1, 5, 6, 4. Hindi comes last, so it translates the final English copy.
