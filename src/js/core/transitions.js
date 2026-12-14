import { env } from './utils.js'

export function initTransitions() {
  const curtain = document.getElementById('transition-curtain')
  if (!curtain) return

  let resetTimer
  const reset = () => {
    clearTimeout(resetTimer)
    document.documentElement.classList.remove('csa-cover')
    curtain.classList.remove('is-leaving')
    try { sessionStorage.removeItem('csa-nav') } catch { /* storage unavailable */ }
  }

  window.addEventListener('pageshow', (event) => {
    if (event.persisted) reset()
  })

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || env.reducedMotion) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const link = event.target.closest('a[href]:not([download]):not([data-no-transition])')
    if (!link || (link.target && link.target !== '_self')) return
    const href = link.getAttribute('href')
    if (!href || href.startsWith('#')) return
    const url = new URL(href, document.baseURI)
    if (url.origin !== location.origin || !/^https?:$/.test(url.protocol)) return
    if (url.pathname === location.pathname && url.search === location.search && url.hash) return

    event.preventDefault()
    if (curtain.classList.contains('is-leaving')) return
    document.documentElement.classList.remove('csa-cover')
    curtain.classList.add('is-leaving')
    resetTimer = setTimeout(() => {
      try { sessionStorage.setItem('csa-nav', '1') } catch { /* storage unavailable */ }
      location.assign(url.href)
      // Recover if navigation is cancelled or the response is a download.
      resetTimer = setTimeout(reset, 2200)
    }, 240)
  }, { capture: true })
}
