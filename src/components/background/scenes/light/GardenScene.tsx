import { useState } from 'react'
import type { SceneProps, SceneStyle } from '../../sceneTypes'

const GLYPHS = ['</>', '{ }', '( )', '=>', '[ ]', '#', '&&', '01', 'fn', 'git', 'npm', 'html', 'css', 'js', ';', '!=']
const GLYPH_COLORS = ['#7C5CFF', '#FF5CAA', '#18BBC6', '#7DBB1F', '#7C5CFF']
const PINGS = [
  { color: '#FF5CAA', t: 6, dl: -1, left: '14%', top: '30%' },
  { color: '#7C5CFF', t: 7, dl: -3, left: '82%', top: '22%' },
  { color: '#28DCE6', t: 8, dl: -5, left: '72%', top: '74%' },
  { color: '#9BD93A', t: 6.5, dl: -2, left: '20%', top: '78%' },
]

const rnd = (a: number, b: number) => a + Math.random() * (b - a)

function buildGlyphs(small: boolean) {
  return Array.from({ length: small ? 14 : 28 }, (_, i) => ({
    text: GLYPHS[i % GLYPHS.length],
    left: rnd(2, 96),
    size: rnd(14, 34),
    color: GLYPH_COLORS[i % GLYPH_COLORS.length],
    opacity: rnd(0.22, 0.45),
    t: rnd(26, 54),
    dl: -rnd(0, 50),
    sw: rnd(-50, 50),
    r0: rnd(-12, 12),
    r1: rnd(-35, 35),
  }))
}

export default function GardenScene(_props: SceneProps) {
  const [glyphs] = useState(() => buildGlyphs(window.innerWidth < 700))

  return (
    <>
      <i className="bg-db bg-d1" />
      <i className="bg-db bg-d2" />
      <i className="bg-db bg-d3" />
      <i className="bg-db bg-d4" />
      <div className="bg-gridp" />
      <div className="bg-glyphs">
        {glyphs.map((glyph, i) => (
          <span
            key={`glyph-${i}`}
            className="bg-glyph"
            style={
              {
                left: `${glyph.left}%`,
                fontSize: glyph.size,
                '--c': glyph.color,
                '--o': glyph.opacity.toFixed(2),
                '--t': `${glyph.t}s`,
                '--dl': `${glyph.dl}s`,
                '--sw': `${glyph.sw}px`,
                '--r0': `${glyph.r0}deg`,
                '--r1': `${glyph.r1}deg`,
              } as SceneStyle
            }
          >
            {glyph.text}
          </span>
        ))}
      </div>
      {PINGS.map((ping) => (
        <i
          key={ping.left}
          className="bg-ping"
          style={
            {
              '--c': ping.color,
              '--t': `${ping.t}s`,
              '--dl': `${ping.dl}s`,
              left: ping.left,
              top: ping.top,
            } as SceneStyle
          }
        />
      ))}
      <i className="bg-caret" style={{ left: '6%', top: '56%' }} />
      <i className="bg-caret" style={{ right: '6%', top: '40%', animationDelay: '-.5s' }} />
    </>
  )
}
