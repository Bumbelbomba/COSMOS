import { useEffect, useState } from 'react'

/**
 * Tracks which atlas section currently crosses the middle of the viewport.
 * Falls back gracefully when IntersectionObserver is unavailable.
 */
export function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState(ids[0] ?? '')

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const visible = new Map<string, boolean>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible.set(entry.target.id, entry.isIntersecting)
        }
        const current = ids.find((id) => visible.get(id))
        if (current) setActive(current)
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    )

    for (const id of ids) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }

    return () => observer.disconnect()
  }, [ids])

  return active
}
