import { useRef } from 'react'
import { usePetals } from '../../../../hooks/usePetals'
import type { SceneProps, SceneStyle } from '../../sceneTypes'

export default function SakuraScene({ paused, staticFrame }: SceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  usePetals(canvasRef, paused, staticFrame)

  return (
    <>
      <div className="bg-sk-base" />
      <div className="bg-sk-moon" />
      <div className="bg-par bg-hillbox" style={{ '--d': 0.3, height: '46vh' } as SceneStyle}>
        <svg viewBox="0 0 1200 300" preserveAspectRatio="none">
          <path
            d="M0,150 Q160,70 330,120 T660,110 T980,130 T1200,90 L1200,300 L0,300 Z"
            fill="#E9DEF7"
          />
        </svg>
      </div>
      <div className="bg-mist" />
      <div className="bg-par bg-hillbox" style={{ '--d': 0.6, height: '34vh' } as SceneStyle}>
        <svg viewBox="0 0 1200 300" preserveAspectRatio="none">
          <path
            d="M0,120 Q200,40 400,100 T800,90 T1200,110 L1200,300 L0,300 Z"
            fill="#F6D7E8"
          />
        </svg>
      </div>
      <div className="bg-par bg-hillbox" style={{ '--d': 1, height: '22vh' } as SceneStyle}>
        <svg viewBox="0 0 1200 300" preserveAspectRatio="none">
          <path
            d="M0,110 Q250,30 520,95 T1200,70 L1200,300 L0,300 Z"
            fill="#FBC9DD"
          />
        </svg>
      </div>
      <canvas ref={canvasRef} className="bg-stars" />
    </>
  )
}
