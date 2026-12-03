import { useRef } from 'react'
import { useStarfield } from '../../../../hooks/useStarfield'
import type { SceneProps } from '../../sceneTypes'

const PALETTE = ['255,255,255', '255,170,220', '150,230,255']
const OPTIONS = {
  max: 140,
  div: 9000,
  size: 1,
  alpha: 1,
  flare: 0.95,
  shoot: '255,180,230',
}

export default function SynthwaveScene({ paused, staticFrame, motion }: SceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useStarfield(canvasRef, motion, PALETTE, OPTIONS, paused, staticFrame)

  return (
    <>
      <canvas ref={canvasRef} className="bg-stars" />
      <div className="bg-sw-sunwrap">
        <div className="bg-sw-sun" />
      </div>
      <svg className="bg-sw-city" viewBox="0 0 1000 100" preserveAspectRatio="none">
        <path
          d="M0,100 L0,60 L40,60 L40,30 L70,30 L70,70 L110,70 L110,20 L140,20 L140,50 L190,50 L190,80 L240,80 L240,40 L280,40 L280,65 L330,65 L330,25 L360,25 L360,55 L420,55 L420,75 L470,75 L470,35 L510,35 L510,60 L560,60 L560,15 L590,15 L590,50 L640,50 L640,80 L700,80 L700,45 L740,45 L740,65 L800,65 L800,30 L840,30 L840,55 L900,55 L900,70 L950,70 L950,40 L1000,40 L1000,100 Z"
          fill="#1A0838"
        />
      </svg>
      <div className="bg-sw-hor" />
      <div className="bg-sw-floor">
        <div className="bg-sw-grid" />
      </div>
    </>
  )
}
