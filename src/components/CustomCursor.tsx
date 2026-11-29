import { useEffect, useRef } from 'react'

const INTERACTIVE = 'a, button, input, textarea, select, [role="button"]'

// Pointer-driven ring and dot; rendered only for fine pointers on wider screens.
export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const wideScreen = window.matchMedia('(min-width: 768px)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || !wideScreen || reducedMotion) return

    document.body.classList.add('has-custom-cursor')

    let targetX = -100
    let targetY = -100
    let ringX = targetX
    let ringY = targetY
    let rafId = 0

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX
      targetY = event.clientY
      cursorRef.current?.classList.add('is-visible')
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`
      }
    }
    const onOver = (event: PointerEvent) => {
      const target = event.target
      if (target instanceof Element && target.closest(INTERACTIVE)) {
        ringRef.current?.classList.add('is-hovering')
      }
    }
    const onOut = (event: PointerEvent) => {
      const target = event.target
      if (target instanceof Element && target.closest(INTERACTIVE)) {
        ringRef.current?.classList.remove('is-hovering')
      }
    }
    const onLeave = () => cursorRef.current?.classList.remove('is-visible')
    const animate = () => {
      ringX += (targetX - ringX) * 0.2
      ringY += (targetY - ringY) * 0.2
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      }
      rafId = requestAnimationFrame(animate)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver)
    document.addEventListener('pointerout', onOut)
    document.addEventListener('pointerleave', onLeave)
    window.addEventListener('blur', onLeave)
    rafId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.removeEventListener('pointerout', onOut)
      document.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('blur', onLeave)
      document.body.classList.remove('has-custom-cursor')
    }
  }, [])

  return (
    <div className="custom-cursor" ref={cursorRef} aria-hidden="true">
      <div className="cursor-ring" ref={ringRef} />
      <div className="cursor-dot" ref={dotRef} />
    </div>
  )
}
