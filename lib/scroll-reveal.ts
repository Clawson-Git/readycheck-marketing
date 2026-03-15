export function initScrollReveal() {
  if (typeof window === 'undefined') return

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement
          const delay = el.dataset.revealDelay
          if (delay) {
            setTimeout(() => el.classList.add('revealed'), parseInt(delay))
          } else {
            el.classList.add('revealed')
          }
          observer.unobserve(el)
        }
      })
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  )

  document.querySelectorAll('[data-reveal]').forEach((el) => {
    observer.observe(el)
  })

  return () => observer.disconnect()
}
