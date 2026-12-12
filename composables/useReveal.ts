import { onMounted, onBeforeUnmount } from 'vue'

export const useReveal = () => {
  let observer: IntersectionObserver | null = null

  const initReveal = () => {
    if (!import.meta.client) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const elements = document.querySelectorAll<HTMLElement>('.reveal-item')

    if (prefersReduced) {
      elements.forEach((el) => el.classList.add('is-visible'))
      return
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer?.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    )

    elements.forEach((el) => observer?.observe(el))
  }

  onMounted(() => {
    requestAnimationFrame(() => initReveal())
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    observer = null
  })

  return {
    refreshReveal: initReveal,
  }
}
