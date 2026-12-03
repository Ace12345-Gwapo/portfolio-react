import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'

const FONT_SIZE = 18
const CHARACTERS = '01{}<>/=;()$#&ABCDEFabcdef'.split('')
const COLORS = ['40,240,230', '255,70,170', '150,110,255']

interface RainColumn {
  y: number
  sp: number
  c: string
  on: boolean
}

interface CodeRainState {
  canvas: HTMLCanvasElement
  ctx: CanvasRenderingContext2D
  w: number
  h: number
  cols: RainColumn[]
  acc: number
}

const rnd = (a: number, b: number) => a + Math.random() * (b - a)
const dpr = () => Math.min(window.devicePixelRatio || 1, 1.5)

function resizeCodeRain(state: CodeRainState) {
  const scale = dpr()
  state.w = window.innerWidth
  state.h = window.innerHeight
  state.canvas.width = state.w * scale
  state.canvas.height = state.h * scale
  state.ctx.setTransform(scale, 0, 0, scale, 0, 0)
  state.ctx.clearRect(0, 0, state.w, state.h)
  state.cols = Array.from({ length: Math.ceil(state.w / FONT_SIZE) }, () => ({
    y: rnd(-state.h / FONT_SIZE, 0),
    sp: rnd(0.3, 0.8),
    c: COLORS[Math.floor(Math.random() * COLORS.length)],
    on: Math.random() < (state.w < 700 ? 0.5 : 0.7),
  }))
}

function stepCodeRain(state: CodeRainState, dt: number) {
  state.acc += dt
  if (state.acc < 0.05) return
  state.acc = 0

  const { ctx, w, h, cols } = state
  ctx.globalCompositeOperation = 'destination-out'
  ctx.fillStyle = 'rgba(0,0,0,.13)'
  ctx.fillRect(0, 0, w, h)
  ctx.globalCompositeOperation = 'source-over'
  ctx.font = `bold ${FONT_SIZE}px ui-monospace,Menlo,Consolas,monospace`

  cols.forEach((column, index) => {
    if (!column.on) return
    column.y += column.sp
    const x = index * FONT_SIZE
    const y = column.y * FONT_SIZE
    const glyph = CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)]

    ctx.fillStyle = `rgba(${column.c},.75)`
    ctx.fillText(glyph, x, y - FONT_SIZE)
    ctx.fillStyle = 'rgba(225,255,252,.95)'
    ctx.fillText(glyph, x, y)

    if (y > h && Math.random() > 0.975) {
      column.y = rnd(-12, 0)
      column.sp = rnd(0.3, 0.8)
    }
  })
}

function prefillCodeRain(state: CodeRainState, steps: number) {
  for (let i = 0; i < steps; i += 1) {
    state.acc = 1
    stepCodeRain(state, 0.06)
  }
}

/** Code rain canvas. Static mode pre-fills the trail instead of animating. */
export function useCodeRain(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  paused: boolean,
  staticFrame: boolean,
) {
  const stateRef = useRef<CodeRainState | null>(null)
  const prefilledRef = useRef(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const state: CodeRainState = {
      canvas,
      ctx,
      w: 0,
      h: 0,
      cols: [],
      acc: 0,
    }
    stateRef.current = state
    prefilledRef.current = false
    resizeCodeRain(state)

    const handleResize = () => resizeCodeRain(state)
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
      resizeCodeRain(state)
      prefillCodeRain(state, 140)
      prefilledRef.current = true
      return
    }

    if (paused) return

    if (!prefilledRef.current) {
      prefillCodeRain(state, 90)
      prefilledRef.current = true
    }

    let frame = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0)
      last = now
      stepCodeRain(state, dt)
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [paused, staticFrame])
}
