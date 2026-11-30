/**
 * Preloader — the opening moment: architectural lines converge into the
 * arch mark, wordmark reveals, curtain lifts. Once per session.
 * A CSS failsafe animation guarantees the curtain lifts even if JS fails.
 */
import anime from 'animejs'
import { gsap } from './motion.js'
import { env } from './utils.js'

const KEY = 'csa-intro'

export function shouldShowPreloader() {
  if (typeof sessionStorage === 'undefined') return false
  if (sessionStorage.getItem(KEY)) return false
  if (env.reducedMotion) return false
  return true
}

/**
 * Run the preloader. Resolves when the experience is fully revealed.
 * Never blocks longer than ~2.2s.
 */
export function runPreloader(T) {
  return new Promise((resolve) => {
    const el = document.getElementById('preloader')
    if (!el) return resolve()

    // Mark as seen immediately — never show twice in a session.
    try { sessionStorage.setItem(KEY, '1') } catch { /* private mode */ }

    const done = () => {
      el.remove()
      resolve()
    }

    // Hard cap regardless of anything below.
    const cap = setTimeout(done, 2600)

    const lines = el.querySelectorAll('[data-preload-line]')
    const wordmark = el.querySelector('[data-preload-word]')
    const latin = el.querySelector('[data-preload-latin]')
    const bar = el.querySelector('[data-preload-bar]')
    const tagline = el.querySelector('[data-preload-tag]')

    const tl = gsap.timeline({
      onComplete: () => {
        clearTimeout(cap)
        // exit: whole curtain sweeps up
        gsap.to(el, {
          yPercent: -101,
          duration: 0.85,
          ease: 'power4.inOut',
          delay: 0.15,
          onComplete: () => { clearTimeout(cap); done() },
        })
      },
    })

    // 1. Architectural lines draw and converge (anime.js stroke engine)
    if (lines.length) {
      lines.forEach((p, i) => {
        const dash = anime.setDashoffset
        p.style.strokeDasharray = anime.setDashoffset(p)
        anime({
          targets: p,
          strokeDashoffset: [anime.setDashoffset, 0],
          easing: 'easeInOutCubic',
          duration: 950,
          delay: 120 + i * 130,
        })
      })
    }

    tl.fromTo(el, { autoAlpha: 1 }, { duration: 0.01 }, 0)
    tl.fromTo(wordmark, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, 0.75)
    tl.fromTo(latin, { opacity: 0, letterSpacing: '0.55em' }, { opacity: 1, letterSpacing: '0.24em', duration: 0.9, ease: 'power2.out' }, 0.85)
    tl.fromTo(tagline, { opacity: 0 }, { opacity: 1, duration: 0.5 }, 1.0)
    tl.fromTo(bar.firstElementChild || bar, { scaleX: 0 }, { scaleX: 1, duration: 1.05, ease: 'power2.inOut' }, 0.55)
    tl.to({}, { duration: 0.25 }) // hold beat before exit
  })
}

/** Instant removal for repeat visits / reduced motion. */
export function removePreloader() {
  const el = document.getElementById('preloader')
  if (el) el.remove()
}
