import { onMounted, onUnmounted } from 'vue'

export function useScrollReveal(threshold = 0.1, rootMargin = '0px 0px -60px 0px') {
  let observer = null

  function init(rootEl) {
    const reveals = (rootEl || document).querySelectorAll('.reveal')
    if (!reveals.length) return

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold, rootMargin }
    )

    reveals.forEach((el) => observer.observe(el))
  }

  onMounted(() => {
    // Run after DOM is rendered
    requestAnimationFrame(() => init())
  })

  onUnmounted(() => {
    if (observer) observer.disconnect()
  })

  return { init }
}
