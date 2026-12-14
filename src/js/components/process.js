/**
 * Interactive process system — shared by the homepage (organizational
 * development) and the consulting page (engagement process).
 * Desktop: horizontal stepper with an animated progress spine.
 * Mobile: two rows of three tabs.
 */
import { icon } from './ui.js'
import { gsap } from '../core/motion.js'

export function processMarkup(steps, { id = 'process', dark = false } = {}) {
  return `<div class="process-system" id="${id}" data-process data-dark="${dark}">
    <div class="relative">
      <div class="absolute inset-x-[8.333%] top-[30px] hidden h-px bg-ink/15 lg:block">
        <div class="process-spine-fill h-full w-0 bg-brand transition-[width] duration-700 ease-out-expo"></div>
      </div>
      <ol class="process-steps relative grid grid-cols-3 gap-y-3 lg:grid-cols-6" role="tablist" aria-label="مراحل فرایند">
      ${steps.map((s, i) => `
      <li class="process-step relative" role="presentation">
        <button type="button" id="${id}-step-${i}" aria-controls="${id}-panel-${i}" tabindex="${i === 0 ? '0' : '-1'}" role="tab" class="group/step flex w-full flex-col items-center gap-3 pb-2 pt-1" data-step="${i}" aria-selected="${i === 0}">
          <span class="process-dot relative z-10 grid h-[52px] w-[52px] place-items-center rounded-2xl border transition-all duration-500 ease-out-expo">
            <span class="process-num ltr-num font-mono text-[0.95rem] font-extrabold transition-colors duration-500">${String(i + 1).padStart(2, '0')}</span>
          </span>
          <span class="process-label text-[0.83rem] font-extrabold leading-snug transition-colors duration-500">${s.short}</span>
        </button>
      </li>`).join('')}
      </ol>
    </div>
    <div class="process-panel mt-6 grid">
      ${steps.map((s, i) => `
      <div id="${id}-panel-${i}" role="tabpanel" aria-labelledby="${id}-step-${i}" tabindex="0" class="process-panel-item col-start-1 row-start-1 ${i === 0 ? 'is-active' : 'invisible'}" data-panel="${i}" ${i === 0 ? '' : 'aria-hidden="true"'}>
        <div class="card h-full p-6 md:p-9">
          <div class="flex items-start justify-between gap-6">
            <div class="max-w-2xl">
              <p class="text-brand">مرحله ${String(i + 1).padStart(2, '0')}</p>
              <h3 class="mt-2.5 text-[1.3rem] font-extrabold text-ink">${s.title}</h3>
              <p class="mt-3.5 text-sm-body leading-loose text-inkmute">${s.desc}</p>
            </div>
            <span class="index-numeral hidden text-[4.6rem] md:block">${String(i + 1).padStart(2, '0')}</span>
          </div>
        </div>
      </div>`).join('')}
    </div>
    <div class="mt-6 flex items-center justify-between lg:justify-start lg:gap-3">
      <button type="button" class="process-prev btn-soft btn-sm" aria-label="مرحلهٔ قبل">${icon('arrow', { size: 14 })}</button>
      <button type="button" class="process-next btn-primary btn-sm" aria-label="مرحلهٔ بعد">${icon('arrow', { size: 14, flip: true })}</button>
    </div>
  </div>`
}

export function initProcessSystems(root = document) {
  root.querySelectorAll('[data-process]').forEach((sys) => {
    const steps = sys.querySelectorAll('[data-step]')
    const panels = sys.querySelectorAll('[data-panel]')
    const spine = sys.querySelector('.process-spine-fill')
    const dots = sys.querySelectorAll('.process-dot')
    const labels = sys.querySelectorAll('.process-label')
    let active = 0

    const setActive = (i, animate = true) => {
      active = (i + steps.length) % steps.length
      const dark = sys.dataset.dark === 'true'

      steps.forEach((s, k) => {
        const on = k === active
        s.setAttribute('aria-selected', String(on))
        s.setAttribute('tabindex', on ? '0' : '-1')
      })
      panels.forEach((p, k) => {
        const on = k === active
        p.classList.toggle('is-active', on)
        p.classList.toggle('invisible', !on)
        p.setAttribute('aria-hidden', String(!on))
      })
      dots.forEach((d, k) => {
        const on = k === active
        d.className = `process-dot relative z-10 grid h-[52px] w-[52px] place-items-center rounded-2xl border transition-all duration-500 ease-out-expo ${on ? 'border-brand bg-brand text-white' : dark ? 'border-warmwhite/20 bg-transparent text-warmwhite/70' : 'border-ink/15 bg-warmwhite text-inkmute'} ${on ? '' : 'group-hover/step:border-brand/50'}`
      })
      labels.forEach((l, k) => {
        l.classList.toggle('text-brand', k === active)
      })

      if (spine) {
        const pct = (active / (steps.length - 1)) * 100
        spine.style.width = `${pct}%`
      }

      if (animate) {
        const panel = panels[active]
        if (panel) {
          gsap.fromTo(panel, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out' })
        }
      }
    }

    steps.forEach((s, i) => {
      s.addEventListener('click', () => setActive(i))
      s.addEventListener('keydown', (e) => {
        const rtl = getComputedStyle(sys).direction === 'rtl'
        const forward = rtl ? 'ArrowLeft' : 'ArrowRight'
        const backward = rtl ? 'ArrowRight' : 'ArrowLeft'
        let next = null
        if (e.key === forward) next = (i + 1) % steps.length
        else if (e.key === backward) next = (i - 1 + steps.length) % steps.length
        else if (e.key === 'Home') next = 0
        else if (e.key === 'End') next = steps.length - 1
        if (next === null) return
        e.preventDefault()
        steps[next].focus()
        setActive(next)
      })
    })
    sys.querySelector('.process-prev')?.addEventListener('click', () => setActive(active - 1))
    sys.querySelector('.process-next')?.addEventListener('click', () => setActive(active + 1))

    setActive(0, false)
  })
}
