/**
 * 404 — the page that isn't on the map.
 */
import { icon, archMark } from '../components/ui.js'
import { urlFor } from '../data/routes.js'

export function meta({ T }) {
  return { title: T.meta.notFound.title, desc: T.meta.notFound.desc }
}

export function crumbs() { return null }

export function render({ T, lang }) {
  const N = T.notFound
  return `<main id="page-main" class="relative grid min-h-screen place-items-center overflow-hidden bg-midnight text-warmwhite on-dark">
    <div class="absolute inset-0 bg-grid-dark opacity-40"></div>
    <div class="absolute inset-0 bg-noise"></div>
    <div class="pointer-events-none absolute -bottom-32 start-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl"></div>
    <div class="pointer-events-none absolute end-[8%] top-[12%] hidden opacity-[0.07] lg:block">${archMark({ size: 300, stroke: 0.9 })}</div>

    <div class="shell relative py-24 text-center">
      <p class="text-brand-tint" data-reveal="up">${N.kicker}</p>
      <p class="statement mt-6 text-[5.5rem] leading-none md:text-[8rem]" data-reveal="up" data-reveal-delay="80">404</p>
      <h1 class="statement mt-4 text-display-md text-warmwhite" data-reveal-lines>${N.title}</h1>
      <p class="mx-auto mt-6 max-w-md text-sm-body leading-loose text-warmwhite/60" data-reveal="up" data-reveal-delay="160">${N.text}</p>
      <div class="mt-10 flex flex-wrap items-center justify-center gap-4" data-reveal="up" data-reveal-delay="240">
        <a href="${urlFor('home', lang)}" class="btn-brand btn-lg" data-magnetic="0.2">${N.cta}<span class="btn-arrow">${icon('arrow', { size: 16, flip: true })}</span></a>
        <a href="${urlFor('contact', lang)}" class="btn-outline-light">${N.cta2}</a>
      </div>
      <div class="mt-14 flex flex-wrap items-center justify-center gap-2.5" data-reveal="up" data-reveal-delay="320">
        <a href="${urlFor('consulting', lang)}" class="chip !border-warmwhite/20 !bg-white/5 !text-warmwhite/80">${T.nav.consulting}</a>
        <a href="${urlFor('academy', lang)}" class="chip !border-warmwhite/20 !bg-white/5 !text-warmwhite/80">${T.nav.academy}</a>
        <a href="${urlFor('coworking', lang)}" class="chip !border-warmwhite/20 !bg-white/5 !text-warmwhite/80">${T.nav.coworking}</a>
        <a href="${urlFor('insights', lang)}" class="chip !border-warmwhite/20 !bg-white/5 !text-warmwhite/80">${T.nav.insights}</a>
      </div>
    </div>
  </main>`
}

export function init() { /* global systems */ }
