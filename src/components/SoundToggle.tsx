import { Volume2, VolumeX } from 'lucide-react'
import { SOUND_LABELS } from '../data/sound'
import { useSound } from '../hooks/useSound'

export default function SoundToggle() {
  const { enabled, supported, toggleSound } = useSound()
  const label = !supported
    ? SOUND_LABELS.unsupported
    : enabled
      ? SOUND_LABELS.disable
      : SOUND_LABELS.enable

  return (
    <button
      type="button"
      className={`sound-toggle${enabled ? ' is-on' : ''}`}
      aria-label={label}
      aria-pressed={enabled}
      title={label}
      onClick={toggleSound}
      disabled={!supported}
      data-sound-ignore
    >
      {enabled ? (
        <Volume2 size={19} aria-hidden="true" />
      ) : (
        <VolumeX size={19} aria-hidden="true" />
      )}
    </button>
  )
}
