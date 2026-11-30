/**
 * Motion core — GSAP setup, scroll reveals, line-split typography,
 * parallax, counters and SVG drawing. All animations are additive:
 * content is visible by default; JS only enhances.
 */
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { env, faDigits, qsa, toEnDigits } from './utils.js'

gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }

export const motion = {
  enabled: env.motionOK,
  desktop: env.motionOK && !env.isTouch,
}

/** Mark html so CSS can adapt (e.g. hide scroll hints). */
export function markMotion() {
  if (motion.enabled) document.documentElement.classList.add('is-anim')
  if (env.reducedMotion) document.documentElement.classList.add('reduced-motion')
}

/* ------------------------------------------------------------------ *
 * Line splitting — wraps words, then groups them into line masks.
 * RTL-aware: words are wrapped inline; lines are detected via offsetTop.
 * ------------------------------------------------------------------ */
export function splitLines(el) {
  if (el.dataset.split === 'done') return el.querySelectorAll('.sl-line')
  const text = el.textContent
  // preserve simple <br> by splitting on it first
  el.innerHTML = ''
  const words = text.split(/\s+/).filter(Boolean)
  const frag = document.createDocumentFragment()
  words.forEach((w, i) => {
    const span = document.createElement('span')
    span.className = 'sl-word'
    span.textContent = w
    frag.appendChild(span)
    if (i < words.length - 1) frag.appendChild(document.createTextNode(' '))
  })
  el.appendChild(frag)
  el.dataset.split = 'done'
  return el.querySelectorAll('.sl-word')
}

/** Group word spans into line wrappers (call after fonts are ready). */
export function wrapLines(el) {
  if (el.dataset.lines === 'done') return el.querySelectorAll('.sl-line')
  const words = el.querySelectorAll('.sl-word')
  if (!words.length) return []
  const lines = []
  let current = []
  let top = null
  words.forEach((w) => {
    const t = Math.round(w.offsetTop)
    if (top === null || Math.abs(t - top) < 8) {
      current.push(w)
      top = t
    } else {
      lines.push(current)
      current = [w]
      top = t
    }
  })
  if (current.length) lines.push(current)
  const frag = document.createDocumentFragment()
  lines.forEach((lineWords) => {
    const line = document.createElement('span')
    line.className = 'sl-line'
    const inner = document.createElement('span')
    inner.className = 'sl-line-inner'
    lineWords.forEach((w, i) => {
      inner.appendChild(w)
      if (i < lineWords.length - 1) inner.appendChild(document.createTextNode(' '))
    })
    line.appendChild(inner)
    frag.appendChild(line)
  })
  el.innerHTML = ''
  el.appendChild(frag)
  el.dataset.lines = 'done'
  return el.querySelectorAll('.sl-line')
}

/* ------------------------------------------------------------------ *
 * Reveal system — data attributes scanned on every page.
 *   data-reveal="up" | "fade" | "scale"    basic entrance
 *   data-reveal-delay="120"                ms
 *   data-reveal-lines                      split & mask lines
 *   data-reveal-clip                       clip-path image reveal
 *   data-reveal-group                      stagger direct children
 *   data-reveal-draw                       stroke-draw SVG paths
 *   data-parallax="12"                     parallax percent drift
 *   data-counter="87"                      animated number (fa digits)
 * ------------------------------------------------------------------ */
export function initReveals(root = document, ctxName = 'page') {
  const ctx = gsap.context(() => {
    // Basic entrances
    qsa('[data-reveal]', root).forEach((el) => {
      if (el.closest('[data-reveal-group]')) return // handled by group
      const kind = el.dataset.reveal || 'up'
      const delay = parseFloat(el.dataset.revealDelay || 0)
      const from = {}
      if (kind === 'up') { from.y = 44; from.opacity = 0 }
      if (kind === 'fade') { from.opacity = 0 }
      if (kind === 'scale') { from.scale = 0.94; from.opacity = 0 }
      if (kind === 'left') { from.x = 44; from.opacity = 0 }
      if (kind === 'right') { from.x = -44; from.opacity = 0 }
      gsap.from(el, {
        ...from,
        duration: 0.9,
        delay: delay / 1000,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      })
    })

    // Stagger groups
    qsa('[data-reveal-group]', root).forEach((group) => {
      const items = group.children
      if (!items.length) return
      gsap.from(items, {
        y: 40,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        stagger: 0.09,
        scrollTrigger: { trigger: group, start: 'top 86%', once: true },
      })
    })

    // Clip reveals (images / media)
    qsa('[data-reveal-clip]', root).forEach((el) => {
      const media = el.querySelector('img, video') || el
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      })
      tl.fromTo(el, { clipPath: 'inset(12% 8% 12% 8% round 18px)' }, { clipPath: 'inset(0% 0% 0% 0% round 18px)', duration: 1.1, ease: 'power3.out' }, 0)
      tl.from(media, { scale: 1.14, duration: 1.35, ease: 'power2.out' }, 0)
    })

    // Line-mask typography
    qsa('[data-reveal-lines]', root).forEach((el) => {
      splitLines(el)
      const lines = wrapLines(el)
      if (!lines.length) return
      gsap.from(lines, {
        yPercent: 115,
        duration: 1.05,
        ease: 'power4.out',
        stagger: 0.11,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      })
    })

    // SVG stroke drawing
    qsa('[data-reveal-draw]', root).forEach((svg) => {
      const paths = svg.querySelectorAll('path, line, circle, polyline')
      paths.forEach((p) => {
        const len = p.getTotalLength ? p.getTotalLength() : 0
        if (!len) return
        p.style.strokeDasharray = len
        p.style.strokeDashoffset = len
      })
      gsap.to(paths, {
        strokeDashoffset: 0,
        duration: 1.4,
        ease: 'power2.inOut',
        stagger: 0.12,
        scrollTrigger: { trigger: svg, start: 'top 88%', once: true },
      })
    })

    // Parallax media (desktop + fine pointer only)
    if (motion.desktop) {
      qsa('[data-parallax]', root).forEach((el) => {
        const amount = parseFloat(el.dataset.parallax || 10)
        gsap.fromTo(el, { yPercent: -amount }, {
          yPercent: amount,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement || el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        })
      })
    }

    // Counters
    qsa('[data-counter]', root).forEach((el) => {
      const target = parseFloat(toEnDigits(el.dataset.counter))
      const lang = document.documentElement.lang || 'fa'
      const fmt = (v) => (lang === 'fa' ? faDigits(Math.round(v)) : String(Math.round(v)))
      const obj = { v: 0 }
      el.textContent = fmt(0)
      gsap.to(obj, {
        v: target,
        duration: 1.6,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        onUpdate: () => { el.textContent = fmt(obj.v) },
      })
    })
  }, root)
  ctx._name = ctxName
  return ctx
}

/** Refresh triggers after layout changes (tabs, accordions…). */
export function refreshMotion() {
  ScrollTrigger.refresh()
}
