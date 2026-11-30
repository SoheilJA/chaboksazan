/**
 * Micro-interactions — magnetic buttons & a labeled view-cursor for media.
 * Desktop fine-pointer only; fully skipped for reduced motion.
 */
import { gsap } from '../core/motion.js'
import { env } from '../core/utils.js'

export function initInteractions() {
  if (!env.motionOK || env.isTouch) return

  /* Magnetic elements */
  document.querySelectorAll('[data-magnetic]').forEach((el) => {
    const strength = parseFloat(el.dataset.magnetic) || 0.28
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left - r.width / 2) * strength
      const y = (e.clientY - r.top - r.height / 2) * strength
      gsap.to(el, { x, y, duration: 0.5, ease: 'power3.out' })
    })
    el.addEventListener('pointerleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' })
    })
  })

  /* Labeled cursor for media zones */
  const zones = document.querySelectorAll('[data-cursor]')
  if (!zones.length) return

  const cursor = document.createElement('div')
  cursor.className = 'view-cursor pointer-events-none fixed left-0 top-0 z-[110] hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-white shadow-pop'
  cursor.style.width = '84px'
  cursor.style.height = '84px'
  cursor.innerHTML = `<span data-cursor-text class="text-[0.7rem] font-bold"></span>`
  document.body.appendChild(cursor)
  const label = cursor.querySelector('[data-cursor-text]')
  let visible = false

  const move = (e) => gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.32, ease: 'power3.out' })

  zones.forEach((zone) => {
    zone.addEventListener('pointerenter', (e) => {
      label.textContent = zone.dataset.cursor || '↗'
      visible = true
      cursor.classList.remove('hidden')
      cursor.classList.add('flex')
      gsap.fromTo(cursor, { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(1.6)' })
      move(e)
    })
    zone.addEventListener('pointermove', move)
    zone.addEventListener('pointerleave', () => {
      visible = false
      gsap.to(cursor, { scale: 0.4, opacity: 0, duration: 0.25, ease: 'power2.in', onComplete: () => { if (!visible) cursor.classList.add('hidden') } })
    })
  })
}
