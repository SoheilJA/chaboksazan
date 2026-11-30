/**
 * Accordion — CSS grid-row transition (no height hacks), keyboard friendly.
 */
import { icon } from './ui.js'

export function accordionMarkup(items, { id, single = true, firstOpen = false, dark = false } = {}) {
  return `<div class="accordion space-y-3.5" id="${id}" data-accordion ${single ? 'data-single="true"' : ''}>
    ${items.map((it, i) => `
    <div class="accordion-item ${dark ? 'on-dark' : ''}" data-open="${firstOpen && i === 0}">
      <h3>
        <button type="button" class="accordion-trigger" aria-expanded="${!!(firstOpen && i === 0)}" aria-controls="${id}-p${i}">
          <span class="text-[0.95rem] font-extrabold leading-relaxed">${it.q}</span>
          <span class="accordion-icon">${icon('plus', { size: 14 })}</span>
        </button>
      </h3>
      <div class="accordion-panel" id="${id}-p${i}" role="region">
        <div><p class="px-5 pb-5 text-sm-body leading-loose text-inkmute md:px-6">${it.a}</p></div>
      </div>
    </div>`).join('')}
  </div>`
}

export function initAccordions(root = document) {
  root.querySelectorAll('[data-accordion]').forEach((group) => {
    const single = group.dataset.single === 'true'
    group.addEventListener('click', (e) => {
      const trigger = e.target.closest('.accordion-trigger')
      if (!trigger) return
      const item = trigger.closest('.accordion-item')
      const open = item.dataset.open === 'true'
      if (single) {
        group.querySelectorAll('.accordion-item').forEach((it) => {
          it.dataset.open = 'false'
          it.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false')
        })
      }
      item.dataset.open = String(!open)
      trigger.setAttribute('aria-expanded', String(!open))
    })
  })
}
