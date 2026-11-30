/**
 * Cinematic page transitions — a branded five-strip curtain between pages.
 * MPA-safe: browser back/forward, direct URLs and scroll restoration all
 * remain native; the curtain only dresses same-origin navigation.
 */
import { gsap } from './motion.js'
import { env } from './utils.js'

const FLAG = 'csa-nav'

export function initTransitions() {
  const curtain = document.getElementById('transition-curtain')
  if (!curtain) return

  // Incoming page: if we arrived via a transition, strips start covering
  // (the inline <head> script added .csa-cover before first paint).
  if (document.documentElement.classList.contains('csa-cover')) {
    revealCurtain(curtain)
  }

  // Intercept internal link clicks
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a')
    if (!a) return
    if (e.defaultPrevented) return
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    const href = a.getAttribute('href')
    if (!href || href.startsWith('#')) return
    if (a.target === '_blank' || a.download) return
    if (/^(https?:)?\/\//.test(href) && !sameOrigin(href)) return
    if (/^(mailto:|tel:|sms:|javascript:)/.test(href)) return
    if (a.hasAttribute('data-no-transition')) return

    const url = new URL(a.href, location.href)
    if (url.origin !== location.origin) return

    // Same-page hash links: smooth scroll, no curtain
    if (url.pathname === location.pathname && url.hash) return

    e.preventDefault()
    coverThenNavigate(curtain, url.href, a.dataset.curtainLabel)
  }, { capture: true })

  // bfcache restore: clear any stuck curtain instantly
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      try { sessionStorage.removeItem(FLAG) } catch { /* noop */ }
      gsap.set(curtain, { autoAlpha: 0 })
      document.documentElement.classList.remove('csa-cover')
    }
  })
}

function sameOrigin(href) {
  try {
    return new URL(href, location.href).origin === location.origin
  } catch { return false }
}

function coverThenNavigate(curtain, href, label) {
  if (env.reducedMotion) {
    location.href = href
    return
  }
  try { sessionStorage.setItem(FLAG, '1') } catch { /* noop */ }

  const strips = curtain.querySelectorAll('.tc-strip')
  const labelEl = curtain.querySelector('.tc-label')

  if (labelEl && label) {
    labelEl.textContent = label
    gsap.fromTo(labelEl, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out', delay: 0.28 })
  }

  curtain.style.pointerEvents = 'auto'
  gsap.set(curtain, { autoAlpha: 1 })
  gsap.fromTo(strips,
    { scaleY: 0, transformOrigin: '50% 100%' },
    {
      scaleY: 1,
      duration: 0.62,
      ease: 'power4.inOut',
      stagger: { each: 0.055, from: 'start' },
      onComplete: () => {
        location.href = href
        // Safety: if navigation is cancelled (beforeunload etc.), uncover.
        setTimeout(() => {
          curtain.style.pointerEvents = 'none'
          gsap.set(curtain, { autoAlpha: 0 })
          gsap.set(strips, { scaleY: 0 })
        }, 2200)
      },
    })
}

function revealCurtain(curtain) {
  try { sessionStorage.removeItem(FLAG) } catch { /* noop */ }
  const strips = curtain.querySelectorAll('.tc-strip')
  const labelEl = curtain.querySelector('.tc-label')

  const finish = () => {
    curtain.style.pointerEvents = 'none'
    document.documentElement.classList.remove('csa-cover')
  }

  if (env.reducedMotion) {
    gsap.set(curtain, { autoAlpha: 0 })
    gsap.set(strips, { scaleY: 0 })
    return finish()
  }

  // Small beat so the new page's first paint settles behind the curtain
  gsap.set(curtain, { autoAlpha: 1 })
  gsap.set(strips, { scaleY: 1 })

  if (labelEl) {
    gsap.to(labelEl, { opacity: 0, y: -16, duration: 0.3, ease: 'power2.in' })
  }

  gsap.to(strips, {
    scaleY: 0,
    duration: 0.72,
    ease: 'power4.inOut',
    stagger: { each: 0.05, from: 'start' },
    delay: 0.08,
    transformOrigin: '50% 0%',
    onStart: finish,
    onComplete: () => {
      gsap.set(curtain, { autoAlpha: 0 })
      if (labelEl) gsap.set(labelEl, { opacity: 0, y: 18 })
    },
  })
}
