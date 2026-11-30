/**
 * Forms — elegant validation with honest demo semantics:
 * no fake backend delivery, ever. Valid submit → clearly-labeled demo notice
 * + direct contact alternatives.
 */
import { icon } from './ui.js'
import { toEnDigits } from '../core/utils.js'
import { company } from '../data/company.js'

export function fieldMarkup({ id, name, label, type = 'text', required = true, placeholder = '', hint = '', options = null, textarea = false, optionalMark = false, dir = '' }) {
  const req = required ? '<span class="text-brand" aria-hidden="true">*</span>' : ''
  const control = options
    ? `<select class="input" id="${id}" name="${name}" ${required ? 'required' : ''}>
        <option value="" selected disabled>${placeholder}</option>
        ${options.map((o) => `<option value="${typeof o === 'string' ? o : o.v}">${typeof o === 'string' ? o : o.t}</option>`).join('')}
      </select>`
    : textarea
      ? `<textarea class="input" id="${id}" name="${name}" rows="4" ${required ? 'required' : ''} placeholder="${placeholder}"></textarea>`
      : `<input class="input" id="${id}" name="${name}" type="${type}" ${required ? 'required' : ''} placeholder="${placeholder}" ${dir ? `dir="${dir}"` : ''}>`
  return `<div class="field" data-field>
    <label class="field-label" for="${id}">${label} ${optionalMark ? `<span class="font-normal text-inkfaint">(${optionalMark})</span>` : req}</label>
    ${control}
    <p class="field-hint" data-hint>${hint || ''}</p>
  </div>`
}

function validators(T) {
  return {
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : T.form.invalidEmail),
    tel: (v) => (/^[0-9+\-\s()]{8,16}$/.test(toEnDigits(v).replace(/\s/g, '')) ? '' : T.form.invalidPhone),
    text: (v) => (v.trim().length >= 2 ? '' : T.form.required),
    textarea: (v) => (v.trim().length >= 10 ? '' : T.form.tooShort),
    select: (v) => (v ? '' : T.form.selectOption),
    number: (v) => (v && +toEnDigits(v) > 0 ? '' : T.form.required),
    date: (v) => (v ? '' : T.form.required),
  }
}

export function initForms({ T, lang } = {}) {
  if (!T) return
  const V = validators(T)

  const validateField = (field) => {
    const input = field.querySelector('.input')
    if (!input) return true
    const type = input.tagName === 'SELECT' ? 'select' : input.tagName === 'TEXTAREA' ? 'textarea' : (input.type === 'email' ? 'email' : input.type === 'tel' ? 'tel' : input.type === 'number' ? 'number' : input.type === 'date' ? 'date' : 'text')
    const rule = V[type] || V.text
    const required = input.hasAttribute('required')
    const value = input.value || ''
    let msg = ''
    if (!value.trim()) msg = required ? T.form.required : ''
    else msg = rule(value)
    const hint = field.querySelector('[data-hint]')
    input.classList.toggle('input-error', !!msg)
    input.setAttribute('aria-invalid', msg ? 'true' : 'false')
    if (hint) {
      hint.textContent = msg
      hint.classList.toggle('show', !!msg)
    }
    return !msg
  }

  document.querySelectorAll('form[data-form]').forEach((form) => {
    form.setAttribute('novalidate', '')
    form.querySelectorAll('.field[data-field] .input').forEach((input) => {
      input.addEventListener('blur', () => validateField(input.closest('.field')))
    })

    form.addEventListener('submit', (e) => {
      e.preventDefault()
      const fields = [...form.querySelectorAll('.field[data-field]')]
      const allValid = fields.map(validateField).every(Boolean)
      if (!allValid) {
        const firstError = form.querySelector('.input-error')
        firstError?.focus({ preventScroll: false })
        firstError?.scrollIntoView({ behavior: envSmooth(), block: 'center' })
        return
      }

      // Honest demo outcome — never a fabricated delivery confirmation.
      const wrap = form.closest('[data-form-scope]') || form.parentElement
      const notice = document.createElement('div')
      notice.className = 'demo-form-notice card relative overflow-hidden p-7 md:p-9'
      notice.setAttribute('data-reveal', 'fade')
      notice.innerHTML = `
        <div class="flex items-center gap-3">
          <span class="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-soft text-brand">${icon('check', { size: 20 })}</span>
          <div>
            <p class="font-extrabold text-ink">${T.form.demoTitle}</p>
            <p class="text-xs font-semibold text-inkfaint">${T.common.demoNote}</p>
          </div>
        </div>
        <p class="mt-4 text-sm-body text-inkmute">${T.form.demoBody}</p>
        <div class="mt-5 flex flex-wrap items-center gap-3">
          <a class="btn-primary btn-sm" href="tel:${company.contact.phoneRaw}">${icon('phone', { size: 14 })}<span>${T.form.demoAlt}</span></a>
          <a class="btn-outline btn-sm" href="mailto:${company.contact.email}">${icon('mail', { size: 14 })}<span>${company.contact.email}</span></a>
        </div>`
      form.classList.add('hidden')
      wrap.appendChild(notice)
      notice.scrollIntoView({ behavior: envSmooth(), block: 'center' })
    })
  })
}

function envSmooth() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
}
