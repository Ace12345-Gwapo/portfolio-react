import { useState } from 'react'
import type { SceneProps, SceneStyle } from '../../sceneTypes'

const CLOUDS = [
  { w: 300, t: 150, dl: -20, top: '9%', o: 0.9 },
  { w: 210, t: 110, dl: -70, top: '22%', o: 0.75 },
  { w: 380, t: 190, dl: -120, top: '38%', o: 0.8 },
  { w: 240, t: 130, dl: -40, top: '56%', o: 0.7 },
  { w: 330, t: 170, dl: -95, top: '70%', o: 0.85 },
  { w: 180, t: 100, dl: -10, top: '84%', o: 0.65 },
]
const SPARK_COLORS = ['#FF7AC8', '#B68CFF', '#FFD27A', '#7AE6E0', '#FFFFFF']

const rnd = (a: number, b: number) => a + Math.random() * (b - a)

function buildBubbles(small: boolean) {
  return Array.from({ length: small ? 9 : 16 }, () => {
    const size = rnd(10, 46)
    return {
      size,
      left: rnd(2, 96),
      t: rnd(22, 44),
      dl: -rnd(0, 40),
      sw: rnd(-60, 60),
    }
  })
}

function buildSparks(small: boolean) {
  return Array.from({ length: small ? 12 : 22 }, (_, i) => ({
    size: rnd(9, 22),
    color: SPARK_COLORS[i % SPARK_COLORS.length],
    left: rnd(2, 96),
    top: rnd(3, 92),
    t: rnd(3.5, 8),
    dl: -rnd(0, 8),
  }))
}

export default function SunriseScene({ staticFrame }: SceneProps) {
  const [items] = useState(() => {
    const small = window.innerWidth < 700
    return { bubbles: buildBubbles(small), sparks: buildSparks(small) }
  })

  return (
    <>
      <div className="bg-sky-base" />
      <div className="bg-par bg-sun" style={{ '--d': 0.4 } as SceneStyle}>
        <div className="bg-sun-rays" />
        <div className="bg-sun-glow" />
      </div>
      <div className="bg-rainbow" />
      <div className="bg-par bg-clouds" style={{ '--d': 0.7, inset: 0 } as SceneStyle}>
        {CLOUDS.map((cloud) => (
          <i
            key={cloud.top}
            className="bg-cloud"
            style={
              {
                '--w': `${cloud.w}px`,
                '--t': `${cloud.t}s`,
                '--dl': `${cloud.dl}s`,
                top: cloud.top,
                '--o': cloud.o,
              } as SceneStyle
            }
          />
        ))}
      </div>
      {!staticFrame && (
        <div className="bg-bubbles">
          {items.bubbles.map((bubble, i) => (
            <i
              key={`bubble-${i}`}
              className="bg-bubble"
              style={
                {
                  width: bubble.size,
                  height: bubble.size,
                  left: `${bubble.left}%`,
                  '--t': `${bubble.t}s`,
                  '--dl': `${bubble.dl}s`,
                  '--sw': `${bubble.sw}px`,
                } as SceneStyle
              }
            />
          ))}
        </div>
      )}
      <div className="bg-sparks">
        {items.sparks.map((spark, i) => (
          <i
            key={`spark-${i}`}
            className="bg-spark"
            style={
              {
                '--s': `${spark.size}px`,
                '--c': spark.color,
                left: `${spark.left}%`,
                top: `${spark.top}%`,
                '--t': `${spark.t}s`,
                '--dl': `${spark.dl}s`,
              } as SceneStyle
            }
          />
        ))}
      </div>
      <div className="bg-sky-wash" />
    </>
  )
}
