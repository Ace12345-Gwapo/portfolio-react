import { useState } from 'react'
import type { CSSProperties, PointerEvent } from 'react'
import type { Accent, OrbitIconClass } from '../data/portfolio'

export interface FloatingChipData {
  label: string
  position: OrbitIconClass
  accent: Accent
  tip: string
  /** Float loop length in seconds (4-7s). */
  duration: number
  /** Float loop delay in seconds. */
  delay: number
  /** Vertical travel in px (6-10px). */
  rise: number
  /** Horizontal drift in px for a slightly unique path. */
  drift: number
  /** Staggered entrance delay in ms. */
  enterDelay: number
}

interface FloatingChipProps {
  chip: FloatingChipData
}

/**
 * A theme-aware tech chip layered so the parallax, float loop, entrance pop and
 * hover/bounce transforms never fight over the same transform property.
 */
export default function FloatingChip({ chip }: FloatingChipProps) {
  const [bounced, setBounced] = useState(false)
  const style = {
    '--float-duration': `${chip.duration}s`,
    '--float-delay': `${chip.delay}s`,
    '--float-rise': `${chip.rise}px`,
    '--float-drift': `${chip.drift}px`,
    '--enter-delay': `${chip.enterDelay}ms`,
  } as CSSProperties

  const handlePointerUp = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== 'touch') return
    setBounced(true)
    window.setTimeout(() => setBounced(false), 420)
  }

  return (
    <div className={`float-chip float-chip-${chip.position}`} style={style}>
      <div className="float-chip-pop">
        <div className="float-chip-bob">
          <div className="float-chip-parallax">
            <button
              type="button"
              className={`float-chip-btn chip-${chip.accent}${bounced ? ' is-bounced' : ''}`}
              aria-label={chip.tip}
              onPointerUp={handlePointerUp}
            >
              <span className="float-chip-label">{chip.label}</span>
              <span className="float-chip-tip" aria-hidden="true">
                {chip.tip}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
