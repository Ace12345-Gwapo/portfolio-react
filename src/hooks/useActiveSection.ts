import { useEffect, useState } from 'react'

const SECTION_IDS = ['home', 'build', 'skills', 'projects', 'contact'] as const

// A narrow viewport band keeps one section "active" while the page scrolls.
export function useActiveSection() {
  const [activeId, setActiveId] = useState<string>(SECTION_IDS[0])

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (node): node is HTMLElement => node !== null,
    )
    if (!sections.length || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting)
        if (current) setActiveId(current.target.id)
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return activeId
}
