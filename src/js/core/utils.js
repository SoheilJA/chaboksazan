/**
 * Shared utilities — DOM helpers, language/format helpers, environment flags.
 * Safe to import from Node (SSG) and browser.
 */

export const qs = (sel, root = document) => root.querySelector(sel)
export const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel))

export const clamp = (v, min, max) => Math.min(max, Math.max(min, v))

export const debounce = (fn, wait = 150) => {
  let t
  return (...args) => {
    clearTimeout(t)
    t = setTimeout(() => fn(...args), wait)
  }
}

/** Environment flags (browser only — safe defaults for SSG). */
export const env = {
  get reducedMotion() {
    return typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  },
  get isTouch() {
    return typeof matchMedia !== 'undefined' && matchMedia('(hover: none), (pointer: coarse)').matches
  },
  get isDesktop() {
    return typeof matchMedia !== 'undefined' && matchMedia('(min-width: 1024px)').matches
  },
  /** Animations are allowed: JS present, motion allowed, not a bot. */
  get motionOK() {
    if (typeof window === 'undefined') return false
    return !env.reducedMotion && !navigator.userAgent.match(/bot|crawl|spider|lighthouse|headless/i)
  },
}

const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']

/** Convert Latin digits to Persian digits. */
export function faDigits(value) {
  return String(value).replace(/\d/g, (d) => FA_DIGITS[+d])
}

/** Convert Persian/Arabic digits to Latin digits. */
export function toEnDigits(value) {
  return String(value)
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
}

/** Format a number with Persian digits and thousand separators (Persian style). */
export function faNumber(n) {
  const s = Number(n).toLocaleString('en-US').replace(/,/g, '٬')
  return faDigits(s)
}

/** Localize a digit string for the current language. */
export function locDigits(lang, value) {
  return lang === 'fa' ? faDigits(value) : String(value)
}

/** Escape HTML for safe interpolation of dynamic strings. */
export function esc(s = '') {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/** Build a URL query string, skipping empty values. */
export function query(params) {
  const q = Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== null && v !== '')
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
  return q.length ? `?${q.join('&')}` : ''
}

/** Current Jalali year as a string (approximation for the footer copyright). */
export function jalaliYear() {
  const g = new Date().getFullYear()
  return faDigits(g - 621)
}
