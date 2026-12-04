import { createContext } from 'react'
import type { SoundName } from '../data/sound'

export interface SoundContextValue {
  enabled: boolean
  supported: boolean
  play: (name: SoundName) => void
  toggleSound: () => void
}

export const SoundContext = createContext<SoundContextValue | null>(null)
