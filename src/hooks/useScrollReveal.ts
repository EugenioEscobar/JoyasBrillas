// ─────────────────────────────────────────────────────────────
//  useScrollReveal — aplica clase 'visible' cuando el elemento
//  entra en el viewport, disparando la animación CSS.
//
//  Uso:
//    const ref = useScrollReveal<HTMLDivElement>()
//    <div ref={ref} className="reveal"> ... </div>
// ─────────────────────────────────────────────────────────────

import { useEffect, useRef } from 'react'

export const useScrollReveal = <T extends HTMLElement>() => {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.12 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return ref
}
