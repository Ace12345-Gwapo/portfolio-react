import { useRef } from 'react'
import type { PointerEvent } from 'react'
import { useReducedMotion } from 'motion/react'

export function useTilt<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const reduceMotion = useReducedMotion()

  const onPointerMove = (event: PointerEvent<T>) => {
    const element = ref.current
    if (!element || reduceMotion || event.pointerType !== 'mouse') return

    const rect = element.getBoundingClientRect()
    if (!rect.width || !rect.height) return

    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height

    element.style.setProperty('--spot-x', `${x * 100}%`)
    element.style.setProperty('--spot-y', `${y * 100}%`)
    element.style.setProperty('--tilt-x', `${(0.5 - y) * 5}deg`)
    element.style.setProperty('--tilt-y', `${(x - 0.5) * 5}deg`)
  }

  const onPointerLeave = () => {
    const element = ref.current
    if (!element) return

    element.style.setProperty('--spot-x', '50%')
    element.style.setProperty('--spot-y', '50%')
    element.style.setProperty('--tilt-x', '0deg')
    element.style.setProperty('--tilt-y', '0deg')
  }

  return { ref, onPointerMove, onPointerLeave, reduceMotion }
}
