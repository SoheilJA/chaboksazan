/**
 * Smooth scroll — Lenis integrated with GSAP ScrollTrigger.
 * Active on desktop pointers with motion allowed; native scrolling elsewhere.
 */
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './motion.js'
import { env } from './utils.js'

let lenis = null

export function initSmoothScroll() {
  if (lenis || !env.motionOK || env.isTouch) return lenis

  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.4,
  })

  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => lenis.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)

  return lenis
}

export function getLenis() {
  return lenis
}

/** Scroll to a target (element or selector), Lenis-aware. */
export function scrollToTarget(target, offset = -90) {
  const el = typeof target === 'string' ? document.querySelector(target) : target
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset, duration: 1.1 })
  else {
    const y = el.getBoundingClientRect().top + window.scrollY + offset
    window.scrollTo({ top: y, behavior: env.reducedMotion ? 'auto' : 'smooth' })
  }
}

export function lockScroll(locked) {
  if (lenis) locked ? lenis.stop() : lenis.start()
  document.documentElement.classList.toggle('scroll-locked', locked)
  if (locked) {
    document.body.style.overflow = 'clip'
  } else {
    document.body.style.overflow = ''
  }
}
