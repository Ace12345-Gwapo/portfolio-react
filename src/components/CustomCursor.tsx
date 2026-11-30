import { useEffect, useRef, useState } from 'react'

const INTERACTIVE = 'a, button, input, textarea, select, [role="button"]'

type CursorMode = 'fine' | 'touch' | 'off'

function getCursorMode(): CursorMode {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'off'
  if (
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    window.matchMedia('(min-width: 768px)').matches
  ) {
    return 'fine'
  }
  return 'touch'
}

function isInteractiveTarget(target: EventTarget | null) {
  return target instanceof Element && Boolean(target.closest(INTERACTIVE))
}

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const [mode, setMode] = useState<CursorMode>(getCursorMode)

  useEffect(() => {
    const queries = [
      window.matchMedia('(prefers-reduced-motion: reduce)'),
      window.matchMedia('(hover: hover) and (pointer: fine)'),
      window.matchMedia('(min-width: 768px)'),
    ]
    const updateMode = () => setMode(getCursorMode())
    queries.forEach((query) => query.addEventListener('change', updateMode))
    return () => queries.forEach((query) => query.removeEventListener('change', updateMode))
  }, [])

  useEffect(() => {
    const root = cursorRef.current
    if (!root || mode === 'off') return

    root.classList.remove('is-touch', 'is-pressing', 'is-hovering', 'is-visible')

    if (mode === 'fine') {
      document.body.classList.add('has-custom-cursor')

      let targetX = -100
      let targetY = -100
      let ringX = targetX
      let ringY = targetY
      let rafId = 0

      const onMove = (event: PointerEvent) => {
        if (event.pointerType === 'touch') return
        targetX = event.clientX
        targetY = event.clientY
        root.classList.add('is-visible')
        if (dotRef.current) {
          dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`
        }
      }
      const onOver = (event: PointerEvent) => {
        if (isInteractiveTarget(event.target)) ringRef.current?.classList.add('is-hovering')
      }
      const onOut = (event: PointerEvent) => {
        if (isInteractiveTarget(event.target)) ringRef.current?.classList.remove('is-hovering')
      }
      const onLeave = () => root.classList.remove('is-visible')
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
        root.classList.remove('is-visible', 'is-hovering')
      }
    }

    root.classList.add('is-touch')
    let hideTimer = 0

    const place = (event: PointerEvent, pressing: boolean) => {
      const transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`
      if (dotRef.current) dotRef.current.style.transform = transform
      if (ringRef.current) ringRef.current.style.transform = transform
      root.classList.add('is-visible')
      root.classList.toggle('is-pressing', pressing)
      ringRef.current?.classList.toggle('is-hovering', isInteractiveTarget(event.target))
      window.clearTimeout(hideTimer)
    }
    const onPointerDown = (event: PointerEvent) => place(event, true)
    const onPointerMove = (event: PointerEvent) => {
      place(event, event.pointerType !== 'mouse' || event.buttons > 0)
    }
    const onRelease = () => {
      root.classList.remove('is-pressing')
      window.clearTimeout(hideTimer)
      hideTimer = window.setTimeout(() => root.classList.remove('is-visible'), 700)
    }
    const onLeave = () => root.classList.remove('is-visible')

    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerup', onRelease, { passive: true })
    window.addEventListener('pointercancel', onRelease, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    window.addEventListener('blur', onRelease)

    return () => {
      window.clearTimeout(hideTimer)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onRelease)
      window.removeEventListener('pointercancel', onRelease)
      document.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('blur', onRelease)
      root.classList.remove('is-touch', 'is-pressing', 'is-hovering', 'is-visible')
    }
  }, [mode])

  return (
    <div className="custom-cursor" ref={cursorRef} aria-hidden="true">
      <div className="cursor-ring" ref={ringRef} />
      <div className="cursor-dot" ref={dotRef} />
    </div>
  )
}
