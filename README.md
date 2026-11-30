# Chabok Sazan Arka — چابک‌سازان آرکا

Premium corporate digital experience: **consulting × academy × coworking** — a complete multi-page, bilingual (fa/en) frontend built with Vite, Tailwind CSS, GSAP, Lenis and Anime.js.

## Quick start

```bash
npm install
npm run dev       # generates pages + starts dev server (clean URLs)
npm run build     # generates pages + production build → dist/
npm run preview   # serve the production build locally
```

## Architecture

```
├── index.html / 404.html        # generated (root redirect + 404)
├── fa/ · en/                    # 58 generated pages (SSG-baked HTML)
├── public/
│   ├── images/                  # optimized WebP photos + real video thumbs
│   ├── logos/                   # real brand logo + 12 partner logos
│   ├── icons/                   # favicon set
│   ├── sitemap.xml · robots.txt # generated
├── scripts/build-pages.mjs      # static site generator (route manifest → HTML)
├── src/
│   ├── styles/                  # tokens / typography / animations / main (Tailwind)
│   └── js/
│       ├── main.js              # single entry: fonts, motion, transitions, dispatch
│       ├── core/                # utils, motion (GSAP+ScrollTrigger), scroll (Lenis),
│       │                        # preloader (anime.js), transitions (curtain)
│       ├── components/          # layout, header+megamenu, footer, ui (icons),
│       │                        # forms, accordion, process stepper, interactions
│       ├── pages/               # 16 page modules (render() for SSG + init() for browser)
│       └── data/                # company, routes, consulting, academy, coworking,
│                                # insights, faqs, dashboardData, translations/{fa,en}
└── vite.config.js               # MPA inputs + clean-URL middleware (dev & preview)
```

**How it works:** `scripts/build-pages.mjs` imports the route manifest + page modules and writes fully-rendered HTML (SEO meta, hreflang, JSON-LD baked in). In the browser, `main.js` adds the experience layer: preloader (first visit only), smooth scroll, scroll reveals, the five-strip page-transition curtain, mega menu, and each page's interactive systems. Content is visible without JS — animations are additive.

## Routes (both languages)

`/fa/` · `/fa/about` · `/fa/consulting` (+`/organizational-development`, `/business-management`, `/marketing-sales`) · `/fa/academy` · `/fa/academy/courses` (+ 4 course pages) · `/fa/academy/videos` (+ 5 video pages) · `/fa/academy/bootcamps` · `/fa/coworking` · `/fa/insights` (+ 3 article pages) · `/fa/dashboard` · `/fa/contact` · `/fa/faq` · `/fa/404` — mirrored under `/en/`. Persian is default (`/` redirects to `/fa/`).

## Content management

All content lives in `src/js/data/` (bilingual `{ fa: …, en: … }` objects), separate from rendering logic. Edit data → `npm run pages` (or just `npm run dev/build`) regenerates every page. **Verified facts** (company bio, services, the four courses, consulting FAQ, the three articles, five real videos with MP4 streams, 12 partner logos, contact info) come from dorhi.ir and public sources — see `research notes` summary in the delivery. **Unverified items** (coworking facilities, prices, schedules, portraits, YouTube/Aparat handles) render with the «در انتظار تأیید» pending chip instead of fabricated content.

## Localization

`src/js/data/translations/{fa,en}.js` hold all UI strings. Switching language keeps you on the equivalent page (slug-aware alternates, also emitted as hreflang). Persian pages are `dir="rtl"`, English `dir="ltr"`; layouts use logical properties throughout.

## Dashboard & mock data

`/fa/dashboard` is a separate app-style experience (own topbar, no marketing chrome). Demo sign-in enters an in-memory session — no fake authentication, no fake delivery. All modules (overview / academy / consulting / coworking / profile) render from `dashboardData.js` with a visible «حالت نمایشی» badge.

## Backend integration points (documented for the next phase)

| Concern | Replace with |
| --- | --- |
| Auth | `pages/dashboard.js` — swap demo login for token flow; keep module renderers |
| Contact / consultation / reservation / enrollment forms | `components/forms.js` — replace demo notice with `fetch()` to an API; validation is ready |
| Course/video access | `data/academy.js` — add access flags; video player already streams real MP4s |
| Bookings | `data/dashboardData.js` → API responses |
| Newsletter | `components/footer.js` |
| Map embeds | styled placeholders on `coworking`/`contact` pages |
| Analytics | `main.js` exposes `window.arka` hook |

## Design system

- **Surfaces:** warm ivory `#F3F1EC` / warm white / stone; deep navy `#152A40`, midnight `#101D2A`, abyss `#0A1420` for contrast sections; brand indigo `#1E07A6` **extracted from the actual logo** (+ midnight `#060B41`).
- **Signature elements:** arch motif (from "Arka"), arch-masked imagery, architectural hairline grids, EN micro-label kickers, outlined index numerals, grain texture.
- **Motion:** GSAP + ScrollTrigger (line-mask typography, clip reveals, parallax, counters), Lenis smooth scroll (desktop), Anime.js stroke-drawing in the preloader, five-strip curtain page transitions, magnetic buttons, labeled media cursor. All disabled for `prefers-reduced-motion`.

## Deployment notes

The site deploys to Cloudflare Workers using Static Assets. `wrangler.jsonc` serves the production output in `dist/`, resolves clean URLs such as `/consulting`, removes trailing slashes, and serves the custom `404.html` with a 404 status for unknown paths.

After pushing to GitHub, create a Worker in Cloudflare and connect this repository with these build settings:

| Setting | Value |
| --- | --- |
| Worker name | `chabok-sazan-arka` (must match `wrangler.jsonc`) |
| Production branch | `main` |
| Root directory | Repository root (`.`) |
| Build command | `npm run build` |
| Deploy command | `npm run deploy` |

Cloudflare installs the dependencies automatically. `.node-version` selects Node.js 24.22.0, `packageManager` in `package.json` selects npm 11.19.1, and `package-lock.json` locks the dependencies, including Wrangler. The assets directory is defined in `wrangler.jsonc`; no separate output-directory setting is needed.

To validate the build and deployment configuration locally without publishing:

```bash
npm ci
npm run build
npm run deploy -- --dry-run
```

To check the site locally with the Workers runtime after building:

```bash
npx wrangler dev --local
```

Update `siteOrigin` in `src/js/data/routes.js` if the final public domain differs from the configured domain; it controls canonical URLs, the sitemap, and robots.txt. Connect a custom domain through the Worker's domain settings when ready.
