/**
 * Interactive process system — shared by the homepage (organizational
 * development) and the consulting page (engagement process).
 * Desktop: horizontal stepper with an animated progress spine.
 * Mobile: vertical timeline (single column, same markup).
 */
import { icon } from './ui.js'
import { gsap } from '../core/motion.js'

export function processMarkup(steps, { id = 'process', dark = true } = {}) {
  const L = steps[0].fa ? null : null // steps carry {fa,en} objects; resolved outside
  return `<div class="process-system" id="${id}" data-process data-dark="${dark}">
    <ol class="process-steps relative flex gap-0 overflow-x-auto scrollbar-none lg:grid lg:grid-cols-6 lg:overflow-visible" role="tablist" aria-label="process">
      <span class="process-spine absolute hidden lg:block start-0 top-[26px] h-px w-full bg-current opacity-15"></span>
      <span class="process-spine-fill absolute hidden lg:block start-0 top-[26px] h-px w-0 bg-brand transition-[width] duration-700 ease-out-expo"></span>
      ${steps.map((s, i) => `
      <li class="process-step relative min-w-[9.5rem] flex-1 shrink-0" role="presentation">
        <button type="button" role="tab" class="group/step flex w-full flex-col items-start gap-3 px-4 pb-2 pt-1 text-start lg:px-2" data-step="${i}" aria-selected="${i === 0}">
          <span class="process-dot relative z-10 grid h-[52px] w-[52px] place-items-center rounded-2xl border transition-all duration-500 ease-out-expo">
            <span class="process-num ltr-num font-mono text-[0.95rem] font-extrabold transition-colors duration-500">${String(i + 1).padStart(2, '0')}</span>
          </span>
          <span class="process-label text-[0.83rem] font-extrabold leading-snug transition-colors duration-500">${s.short}</span>
        </button>
      </li>`).join('')}
    </ol>
    <div class="process-panel relative mt-8 lg:mt-10">
      ${steps.map((s, i) => `
      <div class="process-panel-item absolute inset-0 ${i === 0 ? 'is-active' : 'invisible'}" data-panel="${i}" ${i === 0 ? '' : 'aria-hidden="true"'}>
        <div class="card p-6 md:p-9">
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
      <button type="button" class="process-prev btn-soft btn-sm" aria-label="prev">${icon('arrow', { size: 14 })}</button>
      <button type="button" class="process-next btn-primary btn-sm">${icon('arrow', { size: 14, flip: true })}</button>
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
    const nums = sys.querySelectorAll('.process-num')
    let active = 0
    let panelH = 0

    const measure = () => {
      panels.forEach((p) => { p.style.position = 'absolute' })
      // set container height to max panel height
      let max = 0
      panels.forEach((p) => { max = Math.max(max, p.offsetHeight) })
      sys.querySelector('.process-panel').style.height = `${Math.max(max, panelH)}px`
      panelH = Math.max(max, panelH)
    }

    const setActive = (i, animate = true) => {
      active = (i + steps.length) % steps.length
      const dark = sys.dataset.dark === 'true'

      steps.forEach((s, k) => s.setAttribute('aria-selected', String(k === active)))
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
      nums.forEach((n, k) => {
        n.classList.toggle('opacity-0', k === active)
      })

      if (spine) {
        const pct = ((active + 0.5) / steps.length) * 100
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
      s.addEventListener('pointerenter', () => { if (matchMedia('(hover:hover)').matches) setActive(i) })
    })
    sys.querySelector('.process-prev')?.addEventListener('click', () => setActive(active - 1))
    sys.querySelector('.process-next')?.addEventListener('click', () => setActive(active + 1))

    measure()
    window.addEventListener('resize', measure)
    setActive(0, false)
  })
}
