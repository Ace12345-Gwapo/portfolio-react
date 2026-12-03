import { useRef } from 'react'
import { useStarfield } from '../../../../hooks/useStarfield'
import spiral from '../../../../assets/galaxy-spiral.svg'
import type { SceneProps, SceneStyle } from '../../sceneTypes'

const PALETTE = [
  '255,255,255',
  '190,215,255',
  '255,232,205',
  '255,196,232',
  '200,255,246',
]
const OPTIONS = {
  max: 280,
  div: 6000,
  size: 1,
  alpha: 1,
  flare: 0.94,
  shoot: '255,255,255',
}

export default function GalaxyScene({ paused, staticFrame, motion }: SceneProps) {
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
                <radialGradient id="gSat" cx="34%" cy="30%" r="78%">
                  <stop offset="0" stopColor="#FFE6C0" />
                  <stop offset=".45" stopColor="#E9A56B" />
                  <stop offset="1" stopColor="#6B3A2A" />
                </radialGradient>
                <radialGradient id="gShade" cx="30%" cy="26%" r="85%">
                  <stop offset=".45" stopColor="#000" stopOpacity="0" />
                  <stop offset="1" stopColor="#0A0516" stopOpacity=".7" />
                </radialGradient>
                <linearGradient id="gRing" x1="0" x2="1">
                  <stop offset="0" stopColor="#F7D9B0" stopOpacity=".15" />
                  <stop offset=".5" stopColor="#FFE8C8" stopOpacity=".95" />
                  <stop offset="1" stopColor="#F7D9B0" stopOpacity=".15" />
                </linearGradient>
                <clipPath id="cFront">
                  <rect x="0" y="130" width="400" height="130" />
                </clipPath>
                <clipPath id="cSphere">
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
                  stroke="url(#gRing)"
                  strokeWidth="15"
                  opacity=".5"
                />
                <ellipse
                  cx="200"
                  cy="130"
                  rx="160"
                  ry="36"
                  fill="none"
                  stroke="url(#gRing)"
                  strokeWidth="6"
                  opacity=".4"
                />
                <circle cx="200" cy="130" r="78" fill="url(#gSat)" />
                <g clipPath="url(#cSphere)" opacity=".22">
                  <rect x="120" y="86" width="160" height="9" fill="#7A3E26" />
                  <rect x="120" y="110" width="160" height="14" fill="#FFF0D8" />
                  <rect x="120" y="140" width="160" height="10" fill="#7A3E26" />
                  <rect x="120" y="162" width="160" height="12" fill="#FFF0D8" />
                </g>
                <circle cx="200" cy="130" r="78" fill="url(#gShade)" />
                <g clipPath="url(#cFront)">
                  <ellipse
                    cx="200"
                    cy="130"
                    rx="186"
                    ry="42"
                    fill="none"
                    stroke="url(#gRing)"
                    strokeWidth="15"
                  />
                  <ellipse
                    cx="200"
                    cy="130"
                    rx="160"
                    ry="36"
                    fill="none"
                    stroke="url(#gRing)"
                    strokeWidth="6"
                    opacity=".8"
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
