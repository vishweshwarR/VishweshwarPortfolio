import { useEffect, useRef, useState } from 'react'

export function useReveal<T extends HTMLElement>(threshold = 0.12) {
  const ref = useRef<T | null>(null)
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return true
    }
    return !('IntersectionObserver' in window)
  })

  useEffect(() => {
    if (isVisible) return

    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold, rootMargin: '0px 0px -36px 0px' },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [isVisible, threshold])

  return { ref, isVisible }
}
