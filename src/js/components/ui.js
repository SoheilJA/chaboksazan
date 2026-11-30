/**
 * Shared UI markup — icons, brand marks, kickers, buttons, cards, crumbs.
 * All functions are pure string builders, usable from Node (SSG) & browser.
 */
import { company } from '../data/company.js'
import { urlFor } from '../data/routes.js'

/* ------------------------------------------------------------------ *
 * Icons — 24×24 stroke set (1.7 stroke, round caps)
 * ------------------------------------------------------------------ */
const PATHS = {
  arrow: '<path d="M4 12h16m0 0-6-6m6 6-6 6"/>',
  arrowUp: '<path d="M12 20V4m0 0-6 6m6-6 6 6"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  chevronLeft: '<path d="m15 18-6-6 6-6"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  play: '<path d="M8 5.5v13l11-6.5-11-6.5Z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  calendar: '<rect x="4" y="5.5" width="16" height="15" rx="2.5"/><path d="M8 3.5v4M16 3.5v4M4 10.5h16"/>',
  users: '<circle cx="9" cy="9" r="3.2"/><path d="M3.5 19c.6-3 2.8-4.6 5.5-4.6s4.9 1.6 5.5 4.6"/><path d="M16 6.2a3.2 3.2 0 0 1 0 5.6M17.5 14.6c2 .5 3.4 1.9 4 4.4"/>',
  user: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-3.4 3.4-5.2 7-5.2s6.2 1.8 7 5.2"/>',
  doc: '<path d="M7 3.5h7l4 4V20.5H7z"/><path d="M14 3.5V8h4M10 12.5h5M10 16h5"/>',
  chart: '<path d="M4 4v16h16"/><path d="M8 16v-4m4 4V9m4 7v-6"/>',
  target: '<circle cx="11" cy="11" r="7.5"/><circle cx="11" cy="11" r="3"/><path d="m18.5 18.5-2.9-2.9"/>',
  layers: '<path d="m12 3.5 8.5 4.7L12 12.9 3.5 8.2z"/><path d="m4 12.5 8 4.5 8-4.5M4 16.5l8 4.5 8-4.5"/>',
  structure: '<rect x="3.5" y="14.5" width="7" height="6" rx="1"/><rect x="13.5" y="14.5" width="7" height="6" rx="1"/><rect x="8.5" y="3.5" width="7" height="6" rx="1"/><path d="M12 9.5v2.5m0 0H7m5 0h5"/>',
  management: '<path d="M12 3.5v5m0 0-4 2M12 8.5l4 2"/><circle cx="12" cy="3.5" r="1.2"/><circle cx="6.5" cy="13" r="1.2"/><circle cx="17.5" cy="13" r="1.2"/><path d="M6.5 14.2v2.6h11v-2.6M12 10.7v6.1"/>',
  growth: '<path d="M3.5 17.5 9 12l3.5 3.5 8-8"/><path d="M15 7.5h5.5V13"/>',
  wifi: '<path d="M2.5 9a14 14 0 0 1 19 0M5.8 12.4a9 9 0 0 1 12.4 0M9 15.7a4.4 4.4 0 0 1 6 0"/><circle cx="12" cy="19" r="1.1" fill="currentColor" stroke="none"/>',
  print: '<path d="M7 8V3.5h10V8M7 17.5H4.5v-7h15v7H17"/><rect x="7" y="14.5" width="10" height="6" rx="1"/>',
  coffee: '<path d="M4.5 8h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z"/><path d="M16.5 9.5H19a2.5 2.5 0 0 1 0 5h-2.5M4.5 21.5h12"/>',
  meeting: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 17v3m-4 0h8M8 10.5h.01M12 10.5h.01M16 10.5h.01"/>',
  lockers: '<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M12 3.5v17M8.5 9h1m4 0h1"/>',
  clean: '<path d="m12 3.5 2.3 4.7 5.2.7-3.8 3.6.9 5.1L12 15.1l-4.6 2.5.9-5.1L4.5 8.9l5.2-.7z"/>',
  event: '<rect x="4" y="5.5" width="16" height="15" rx="2.5"/><path d="M8 3.5v4M16 3.5v4M4 10.5h16m-8 4.5h.01M8 15h.01M16 15h.01"/>',
  support: '<path d="M4.5 13a7.5 7.5 0 0 1 15 0"/><rect x="3" y="12.5" width="4" height="6.5" rx="1.8"/><rect x="17" y="12.5" width="4" height="6.5" rx="1.8"/><path d="M19 19a3.5 3.5 0 0 1-3.5 2.5H13"/>',
  display: '<rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M9 20.5h6M12 16.5v4"/>',
  whiteboard: '<rect x="3.5" y="4.5" width="17" height="11" rx="2"/><path d="M7 9.5h6M7 12h3.5M6 20.5 9.5 15.5M18 20.5 14.5 15.5"/>',
  projector: '<rect x="3" y="6" width="18" height="9" rx="2"/><path d="M12 15v3m-3.5 3h7M7.5 10.5h.01M10.5 10.5h4.5"/>',
  scanner: '<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8m8 0h2.5A1.5 1.5 0 0 1 20 5.5V8m0 8v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16m4-4h8v4H8z"/>',
  phone: '<path d="M7 3.5h3l1.5 4.5-2 1.5a11 11 0 0 0 5 5l1.5-2 4.5 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 5 5.7 2 2 0 0 1 7 3.5Z"/>',
  power: '<path d="M12 3.5V11m-5.5-5a7.5 7.5 0 1 0 11 0"/>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4.5 7.5 7.5 5.8 7.5-5.8"/>',
  instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.8"/><circle cx="16.8" cy="7.2" r="1" fill="currentColor" stroke="none"/>',
  youtube: '<path d="M3.5 8.2A2.7 2.7 0 0 1 6.2 5.5h11.6a2.7 2.7 0 0 1 2.7 2.7v7.6a2.7 2.7 0 0 1-2.7 2.7H6.2a2.7 2.7 0 0 1-2.7-2.7z"/><path d="m10.5 9.5 5 2.5-5 2.5z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/>',
  home: '<path d="m4 11 8-7 8 7v8.5a1.5 1.5 0 0 1-1.5 1.5H14v-6h-4v6H5.5A1.5 1.5 0 0 1 4 19.5z"/>',
  external: '<path d="M14 4.5h5.5V10M19.5 4.5 11 13M19 13.5v5a1.5 1.5 0 0 1-1.5 1.5h-12A1.5 1.5 0 0 1 4 18.5v-12A1.5 1.5 0 0 1 5.5 5H10"/>',
  download: '<path d="M12 4v11m0 0 4-4m-4 4-4-4M4.5 19.5h15"/>',
  quote: '<path d="M9.5 8.5c-2.5 0-4 1.8-4 4.2 0 1.8 1.2 3 2.8 3 1.4 0 2.4-1 2.4-2.3 0-1.3-.9-2.2-2.1-2.2-.3 0-.6 0-.8.1.3-1.1 1.2-1.9 2.4-2.1zM19 8.5c-2.5 0-4 1.8-4 4.2 0 1.8 1.2 3 2.8 3 1.4 0 2.4-1 2.4-2.3 0-1.3-.9-2.2-2.1-2.2-.3 0-.6 0-.8.1.3-1.1 1.2-1.9 2.4-2.1z" fill="currentColor" stroke="none"/>',
  spark: '<path d="M12 3.5 13.8 9l5.7 1.8-5.7 1.8L12 18.5l-1.8-5.9L4.5 10.8 10.2 9z"/>',
  mapPin: '<path d="M12 21.5s7-6.2 7-11.5a7 7 0 1 0-14 0c0 5.3 7 11.5 7 11.5Z"/><circle cx="12" cy="10" r="2.6"/>',
  filter: '<path d="M4 6.5h16M7 12h10m-7 5.5h4"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  logout: '<path d="M14.5 8V5.5a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 5.5v13A1.5 1.5 0 0 0 6 20h7a1.5 1.5 0 0 0 1.5-1.5V16M9.5 12h11m0 0-3.5-3.5m3.5 3.5L17 15.5"/>',
  bell: '<path d="M6 9.5a6 6 0 0 1 12 0c0 5 2 6.5 2 6.5H4s2-1.5 2-6.5"/><path d="M10 19.5a2.2 2.2 0 0 0 4 0"/>',
  bookmark: '<path d="M7 3.5h10a1 1 0 0 1 1 1V21l-6-4-6 4V4.5a1 1 0 0 1 1-1Z"/>',
  award: '<circle cx="12" cy="9" r="5.5"/><path d="m8.5 13.5-1.5 7 5-2.8 5 2.8-1.5-7M10 9l1.5 1.5L14.5 7"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="2.5"/><path d="m16 10.5 5-2.8v8.6l-5-2.8"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
}

export function icon(name, { size = 18, cls = '', flip = false, stroke = 1.7 } = {}) {
  const d = PATHS[name] || PATHS.spark
  const klass = flip ? `icon-rtl-flip ${cls}` : cls
  return `<svg class="ui-icon ${klass}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
}

/* ------------------------------------------------------------------ *
 * Brand marks
 * ------------------------------------------------------------------ */

/** The Arka arch mark — rebuilt as a clean geometric SVG from the logo. */
export function archMark({ size = 34, cls = '', stroke = 2.4 } = {}) {
  return `<svg class="arch-mark ${cls}" width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" stroke="currentColor" aria-hidden="true">
  <path d="M12 42V23a12 12 0 0 1 24 0v19" stroke-width="${stroke}" stroke-linecap="round"/>
  <path d="M19 42V24a5 5 0 0 1 10 0v18" stroke-width="${stroke * 0.72}" stroke-linecap="round" opacity=".55"/>
  <path d="M6 42h36" stroke-width="${stroke}" stroke-linecap="round"/>
  <circle cx="24" cy="5.6" r="2.4" fill="currentColor" stroke="none"/>
</svg>`
}

/** Full logo lockup: Persian wordmark only. */
export function logoLockup({ lang, size = 36, dark = false } = {}) {
  const name = company.name
  return `<span class="logo-lockup inline-flex items-center gap-2.5 ${dark ? 'text-warmwhite' : 'text-ink'}">
    <span class="text-brand">${archMark({ size })}</span>
    <span class="flex flex-col leading-none">
      <span class="text-[1.02rem] font-extrabold tracking-tight">${name}</span>
    </span>
  </span>`
}

/* ------------------------------------------------------------------ *
 * Editorial section header (the signature pattern)
 * ------------------------------------------------------------------ */
export function sectionHead({ kicker, index, title, lead, dark = false, cls = '' }) {
  return `<header class="section-head max-w-3xl ${dark ? 'on-dark' : ''} ${cls}">
    <div class="kicker-row mb-5" data-reveal="up">
      <span class="kicker-rule"></span>
      <span class="text-[0.78rem] font-bold">${kicker}</span>
    </div>
    ${title ? `<h2 class="statement text-display-lg ${dark ? 'text-warmwhite' : 'text-ink'}" data-reveal-lines>${title}</h2>` : ''}
    ${lead ? `<p class="lead-text mt-5">${lead}</p>` : ''}
  </header>`
}

/** Button builder. */
export function btn({ text, href, variant = 'primary', size = '', icon: ic = 'arrow', onclick = '', cls = '', attrs = '' }) {
  const sizeCls = size === 'lg' ? 'btn-lg' : size === 'sm' ? 'btn-sm' : ''
  const arrow = ic ? `<span class="btn-arrow">${icon(ic, { size: 15, flip: true })}</span>` : ''
  if (href) {
    return `<a href="${href}" class="btn-${variant} ${sizeCls} ${cls}" ${attrs}>
      <span>${text}</span>${arrow}
    </a>`
  }
  return `<button type="button" class="btn-${variant} ${sizeCls} ${cls}" ${onclick ? `onclick="${onclick}"` : ''} ${attrs}>
    <span>${text}</span>${arrow}
  </button>`
}

/** Pending-verification marker. */
export function tbd(text) {
  return `<span class="tbd-chip">${text}</span>`
}

/** Breadcrumbs with BreadcrumbList semantics. */
export function breadcrumbs(items, { dark = false } = {}) {
  return `<nav class="breadcrumbs py-5 text-[0.78rem] ${dark ? 'text-warmwhite/55' : 'text-inkmute'}" aria-label="مسیر صفحه">
    <ol class="flex flex-wrap items-center gap-2">
      ${items.map((it, i) => {
        const last = i === items.length - 1
        return `<li class="flex items-center gap-2">
          ${it.href && !last ? `<a href="${it.href}" class="transition-colors hover:text-brand">${it.label}</a>` : `<span class="${last ? (dark ? 'text-warmwhite' : 'text-ink') : ''} font-semibold">${it.label}</span>`}
          ${!last ? `<span class="opacity-40">${icon('chevronLeft', { size: 12, flip: false })}</span>` : ''}
        </li>`
      }).join('')}
    </ol>
  </nav>`
}

/** Language-neutral page hero shell shared by inner pages. */
export function pageHero({ kicker, title, lead, crumbs, image, imageAlt, ctas, dark = false, badge }) {
  const isDark = dark
  return `<section class="page-hero relative overflow-hidden ${isDark ? 'bg-midnight text-warmwhite on-dark' : 'bg-ivory text-ink'}">
    <div class="absolute inset-0 ${isDark ? 'bg-grid-dark' : 'bg-grid'} opacity-70"></div>
    ${isDark ? '<div class="absolute inset-0 bg-noise"></div>' : ''}
    <div class="shell relative pt-4 pb-16 md:pt-6 md:pb-24">
      ${crumbs ? breadcrumbs(crumbs, { dark: isDark }) : ''}
      <div class="grid items-end gap-10 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <div class="kicker-row mb-5" data-reveal="up">
            <span class="kicker-rule"></span>
            <span class="text-[0.78rem] font-bold">${kicker}</span>
          </div>
          <h1 class="statement text-display-xl ${isDark ? 'text-warmwhite' : 'text-ink'}" data-reveal-lines>${title}</h1>
          ${lead ? `<p class="lead-text mt-6 max-w-xl" data-reveal="up" data-reveal-delay="120">${lead}</p>` : ''}
          ${badge ? `<div class="mt-6" data-reveal="up" data-reveal-delay="180">${badge}</div>` : ''}
          ${ctas ? `<div class="mt-8 flex flex-wrap items-center gap-3.5" data-reveal="up" data-reveal-delay="220">${ctas}</div>` : ''}
        </div>
        <div class="lg:col-span-5">
          ${image ? `<div class="frame-offset" data-reveal-clip>
            <figure class="media-frame aspect-[4/3]">
              <img src="${image}" alt="${imageAlt || ''}" loading="eager" fetchpriority="high" data-parallax="6">
            </figure>
          </div>` : ''}
        </div>
      </div>
    </div>
  </section>`
}

/** Card media block (zoom on hover). */
export function mediaCard(src, alt, { ratio = 'aspect-[4/3]', cls = '' } = {}) {
  return `<figure class="media-frame ${ratio} ${cls}"><img src="${src}" alt="${alt}" loading="lazy" class="img-zoom"></figure>`
}

/** Status pill mapping (dashboard + courses). */
export const statusPill = {
  scheduled: 'status-info', confirmed: 'status-ok', done: 'status-ok', completed: 'status-ok',
  review: 'status-wait', pending: 'status-wait', inProgress: 'status-wait', new: 'status-info',
  notStarted: 'status-off', canceled: 'status-off', rejected: 'status-off',
}
