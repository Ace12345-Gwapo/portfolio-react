import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'
import type { BackgroundMotion } from './useBackgroundMotion'

export interface StarfieldOptions {
  max: number
  div: number
  size: number
  alpha: number
  flare: number
  shoot: string
}

interface Star {
  x: number
  y: number
  z: number
  r: number
  base: number
  ph: number
  sp: number
  c: string
  flare: boolean
}

interface ShootingStar {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  max: number
  len: number
}

interface StarfieldState {
  canvas: HTMLCanvasElement
  ctx: CanvasRenderingContext2D
  palette: readonly string[]
  options: StarfieldOptions
  w: number
  h: number
  stars: Star[]
  shoot: ShootingStar[]
  next: number
  t: number
}

const rnd = (a: number, b: number) => a + Math.random() * (b - a)
const dpr = () => Math.min(window.devicePixelRatio || 1, 1.5)

function resizeStarfield(state: StarfieldState) {
  const scale = dpr()
  state.w = window.innerWidth
  state.h = window.innerHeight
  state.canvas.width = state.w * scale
  state.canvas.height = state.h * scale
  state.ctx.setTransform(scale, 0, 0, scale, 0, 0)

  let count = Math.min(
    state.options.max,
    Math.round((state.w * state.h) / state.options.div),
  )
  if (state.w < 700) count = Math.round(count * 0.6)

  state.stars = Array.from({ length: count }, () => {
    const z = Math.random()
    return {
      x: Math.random() * state.w,
      y: Math.random() * state.h,
      z,
      r: (0.35 + z * 1.25) * state.options.size,
      base: (0.35 + z * 0.6) * state.options.alpha,
      ph: Math.random() * 6.28,
      sp: 0.6 + Math.random() * 1.8,
      c: state.palette[Math.floor(Math.random() * state.palette.length)],
      flare: z > state.options.flare,
    }
  })
}

function drawStarfield(state: StarfieldState, motion: BackgroundMotion) {
  const { ctx, w, h, t, stars, shoot, options } = state
  ctx.clearRect(0, 0, w, h)

  for (const s of stars) {
    let x = (s.x + t * (2 + s.z * 6) + motion.cx * s.z * 0.8) % w
    if (x < 0) x += w
    let y = (s.y - motion.sy * 0.04 * s.z + motion.cy * s.z * 0.8) % h
    if (y < 0) y += h

    const alpha = s.base * (0.65 + 0.35 * Math.sin(t * s.sp + s.ph))
    ctx.fillStyle = `rgba(${s.c},${alpha})`
    ctx.beginPath()
    ctx.arc(x, y, s.r, 0, 6.283)
    ctx.fill()

    if (s.flare) {
      const length = s.r * 7 * (0.6 + alpha * 0.6)
      ctx.strokeStyle = `rgba(${s.c},${alpha * 0.6})`
      ctx.lineWidth = 0.9
      ctx.beginPath()
      ctx.moveTo(x - length, y)
      ctx.lineTo(x + length, y)
      ctx.moveTo(x, y - length)
      ctx.lineTo(x, y + length)
      ctx.stroke()
    }
  }

  for (const m of shoot) {
    const progress = m.life / m.max
    const headX = m.x + m.vx * m.life
    const headY = m.y + m.vy * m.life
    const distance = Math.hypot(m.vx, m.vy)
    const tailX = headX - (m.vx / distance) * m.len
    const tailY = headY - (m.vy / distance) * m.len

    const gradient = ctx.createLinearGradient(tailX, tailY, headX, headY)
    gradient.addColorStop(0, `rgba(${options.shoot},0)`)
    gradient.addColorStop(1, `rgba(${options.shoot},${0.95 * (1 - progress * 0.5)})`)

    ctx.strokeStyle = gradient
    ctx.lineWidth = 1.7
    ctx.beginPath()
    ctx.moveTo(tailX, tailY)
    ctx.lineTo(headX, headY)
    ctx.stroke()

    ctx.fillStyle = `rgba(${options.shoot},${1 - progress})`
    ctx.beginPath()
    ctx.arc(headX, headY, 1.8, 0, 6.283)
    ctx.fill()
  }
}

function stepStarfield(state: StarfieldState, dt: number) {
  if (state.t > state.next) {
    state.next = state.t + 3.5 + Math.random() * 5
    state.shoot.push({
      x: rnd(state.w * 0.35, state.w * 1.05),
      y: rnd(-10, state.h * 0.45),
      vx: -rnd(520, 900),
      vy: rnd(260, 480),
      life: 0,
      max: rnd(0.8, 1.3),
      len: rnd(110, 190),
    })
  }

  for (const m of state.shoot) m.life += dt
  state.shoot = state.shoot.filter((m) => m.life < m.max)
}

/**
 * Canvas starfield used by galaxy, aurora, synthwave, and pastel galaxy.
 * The canvas is allocated while the scene is mounted and released on unmount.
 */
export function useStarfield(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  motionRef: RefObject<BackgroundMotion>,
  palette: readonly string[],
  options: StarfieldOptions,
  paused: boolean,
  staticFrame: boolean,
) {
  const stateRef = useRef<StarfieldState | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const state: StarfieldState = {
      canvas,
      ctx,
      palette,
      options,
      w: 0,
      h: 0,
      stars: [],
      shoot: [],
      next: 2,
      t: 0,
    }
    stateRef.current = state
    resizeStarfield(state)
    drawStarfield(state, motionRef.current)

    const handleResize = () => {
      resizeStarfield(state)
      drawStarfield(state, motionRef.current)
    }

    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
      stateRef.current = null
      canvas.width = 1
      canvas.height = 1
    }
  }, [canvasRef, motionRef, palette, options])

  useEffect(() => {
    const state = stateRef.current
    if (!state) return

    if (staticFrame) {
      state.t = 0
      state.shoot = []
      drawStarfield(state, motionRef.current)
      return
    }

    if (paused) return

    let frame = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0)
      last = now
      state.t += dt
      stepStarfield(state, dt)
      drawStarfield(state, motionRef.current)
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [motionRef, paused, staticFrame])
}
