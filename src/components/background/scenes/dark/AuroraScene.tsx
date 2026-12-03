import { useRef } from 'react'
import { useStarfield } from '../../../../hooks/useStarfield'
import type { SceneProps } from '../../sceneTypes'

const PALETTE = ['255,255,255', '190,255,230', '200,210,255']
const OPTIONS = {
  max: 170,
  div: 9000,
  size: 1,
  alpha: 1,
  flare: 0.96,
  shoot: '200,255,230',
}

export default function AuroraScene({ paused, staticFrame, motion }: SceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useStarfield(canvasRef, motion, PALETTE, OPTIONS, paused, staticFrame)

  return (
    <>
      <canvas ref={canvasRef} className="bg-stars" />
      <div className="bg-au-wrap">
        <i className="bg-cur bg-c1" />
        <i className="bg-cur bg-c2" />
        <i className="bg-cur bg-c3" />
        <i className="bg-cur bg-c4" />
        <i className="bg-cur bg-c5" />
      </div>
      <div className="bg-au-lake" />
      <svg className="bg-mtn" viewBox="0 0 1000 260" preserveAspectRatio="none">
        <path
          d="M0,260 L0,170 L70,120 L120,150 L200,70 L270,140 L340,95 L430,165 L520,60 L600,150 L690,100 L760,160 L850,90 L930,150 L1000,110 L1000,260 Z"
          fill="#050A14"
        />
        <path
          d="M0,260 L0,215 L90,175 L170,210 L260,165 L360,215 L470,170 L560,220 L660,180 L760,225 L860,185 L1000,230 L1000,260 Z"
          fill="#02060D"
        />
      </svg>
    </>
  )
}
