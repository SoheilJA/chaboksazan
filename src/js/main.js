/**
 * main.js — the single Vite entry. Boots the global experience and hands
 * control to the current page module (SSG-baked body carries data-* ctx).
 */

/* Fonts (Vazirmatn for Persian) */
import '@fontsource/vazirmatn/300.css'
import '@fontsource/vazirmatn/400.css'
import '@fontsource/vazirmatn/500.css'
import '@fontsource/vazirmatn/600.css'
import '@fontsource/vazirmatn/700.css'
import '@fontsource/vazirmatn/800.css'
import '@fontsource/vazirmatn/900.css'

/* Styles */
import '../styles/tokens.css'
import '../styles/typography.css'
import '../styles/animations.css'
import '../styles/main.css'

import { fa } from './data/translations/fa.js'

import { markMotion, initReveals } from './core/motion.js'
import { initSmoothScroll, scrollToTarget } from './core/scroll.js'
import { initTransitions } from './core/transitions.js'
import { shouldShowPreloader, runPreloader, removePreloader } from './core/preloader.js'
import { initHeader } from './components/header.js'
import { initFooter } from './components/footer.js'
import { initForms } from './components/forms.js'
import { initAccordions } from './components/accordion.js'
import { initInteractions } from './components/interactions.js'
import { env } from './core/utils.js'

const pageModules = import.meta.glob('./pages/*.js')

async function boot() {
  document.documentElement.classList.add('js')
  markMotion()

  const body = document.body
  const ctx = {
    lang: body.dataset.lang || 'fa',
    page: body.dataset.page || 'home',
    slug: body.dataset.slug || null,
  }
  const T = fa

  // Curtain (incoming transition) lifts first, independent of everything.
  initTransitions()

  // Smooth scroll
  initSmoothScroll()

  // Global components
  initHeader()
  initFooter({ T, lang: ctx.lang })
  initForms({ T, lang: ctx.lang })
  initAccordions()
  initInteractions()

  // Opening moment (first visit only)
  if (shouldShowPreloader()) {
    await runPreloader(T)
  } else {
    removePreloader()
  }

  // Wait for fonts before splitting lines into masks (metrics matter)
  await Promise.race([
    document.fonts?.ready || Promise.resolve(),
    new Promise((r) => setTimeout(r, 1300)),
  ])

  // Global reveal system
  initReveals(document, `page:${ctx.page}`)

  // Page-specific interactive systems
  const loader = pageModules[`./pages/${ctx.page}.js`]
  if (loader) {
    try {
      const mod = await loader()
      mod.init?.({ ...ctx, T })
    } catch (err) {
      console.error(`[arka] page init failed: ${ctx.page}`, err)
    }
  }

  // Deep link
  if (location.hash) {
    const target = document.getElementById(location.hash.slice(1))
    if (target) setTimeout(() => scrollToTarget(target), env.reducedMotion ? 0 : 350)
  }

  // Analytics/integration hook point (see README)
  window.arka = { page: ctx.page, lang: ctx.lang }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot)
} else {
  boot()
}
