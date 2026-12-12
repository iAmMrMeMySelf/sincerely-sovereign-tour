import { useEffect } from 'react'

/**
 * Scroll fade-and-rise (Dec 12 polish pass, Phase 3): one
 * IntersectionObserver watches every `.reveal` element in the current
 * view and adds `.revealed` as it enters the viewport. Re-runs when
 * the view changes so freshly mounted chambers animate too.
 * Pictures stay still — this is the page turning, not the art moving.
 */
export function useReveal(dep: unknown) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal:not(.revealed)'))
    if (els.length === 0) return
    if (typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('revealed'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            io.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [dep])
}
