// Shared sound names, mix levels, throttles, and accessible UI labels.

export const SOUND_STORAGE_KEY = 'portfolio-sound'
export const SOUND_MASTER_GAIN = 0.2

export const SOUND_NAMES = ['click', 'hover', 'toggle', 'open', 'close', 'loaded'] as const

export type SoundName = (typeof SOUND_NAMES)[number]

interface SoundDefinition {
  volume: number
  throttleMs: number
}

export const SOUND_DEFINITIONS: Record<SoundName, SoundDefinition> = {
  click: { volume: 0.55, throttleMs: 45 },
  hover: { volume: 0.18, throttleMs: 140 },
  toggle: { volume: 0.72, throttleMs: 120 },
  open: { volume: 0.62, throttleMs: 160 },
  close: { volume: 0.5, throttleMs: 160 },
  loaded: { volume: 0.76, throttleMs: 500 },
}

export const SOUND_LABELS = {
  enable: 'Enable sound effects',
  disable: 'Disable sound effects',
  on: 'Sound effects on',
  off: 'Sound effects off',
  unsupported: 'Sound effects unavailable',
} as const
