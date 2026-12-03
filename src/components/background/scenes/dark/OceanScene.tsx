import { useState } from 'react'
import type { SceneProps, SceneStyle } from '../../sceneTypes'

const rnd = (a: number, b: number) => a + Math.random() * (b - a)
const ORB_COLORS = [
  'rgba(120,240,255,.9)',
  'rgba(255,130,210,.85)',
  'rgba(170,140,255,.85)',
  'rgba(150,255,200,.8)',
]
const RAYS = [
  { left: '6vw', t: 11, dl: -2 },
  { left: '22vw', t: 14, dl: -6 },
  { left: '40vw', t: 12, dl: -4 },
  { left: '58vw', t: 15, dl: -9 },
  { left: '74vw', t: 13, dl: -1 },
  { left: '88vw', t: 16, dl: -7 },
]

function buildOrbs(small: boolean) {
  return Array.from({ length: small ? 12 : 24 }, (_, i) => {
    const size = rnd(6, 40)
    return {
      size,
      left: rnd(2, 96),
      color: ORB_COLORS[i % ORB_COLORS.length],
      t: rnd(24, 50),
      dl: -rnd(0, 45),
      sw: rnd(-70, 70),
    }
  })
}

function buildJelly(small: boolean) {
  return Array.from({ length: small ? 3 : 5 }, (_, i) => ({
    width: rnd(54, 96),
    left: rnd(6, 90),
    color: ORB_COLORS[(i + 1) % ORB_COLORS.length],
    t: rnd(38, 62),
    dl: -rnd(0, 55),
    sw: rnd(-80, 80),
  }))
}

export default function OceanScene({ staticFrame }: SceneProps) {
  const [items] = useState(() => {
    const small = window.innerWidth < 700
    return { orbs: buildOrbs(small), jelly: buildJelly(small) }
  })

  return (
    <>
      {RAYS.map((ray) => (
        <i
          key={ray.left}
          className="bg-ray"
          style={{ left: ray.left, '--t': `${ray.t}s`, '--dl': `${ray.dl}s` } as SceneStyle}
        />
      ))}
      <div className="bg-ocean-items">
        {!staticFrame &&
          items.orbs.map((orb, i) => (
            <i
              key={`orb-${i}`}
              className="bg-orb2"
              style={
                {
                  width: orb.size,
                  height: orb.size,
                  left: `${orb.left}%`,
                  '--c': orb.color,
                  '--t': `${orb.t}s`,
                  '--dl': `${orb.dl}s`,
                  '--sw': `${orb.sw}px`,
                } as SceneStyle
              }
            />
          ))}
        {!staticFrame &&
          items.jelly.map((jelly, i) => (
            <div
              key={`jelly-${i}`}
              className="bg-jelly"
              style={
                {
                  '--w': `${jelly.width}px`,
                  left: `${jelly.left}%`,
                  '--c': jelly.color,
                  '--t': `${jelly.t}s`,
                  '--dl': `${jelly.dl}s`,
                  '--sw': `${jelly.sw}px`,
                } as SceneStyle
              }
            >
              <i />
              <b />
            </div>
          ))}
      </div>
      <div className="bg-oc-floor" />
      <div className="bg-vignette" />
    </>
  )
}
