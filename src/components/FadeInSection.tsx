import type { ReactNode } from 'react'
import { useFadeInOnScroll } from '../hooks/useFadeInOnScroll'

interface FadeInSectionProps {
  id: string
  className?: string
  children: ReactNode
}

// Keeps each section's original markup while adding the reveal behaviour.
export default function FadeInSection({ id, className = '', children }: FadeInSectionProps) {
  const { ref, isVisible } = useFadeInOnScroll<HTMLElement>()
  const classes = [className, 'fade-section', isVisible ? 'is-visible' : ''].filter(Boolean).join(' ')

  return (
    <section ref={ref} id={id} className={classes}>
      {children}
    </section>
  )
}
