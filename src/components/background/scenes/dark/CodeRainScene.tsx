import { useRef } from 'react'
import { useCodeRain } from '../../../../hooks/useCodeRain'
import type { SceneProps } from '../../sceneTypes'

export default function CodeRainScene({ paused, staticFrame }: SceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useCodeRain(canvasRef, paused, staticFrame)

  return (
    <>
      <i className="bg-db bg-cr1" />
      <i className="bg-db bg-cr2" />
      <div className="bg-crgrid" />
      <canvas ref={canvasRef} className="bg-stars" />
      <i className="bg-scan" />
      <div className="bg-vignette" />
    </>
  )
}
