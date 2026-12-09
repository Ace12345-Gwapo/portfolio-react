import { useEffect } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'
import { useSaveData } from './useSaveData'

const MAX_OFFSET = 5

/**
 * Adds a subtle magnetic pull to `.btn` elements using delegated pointer events,
 * so buttons rendered later (modals, menus) pick it up automatically.
 */
export function useMagneticButtons() {
  const reduceMotion = usePrefersReducedMotion()
  const saveData = useSaveData()

  useEffect(() => {
    if (reduceMotion || saveData) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 768px)').matches) {
      return
    }

    const reset = (button: HTMLElement) => {
      button.style.setProperty('--magnet-x', '0px')
      button.style.setProperty('--magnet-y', '0px')
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const target = event.target
      if (!(target instanceof Element)) return

      const button = target.closest<HTMLElement>('.btn')
      if (!button || button.matches(':disabled')) return

      const rect = button.getBoundingClientRect()
      if (!rect.width || !rect.height) return

      const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
      const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height))
      button.style.setProperty('--magnet-x', `${((x - 0.5) * MAX_OFFSET * 2).toFixed(2)}px`)
      button.style.setProperty('--magnet-y', `${((y - 0.5) * MAX_OFFSET).toFixed(2)}px`)
    }

    const handlePointerOut = (event: PointerEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return

      const button = target.closest<HTMLElement>('.btn')
      if (!button) return

      const related = event.relatedTarget
      if (related instanceof Node && button.contains(related)) return
      reset(button)
    }

    document.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('pointerout', handlePointerOut, { passive: true })

    return () => {
      document.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerout', handlePointerOut)
    }
  }, [reduceMotion, saveData])
}
