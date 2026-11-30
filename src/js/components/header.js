/**
 * Site header — sticky brand navigation with a GSAP mega menu for the three
 * business pillars and a full-screen mobile experience.
 */
import { icon, archMark, logoLockup, btn } from './ui.js'
import { urlFor, altUrl } from '../data/routes.js'
import { gsap } from '../core/motion.js'
import { env } from '../core/utils.js'
import { lockScroll } from '../core/scroll.js'

const MEGA_IMAGES = {
  consulting: { src: '/images/pillar-consulting.webp', alt: '' },
  academy: { src: '/images/pillar-academy.webp', alt: '' },
  coworking: { src: '/images/pillar-coworking.webp', alt: '' },
}

const MEGA_LINKS = {
  consulting: (T, lang) => [
    { href: urlFor('consulting', lang), ...T.mega.consulting.links[0] },
    { href: urlFor('consulting-service', lang, 'organizational-development'), ...T.mega.consulting.links[1] },
    { href: urlFor('consulting-service', lang, 'business-management'), ...T.mega.consulting.links[2] },
    { href: urlFor('consulting-service', lang, 'marketing-sales'), ...T.mega.consulting.links[3] },
    { href: urlFor('consulting', lang) + '#process', ...T.mega.consulting.links[4] },
  ],
  academy: (T, lang) => [
    { href: urlFor('academy', lang), ...T.mega.academy.links[0] },
    { href: urlFor('courses', lang), ...T.mega.academy.links[1] },
    { href: urlFor('videos', lang), ...T.mega.academy.links[2] },
    { href: urlFor('bootcamps', lang), ...T.mega.academy.links[3] },
    { href: urlFor('insights', lang), ...T.mega.academy.links[4] },
  ],
  coworking: (T, lang) => [
    { href: urlFor('coworking', lang), ...T.mega.coworking.links[0] },
    { href: urlFor('coworking', lang) + '#types', ...T.mega.coworking.links[1] },
    { href: urlFor('coworking', lang) + '#facilities', ...T.mega.coworking.links[2] },
    { href: urlFor('coworking', lang) + '#process', ...T.mega.coworking.links[3] },
    { href: urlFor('coworking', lang) + '#reservation', ...T.mega.coworking.links[4] },
  ],
}

function megaPanel(pillar, T, lang) {
  const m = T.mega[pillar]
  const img = MEGA_IMAGES[pillar]
  img.alt = m.imageAlt
  const links = MEGA_LINKS[pillar](T, lang)
  const mainHref = urlFor(pillar, lang)
  return `<div class="mega-panel absolute inset-x-0 top-full hidden" data-mega-panel="${pillar}" role="group" aria-label="${m.title}">
    <div class="mx-auto max-w-shell px-shell">
      <div class="mega-panel-card relative grid gap-8 overflow-hidden rounded-b-3xl border border-ink/10 bg-warmwhite/97 p-8 shadow-card-lg backdrop-blur-xl lg:grid-cols-12 lg:p-10">
        <div class="absolute inset-0 bg-noise opacity-60 pointer-events-none"></div>
        <!-- pillar intro -->
        <div class="lg:col-span-4" data-mega-anim>
          <p class="text-brand">${m.label}</p>
          <h3 class="mt-3 text-[1.35rem] font-extrabold text-ink">${m.title}</h3>
          <p class="mt-3 text-sm-body text-inkmute">${m.desc}</p>
          <div class="mt-6">${btn({ text: m.cta, href: mainHref, variant: 'primary', size: 'sm' })}</div>
        </div>
        <!-- links -->
        <nav class="lg:col-span-4" data-mega-anim aria-label="${m.title}">
          <ul class="space-y-1">
            ${links.map((l) => `<li>
              <a href="${l.href}" class="group/mega-link flex items-center justify-between gap-3 rounded-xl px-4 py-3 transition-colors duration-200 hover:bg-ivory">
                <span>
                  <span class="block text-[0.92rem] font-bold text-ink">${l.title}</span>
                  <span class="mt-0.5 block text-xs text-inkfaint">${l.desc}</span>
                </span>
                <span class="text-inkfaint opacity-0 transition-all duration-300 group-hover/mega-link:opacity-100 group-hover/mega-link:text-brand">${icon('arrow', { size: 15, flip: true })}</span>
              </a>
            </li>`).join('')}
          </ul>
        </nav>
        <!-- visual -->
        <a href="${mainHref}" class="group/mega-media relative lg:col-span-4" data-mega-anim data-curtain-label="${m.title}">
          <figure class="media-frame aspect-[4/3] rounded-2xl">
            <img src="${img.src}" alt="${img.alt}" loading="lazy" class="img-zoom">
          </figure>
          <figcaption class="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-xl bg-midnight/80 px-4 py-3 backdrop-blur-sm">
            <span class="text-xs font-bold text-warmwhite">${m.title}</span>
            <span class="grid h-7 w-7 place-items-center rounded-full bg-brand text-white">${icon('arrow', { size: 13, flip: true })}</span>
          </figcaption>
        </a>
      </div>
    </div>
  </div>`
}

export function renderHeader({ T, lang, page, slug }) {
  const nav = [
    { key: 'consulting', mega: true },
    { key: 'academy', mega: true },
    { key: 'coworking', mega: true },
    { key: 'about' },
    { key: 'insights' },
    { key: 'contact' },
  ]
  return `<header id="site-header" class="site-header fixed inset-x-0 top-0 z-60" data-page="${page}">
    <div class="header-bar relative transition-all duration-500 ease-out-expo">
      <div class="shell flex h-[var(--header-h)] items-center justify-between gap-6">
        <a href="${urlFor('home', lang)}" class="shrink-0" aria-label="${T.brand.name}" data-curtain-label="${T.brand.name}">
          ${logoLockup({ lang, size: 34 })}
        </a>

        <nav class="hidden lg:block" aria-label="${T.nav.menu}">
          <ul class="flex items-center gap-7">
            ${nav.map((n) => {
              const href = urlFor(n.key, lang)
              const active = page === n.key
                || (n.key === 'consulting' && page.startsWith('consulting'))
                || (n.key === 'academy' && ['academy', 'course', 'video', 'bootcamp'].some((p) => page.startsWith(p)))
                || (n.key === 'coworking' && page === 'coworking')
              return `<li class="relative" ${n.mega ? `data-mega-item="${n.key}"` : ''}>
                <a href="${href}" class="nav-link ${active ? 'aria-[current=page]' : ''}" ${active ? 'aria-current="page"' : ''} ${n.mega ? `data-mega-trigger="${n.key}"` : ''} data-curtain-label="${T.nav[n.key]}">
                  ${T.nav[n.key]}
                  ${n.mega ? `<span class="ms-1 inline-block align-middle text-[0.6em] opacity-60 transition-transform duration-300 mega-caret">${icon('chevronDown', { size: 12 })}</span>` : ''}
                </a>
              </li>`
            }).join('')}
          </ul>
        </nav>

        <div class="flex items-center gap-2.5">
          <a href="${urlFor('dashboard', lang)}" class="hidden md:grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/15 text-inkmute transition-all hover:border-brand hover:text-brand" aria-label="${T.nav.dashboard}" title="${T.nav.dashboard}">
            ${icon('user', { size: 17 })}
          </a>
          <a href="${urlFor('contact', lang)}#consult" class="btn-primary btn-sm hidden xl:inline-flex" data-curtain-label="${T.nav.cta}">${T.nav.cta}</a>
          <button type="button" class="mobile-nav-trigger grid h-11 w-11 place-items-center rounded-full border border-ink/15 text-ink lg:hidden" aria-label="${T.nav.menu}" aria-expanded="false" aria-controls="mobile-nav">
            ${icon('menu', { size: 19 })}
          </button>
        </div>
      </div>
    </div>

    <!-- mega panels (desktop) -->
    <div class="mega-root hidden lg:block">
      ${megaPanel('consulting', T, lang)}
      ${megaPanel('academy', T, lang)}
      ${megaPanel('coworking', T, lang)}
      <div class="mega-backdrop fixed inset-0 -z-10 hidden bg-midnight/25 backdrop-blur-[2px]" data-mega-backdrop></div>
    </div>

    ${renderMobileNav({ T, lang, page, slug })}
  </header>`
}

/* ------------------------------------------------------------------ *
 * Mobile navigation — full-screen layered experience
 * ------------------------------------------------------------------ */
function renderMobileNav({ T, lang, page, slug }) {
  const pillars = [
    { key: 'consulting', href: urlFor('consulting', lang), sub: MEGA_LINKS.consulting(T, lang).slice(1, 4) },
    { key: 'academy', href: urlFor('academy', lang), sub: MEGA_LINKS.academy(T, lang).slice(1, 4) },
    { key: 'coworking', href: urlFor('coworking', lang), sub: MEGA_LINKS.coworking(T, lang).slice(1, 4) },
  ]
  const plain = [
    { key: 'about', href: urlFor('about', lang) },
    { key: 'insights', href: urlFor('insights', lang) },
    { key: 'contact', href: urlFor('contact', lang) },
  ]
  return `<div id="mobile-nav" class="fixed inset-0 z-80 hidden" role="dialog" aria-modal="true" aria-label="${T.nav.menu}">
    <div class="absolute inset-0 bg-midnight bg-noise-strong"></div>
    <div class="absolute inset-0 bg-grid-dark opacity-40"></div>
    <div class="relative flex h-full flex-col">
      <div class="shell flex h-[var(--header-h)] shrink-0 items-center justify-between text-warmwhite">
        <a href="${urlFor('home', lang)}">${logoLockup({ lang, size: 30, dark: true })}</a>
        <button type="button" class="mobile-nav-close grid h-11 w-11 place-items-center rounded-full border border-warmwhite/25 text-warmwhite" aria-label="${T.nav.close}">
          ${icon('close', { size: 19 })}
        </button>
      </div>
      <nav class="shell flex-1 overflow-y-auto py-6" aria-label="${T.nav.menu}">
        <ul class="space-y-1.5">
          ${pillars.map((p, i) => `
          <li class="mn-item" style="--mn-i:${i}">
            <div class="flex items-center justify-between border-b border-warmwhite/10 py-4">
              <a href="${p.href}" class="flex items-baseline gap-3 text-warmwhite" data-curtain-label="${T.nav[p.key]}">
                <span class="text-brand-tint">0${i + 1}</span>
                <span class="text-[1.55rem] font-extrabold">${T.nav[p.key]}</span>
              </a>
              <button type="button" class="mn-expand grid h-9 w-9 place-items-center rounded-full border border-warmwhite/20 text-warmwhite/70 transition-transform duration-500" aria-expanded="false">
                ${icon('plus', { size: 15 })}
              </button>
            </div>
            <ul class="mn-sub hidden grid-cols-1 gap-0 ps-9 pt-1 pb-2">
              ${p.sub.map((s) => `<li><a href="${s.href}" class="block py-2 text-[0.9rem] text-warmwhite/70 transition-colors hover:text-warmwhite">${s.title}</a></li>`).join('')}
            </ul>
          </li>`).join('')}
          ${plain.map((p, i) => `
          <li class="mn-item" style="--mn-i:${i + 3}">
            <a href="${p.href}" class="flex items-baseline gap-3 border-b border-warmwhite/10 py-4 text-warmwhite" data-curtain-label="${T.nav[p.key]}">
              <span class="text-brand-tint">0${i + 4}</span>
              <span class="text-[1.35rem] font-extrabold">${T.nav[p.key]}</span>
            </a>
          </li>`).join('')}
        </ul>
      </nav>
      <div class="shell shrink-0 border-t border-warmwhite/10 py-5">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div class="flex items-center gap-3">
            <a href="${urlFor('dashboard', lang)}" class="btn-outline-light btn-sm">${icon('user', { size: 14 })}<span>${T.nav.dashboard}</span></a>
          </div>
          <a href="${urlFor('contact', lang)}#consult" class="btn-brand btn-sm">${T.nav.cta}</a>
        </div>
      </div>
    </div>
  </div>`
}

/* ------------------------------------------------------------------ *
 * Behavior
 * ------------------------------------------------------------------ */
export function initHeader() {
  const header = document.getElementById('site-header')
  if (!header) return

  /* sticky surface */
  const onScroll = () => {
    const scrolled = window.scrollY > 24
    header.classList.toggle('is-scrolled', scrolled)
  }
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })

  /* mega menu */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let current = null
    let closeTimer = null
    const items = header.querySelectorAll('[data-mega-item]')
    const panels = header.querySelectorAll('[data-mega-panel]')
    const backdrop = header.querySelector('[data-mega-backdrop]')

    const open = (key) => {
      clearTimeout(closeTimer)
      if (current === key) return
      const panel = header.querySelector(`[data-mega-panel="${key}"]`)
      if (!panel) return
      // close others instantly
      panels.forEach((p) => {
        if (p !== panel) { p.classList.add('hidden'); p.style.opacity = ''; }
      })
      current = key
      header.classList.add('mega-open')
      backdrop.classList.remove('hidden')
      panel.classList.remove('hidden')
      const trigger = header.querySelector(`[data-mega-trigger="${key}"]`)
      trigger?.setAttribute('aria-expanded', 'true')
      if (!env.motionOK) { panel.style.opacity = 1; return }
      const card = panel.querySelector('.mega-panel-card')
      const anims = panel.querySelectorAll('[data-mega-anim]')
      gsap.set(panel, { opacity: 1 })
      gsap.fromTo(card, { y: -14, clipPath: 'inset(0 0 100% 0)' }, { y: 0, clipPath: 'inset(0 0 0% 0)', duration: 0.55, ease: 'power3.out' })
      gsap.fromTo(anims, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.07, delay: 0.12 })
    }

    const close = (instant = false) => {
      const panel = current && header.querySelector(`[data-mega-panel="${current}"]`)
      const key = current
      current = null
      header.classList.remove('mega-open')
      const doClose = () => {
        panel?.classList.add('hidden')
        backdrop.classList.add('hidden')
        header.querySelector(`[data-mega-trigger="${key}"]`)?.setAttribute('aria-expanded', 'false')
      }
      if (!panel || !env.motionOK || instant) return doClose()
      gsap.to(panel.querySelector('.mega-panel-card'), {
        y: -10, opacity: 0, duration: 0.28, ease: 'power2.in', onComplete: () => {
          gsap.set(panel.querySelector('.mega-panel-card'), { clearProps: 'all' })
          doClose()
        },
      })
    }

    items.forEach((item) => {
      const key = item.dataset.megaItem
      const panel = header.querySelector(`[data-mega-panel="${key}"]`)
      item.addEventListener('pointerenter', () => open(key))
      item.addEventListener('pointerleave', () => { closeTimer = setTimeout(() => close(), 240) })
      panel?.addEventListener('pointerenter', () => { clearTimeout(closeTimer) })
      panel?.addEventListener('pointerleave', () => { closeTimer = setTimeout(() => close(), 240) })
      const trigger = item.querySelector('[data-mega-trigger]')
      trigger?.addEventListener('click', (e) => {
        // Click navigates (native), but on the way open briefly for touchpads
        if (trigger.getAttribute('aria-expanded') !== 'true') { e.preventDefault(); open(key) }
      })
    })
    header.addEventListener('focusout', (e) => {
      if (!header.contains(e.relatedTarget)) close(true)
    })
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(true) })
  }

  /* mobile nav */
  const mnav = document.getElementById('mobile-nav')
  const trigger = header.querySelector('.mobile-nav-trigger')
  const closeBtn = header.querySelector('.mobile-nav-close')

  const openMobile = () => {
    mnav.classList.remove('hidden')
    lockScroll(true)
    trigger?.setAttribute('aria-expanded', 'true')
    if (!env.motionOK) return
    const items = mnav.querySelectorAll('.mn-item')
    const bottom = mnav.querySelectorAll('.shell.shrink-0')
    gsap.fromTo(mnav, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.out' })
    gsap.fromTo(items, { y: 42, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.07, delay: 0.1 })
    if (bottom.length) gsap.fromTo(bottom, { opacity: 0 }, { opacity: 1, duration: 0.4, delay: 0.45 })
    // reset sub states
    mnav.querySelectorAll('.mn-sub').forEach((s) => s.classList.add('hidden'))
    mnav.querySelectorAll('.mn-expand').forEach((b) => { b.setAttribute('aria-expanded', 'false'); b.classList.remove('rotate-45', 'border-brand', 'text-brand-tint') })
  }
  const closeMobile = () => {
    const done = () => { mnav.classList.add('hidden'); lockScroll(false); trigger?.setAttribute('aria-expanded', 'false') }
    if (!env.motionOK) return done()
    gsap.to(mnav, { opacity: 0, duration: 0.25, ease: 'power2.in', onComplete: done })
  }

  trigger?.addEventListener('click', openMobile)
  closeBtn?.addEventListener('click', closeMobile)
  mnav?.addEventListener('click', (e) => {
    const expand = e.target.closest('.mn-expand')
    if (expand) {
      const li = expand.closest('.mn-item')
      const sub = li.querySelector('.mn-sub')
      const open = expand.getAttribute('aria-expanded') === 'true'
      expand.setAttribute('aria-expanded', String(!open))
      expand.classList.toggle('rotate-45', !open)
      expand.classList.toggle('border-brand', !open)
      expand.classList.toggle('text-brand-tint', !open)
      sub.classList.toggle('hidden', open)
      return
    }
    if (e.target.closest('a')) closeMobile()
  })
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !mnav.classList.contains('hidden')) closeMobile() })
}
