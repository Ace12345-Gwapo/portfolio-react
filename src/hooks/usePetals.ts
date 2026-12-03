import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'

interface Petal {
  x: number
  y: number
  s: number
  rot: number
  vr: number
  vy: number
  sw: number
  ph: number
  a: number
  c: string
}

interface PetalState {
  canvas: HTMLCanvasElement
  ctx: CanvasRenderingContext2D
  w: number
  h: number
  petals: Petal[]
  t: number
}

const rnd = (a: number, b: number) => a + Math.random() * (b - a)
const dpr = () => Math.min(window.devicePixelRatio || 1, 1.5)

function makePetal(w: number, h: number): Petal {
  return {
    x: rnd(0, w),
    y: rnd(-h * 0.2, h),
    s: rnd(7, 15),
    rot: rnd(0, 6.28),
    vr: rnd(-1.2, 1.2),
    vy: rnd(28, 60),
    sw: rnd(0.5, 1.6),
    ph: rnd(0, 6.28),
    a: rnd(0.55, 0.9),
    c: Math.random() < 0.3 ? '255,205,222' : '255,176,205',
  }
}

function resizePetals(state: PetalState) {
  const scale = dpr()
  state.w = window.innerWidth
  state.h = window.innerHeight
  state.canvas.width = state.w * scale
  state.canvas.height = state.h * scale
  state.ctx.setTransform(scale, 0, 0, scale, 0, 0)
  state.petals = Array.from(
    { length: state.w < 700 ? 22 : 44 },
    () => makePetal(state.w, state.h),
  )
}

function stepPetals(state: PetalState, dt: number) {
  const t = state.t
  const wind = Math.sin(t * 0.35) * 28 + Math.sin(t * 0.9) * 10

  for (const petal of state.petals) {
    petal.y += petal.vy * dt
    petal.x += (wind + Math.sin(t * petal.sw + petal.ph) * 22) * dt
    petal.rot += petal.vr * dt

    if (petal.y > state.h + 20) {
      petal.y = -20
      petal.x = rnd(-50, state.w)
    }
    if (petal.x > state.w + 30) petal.x = -30
    if (petal.x < -40) petal.x = state.w + 30
  }
}

function drawPetals(state: PetalState) {
  const { ctx, w, h, petals, t } = state
  ctx.clearRect(0, 0, w, h)

  for (const petal of petals) {
    ctx.save()
    ctx.translate(petal.x, petal.y)
    ctx.rotate(petal.rot)
    ctx.scale(1, 0.55 + 0.45 * Math.abs(Math.sin(t * petal.sw + petal.ph)))
    ctx.fillStyle = `rgba(${petal.c},${petal.a})`

    const s = petal.s
    ctx.beginPath()
    ctx.moveTo(0, -s)
    ctx.bezierCurveTo(s * 0.95, -s * 0.6, s * 0.8, s * 0.6, 0, s)
    ctx.bezierCurveTo(-s * 0.8, s * 0.6, -s * 0.95, -s * 0.6, 0, -s)
    ctx.fill()
    ctx.restore()
  }
}

/** Sakura petal canvas. */
export function usePetals(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  paused: boolean,
  staticFrame: boolean,
) {
  const stateRef = useRef<PetalState | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const state: PetalState = {
      canvas,
      ctx,
      w: 0,
      h: 0,
      petals: [],
      t: 0,
    }
    stateRef.current = state
    resizePetals(state)
    drawPetals(state)

    const handleResize = () => {
      resizePetals(state)
      drawPetals(state)
    }

    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
      stateRef.current = null
      canvas.width = 1
      canvas.height = 1
    }
  }, [canvasRef])

  useEffect(() => {
    const state = stateRef.current
    if (!state) return

    if (staticFrame) {
      state.t = 0
      drawPetals(state)
      return
    }

    if (paused) return

    let frame = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0)
      last = now
      state.t += dt
      stepPetals(state, dt)
      drawPetals(state)
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [paused, staticFrame])
}
