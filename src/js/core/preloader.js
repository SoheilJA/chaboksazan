export function runPreloader() {
  const intro = document.getElementById('preloader')
  if (!intro) return

  const dismiss = () => {
    document.documentElement.classList.remove('csa-intro')
    intro.remove()
  }
  if (!document.documentElement.classList.contains('csa-intro')) return dismiss()

  // The CSS animation may already have finished while the module loaded.
  Promise.allSettled(intro.getAnimations().map(animation => animation.finished)).then(dismiss)
}
