import { useContext } from 'react'
import { SoundContext } from '../context/soundContext'
import type { SoundContextValue } from '../context/soundContext'

export type { SoundName } from '../data/sound'

// Shared sound controls for the navbar toggle and one-off UI cues.
export function useSound(): SoundContextValue {
  const context = useContext(SoundContext)
  if (!context) throw new Error('useSound must be used inside SoundProvider')
  return context
}
