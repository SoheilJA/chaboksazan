/**
 * Layout — composes the full HTML document for every generated page.
 * Used by scripts/build-pages.mjs (Node). No browser APIs here.
 */
import { renderHeader } from './header.js'
import { renderPreFooter, renderFooter } from './footer.js'
import { urlFor, altUrl, siteOrigin } from '../data/routes.js'
import { company } from '../data/company.js'

function curtainMarkup() {
  const strips = ['bg-navy', 'bg-midnight', 'bg-graphite', 'bg-midnight', 'bg-navy']
  return `<div id="transition-curtain" aria-hidden="true">
    ${strips.map((s) => `<div class="tc-strip ${s}"></div>`).join('')}
    <span class="tc-label" aria-hidden="true"></span>
  </div>`
}

function preloaderMarkup(T, lang) {
  const wordmark = T.brand.name
  const origin = lang === 'fa' ? 'right' : 'left'
  return `<div id="preloader" class="preloader fixed inset-0 z-[100] grid place-items-center bg-ivory" role="status" aria-label="${T.brand.name}">
    <div class="absolute inset-0 bg-noise"></div>
    <div class="relative flex flex-col items-center gap-5 px-6">
      <svg width="86" height="86" viewBox="0 0 48 48" fill="none" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
        <path data-preload-line d="M12 42V23a12 12 0 0 1 24 0v19" stroke="#1E07A6"/>
        <path data-preload-line d="M19 42V24a5 5 0 0 1 10 0v18" stroke="#1E07A6" opacity="0.45"/>
        <path data-preload-line d="M6 42h36" stroke="#060B41"/>
        <path data-preload-line d="M24 8v-1" stroke="#1E07A6"/>
      </svg>
      <div data-preload-word class="text-[1.35rem] font-extrabold text-midnight">${wordmark}</div>
      <div data-preload-bar class="h-[3px] w-44 overflow-hidden rounded-full bg-ink/10" style="direction:ltr">
        <span class="block h-full w-full rounded-full bg-brand" style="transform:scaleX(0);transform-origin:${origin} center"></span>
      </div>
      <span data-preload-tag class="text-xs font-semibold text-inkfaint">${T.brand.tagline}</span>
    </div>
  </div>`
}

function organizationJsonLd(lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: company.name,
    alternateName: 'چابک‌سازان آرکا',
    url: `${siteOrigin}/${lang}/`,
    logo: `${siteOrigin}/logos/arka-logo.png`,
    email: company.contact.email,
    telephone: company.contact.phoneRaw,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Mashhad',
      addressRegion: 'Razavi Khorasan',
      addressCountry: 'IR',
    },
    sameAs: company.socials.filter((s) => s.verified && s.id !== 'email').map((s) => s.href),
  }
}

/**
 * @param {object} opts
 * @param {string} opts.lang 'fa' | 'en'
 * @param {object} opts.T    translations for lang
 * @param {string} opts.page page id (matches src/js/pages/<page>.js)
 * @param {string|null} opts.slug
 * @param {string} opts.body pre-rendered main content (with <main>)
 * @param {{title:string,desc:string}} opts.meta
 * @param {Array<object>} opts.jsonld extra structured data
 * @param {'site'|'app'} opts.chrome marketing chrome or bare app shell
 * @param {string} opts.path public URL path (e.g. /fa/consulting)
 */
export function renderLayout({ lang, T, page, slug, body, meta, jsonld = [], chrome = 'site', path }) {
  const dir = lang === 'fa' ? 'rtl' : 'ltr'
  const faUrl = page === 'home' ? '/fa/' : urlFor(page, 'fa', slug)
  const canonical = `${siteOrigin}${path || faUrl}`
  const allJsonLd = [organizationJsonLd(lang), ...jsonld]
  const isSite = chrome === 'site'

  return `<!DOCTYPE html>
<html lang="${lang}" dir="${dir}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${meta.title}</title>
<meta name="description" content="${meta.desc}">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="fa" href="${siteOrigin}${faUrl}">
<link rel="alternate" hreflang="x-default" href="${siteOrigin}${faUrl}">
<meta name="theme-color" content="#152A40">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${T.brand.name}">
<meta property="og:title" content="${meta.title}">
<meta property="og:description" content="${meta.desc}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${siteOrigin}/images/og-default.jpg">
<meta property="og:locale" content="fa_IR">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" sizes="96x96" href="/icons/icon-96.png">
<link rel="icon" type="image/png" sizes="48x48" href="/icons/icon-48.png">
<link rel="apple-touch-icon" href="/icons/icon-180.png">
<style>
#transition-curtain{position:fixed;inset:0;z-index:90;display:flex;pointer-events:none;opacity:0}
#transition-curtain .tc-strip{flex:1 1 20%;height:100%;transform:scaleY(0)}
html.csa-cover #transition-curtain{opacity:1}
html.csa-cover #transition-curtain .tc-strip{transform:scaleY(1)}
#transition-curtain .tc-label{position:absolute;inset:0;display:grid;place-items:center;opacity:0;font:800 clamp(1.2rem,3.5vw,2rem)/1 var(--font-ui,'sans-serif');color:#FAF9F6;pointer-events:none}
#site-header{z-index:60}
.scroll-locked{overflow:clip}
.mega-open .mega-panel-card{opacity:1}
</style>
<script>try{if(sessionStorage.getItem('csa-nav')){document.documentElement.classList.add('csa-cover')}}catch(e){}</script>
</head>
<body data-lang="${lang}" data-page="${page}"${slug ? ` data-slug="${slug}"` : ''} class="${isSite ? 'has-header' : ''}">
<a href="#page-main" class="sr-only focus:not-sr-only focus:fixed focus:z-[130] focus:top-3 focus:start-3 focus:rounded-full focus:bg-navy focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-warmwhite">پرش به محتوای اصلی</a>
${curtainMarkup()}
${isSite ? preloaderMarkup(T, lang) : ''}
${isSite ? renderHeader({ T, lang, page, slug }) : ''}
${body}
${isSite ? renderPreFooter({ T, lang, page, slug }) : ''}
${isSite ? renderFooter({ T, lang, page, slug }) : ''}
<script type="application/ld+json">${JSON.stringify(allJsonLd).replace(/</g, '\\u003c')}</script>
<script type="module" src="/src/js/main.js"></script>
</body>
</html>`
}
