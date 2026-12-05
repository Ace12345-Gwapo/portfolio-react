import type { OrbitIcon } from '../data/portfolio'

interface FloatingChipProps {
  chip: OrbitIcon
}

export default function FloatingChip({ chip }: FloatingChipProps) {
  return (
    <button
      type="button"
      className={`float-chip-btn chip-${chip.accent}`}
      aria-label={chip.tooltip}
    >
      <span className="float-chip-label" aria-hidden="true">
        {chip.label}
      </span>
      <span className="float-chip-tip" aria-hidden="true">
        {chip.tooltip}
      </span>
    </button>
  )
}
