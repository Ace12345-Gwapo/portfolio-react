import { useRef } from 'react'
import { useStarfield } from '../../../../hooks/useStarfield'
import spiral from '../../../../assets/galaxy-spiral-light.svg'
import type { SceneProps, SceneStyle } from '../../sceneTypes'

const PALETTE = ['124,58,237', '236,72,153', '14,165,233', '245,158,11', '16,185,129']
const OPTIONS = {
  max: 150,
  div: 11000,
  size: 1.25,
  alpha: 0.85,
  flare: 0.88,
  shoot: '168,85,247',
}

export default function PastelScene({ paused, staticFrame, motion }: SceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useStarfield(canvasRef, motion, PALETTE, OPTIONS, paused, staticFrame)

  return (
    <>
      <div className="bg-nebula">
        <i className="bg-neb bg-n1" />
        <i className="bg-neb bg-n2" />
        <i className="bg-neb bg-n3" />
        <i className="bg-neb bg-n4" />
        <i className="bg-neb bg-n5" />
      </div>
      <div className="bg-par bg-galaxy" style={{ '--d': 0.3 } as SceneStyle}>
        <div className="bg-tilt">
          <div className="bg-spin">
            <img className="bg-spiral-svg" src={spiral} alt="" />
          </div>
        </div>
      </div>
      <canvas ref={canvasRef} className="bg-stars" />
      <div className="bg-planets">
        <div className="bg-par bg-pl-ring" style={{ '--d': 1.2 } as SceneStyle}>
          <div className="bg-float bg-f2">
            <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id="pSat" cx="34%" cy="30%" r="78%">
                  <stop offset="0" stopColor="#FFF1E4" />
                  <stop offset=".45" stopColor="#FFC2A8" />
                  <stop offset="1" stopColor="#B98AD8" />
                </radialGradient>
                <radialGradient id="pShade" cx="30%" cy="26%" r="85%">
                  <stop offset=".5" stopColor="#6B3FA0" stopOpacity="0" />
                  <stop offset="1" stopColor="#6B3FA0" stopOpacity=".38" />
                </radialGradient>
                <linearGradient id="pRing" x1="0" x2="1">
                  <stop offset="0" stopColor="#C9B2FF" stopOpacity=".25" />
                  <stop offset=".5" stopColor="#FFFFFF" stopOpacity=".95" />
                  <stop offset="1" stopColor="#FFB8DC" stopOpacity=".3" />
                </linearGradient>
                <clipPath id="pFront">
                  <rect x="0" y="130" width="400" height="130" />
                </clipPath>
                <clipPath id="pSphere">
                  <circle cx="200" cy="130" r="78" />
                </clipPath>
              </defs>
              <g transform="rotate(-16 200 130)">
                <ellipse
                  cx="200"
                  cy="130"
                  rx="186"
                  ry="42"
                  fill="none"
                  stroke="url(#pRing)"
                  strokeWidth="15"
                  opacity=".6"
                />
                <ellipse
                  cx="200"
                  cy="130"
                  rx="160"
                  ry="36"
                  fill="none"
                  stroke="url(#pRing)"
                  strokeWidth="6"
                  opacity=".5"
                />
                <circle cx="200" cy="130" r="78" fill="url(#pSat)" />
                <g clipPath="url(#pSphere)" opacity=".28">
                  <rect x="120" y="86" width="160" height="9" fill="#B98AD8" />
                  <rect x="120" y="110" width="160" height="14" fill="#fff" />
                  <rect x="120" y="140" width="160" height="10" fill="#B98AD8" />
                  <rect x="120" y="162" width="160" height="12" fill="#fff" />
                </g>
                <circle cx="200" cy="130" r="78" fill="url(#pShade)" />
                <g clipPath="url(#pFront)">
                  <ellipse
                    cx="200"
                    cy="130"
                    rx="186"
                    ry="42"
                    fill="none"
                    stroke="url(#pRing)"
                    strokeWidth="15"
                  />
                  <ellipse
                    cx="200"
                    cy="130"
                    rx="160"
                    ry="36"
                    fill="none"
                    stroke="url(#pRing)"
                    strokeWidth="6"
                    opacity=".85"
                  />
                </g>
              </g>
            </svg>
          </div>
        </div>
        <div className="bg-par bg-pl-gas" style={{ '--d': 0.8 } as SceneStyle}>
          <div className="bg-float bg-f3">
            <div className="bg-gas" />
          </div>
        </div>
        <div className="bg-par bg-pl-teal" style={{ '--d': 0.9 } as SceneStyle}>
          <div className="bg-float bg-f4">
            <div className="bg-teal" />
            <div className="bg-orbit">
              <i className="bg-moon" />
            </div>
          </div>
        </div>
        <div className="bg-par bg-pl-red" style={{ '--d': 0.6 } as SceneStyle}>
          <div className="bg-float bg-f1">
            <div className="bg-red" />
          </div>
        </div>
      </div>
      <div className="bg-vignette" />
    </>
  )
}
