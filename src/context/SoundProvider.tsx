import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import {
  SOUND_DEFINITIONS,
  SOUND_MASTER_GAIN,
  SOUND_STORAGE_KEY,
} from '../data/sound'
import type { SoundName } from '../data/sound'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { SoundContext } from './soundContext'

type AudioContextConstructor = new () => AudioContext

interface ConnectionNavigator extends Navigator {
  connection?: { saveData?: boolean }
}

interface ToneOptions {
  frequency: number
  endFrequency?: number
  duration: number
  delay?: number
  gain: number
  type?: OscillatorType
}

const INTERACTIVE_SELECTOR = 'a[href], button, [role="button"], [data-sound-hover]'

function getAudioContextConstructor(): AudioContextConstructor | null {
  if (typeof window === 'undefined') return null
  const audioWindow = window as unknown as {
    AudioContext?: AudioContextConstructor
    webkitAudioContext?: AudioContextConstructor
  }
  return audioWindow.AudioContext ?? audioWindow.webkitAudioContext ?? null
}

function prefersReducedMotion() {
  if (typeof window === 'undefined') return false
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return false
  }
}

function prefersSaveData() {
  if (typeof navigator === 'undefined') return false
  return (navigator as ConnectionNavigator).connection?.saveData === true
}

function readStoredPreference() {
  try {
    return window.localStorage.getItem(SOUND_STORAGE_KEY) === 'on'
  } catch {
    return false
  }
}

function writeStoredPreference(enabled: boolean) {
  try {
    window.localStorage.setItem(SOUND_STORAGE_KEY, enabled ? 'on' : 'off')
  } catch {
    // The setting still works for this page view when storage is blocked.
  }
}

function shouldStartEnabled() {
  if (!readStoredPreference()) return false
  if (prefersReducedMotion() || prefersSaveData()) return false
  return getAudioContextConstructor() !== null
}

function playTone(context: AudioContext, destination: AudioNode, options: ToneOptions) {
  const start = context.currentTime + (options.delay ?? 0)
  const oscillator = context.createOscillator()
  const envelope = context.createGain()
  const attack = Math.min(0.012, options.duration * 0.35)

  oscillator.type = options.type ?? 'sine'
  oscillator.frequency.setValueAtTime(options.frequency, start)
  if (options.endFrequency) {
    oscillator.frequency.exponentialRampToValueAtTime(
      options.endFrequency,
      start + options.duration,
    )
  }

  envelope.gain.setValueAtTime(0.0001, start)
  envelope.gain.exponentialRampToValueAtTime(
    Math.max(0.0001, options.gain),
    start + attack,
  )
  envelope.gain.exponentialRampToValueAtTime(0.0001, start + options.duration)

  oscillator.connect(envelope)
  envelope.connect(destination)
  oscillator.start(start)
  oscillator.stop(start + options.duration + 0.02)
  oscillator.addEventListener(
    'ended',
    () => {
      oscillator.disconnect()
      envelope.disconnect()
    },
    { once: true },
  )
}

function synthesize(context: AudioContext, master: AudioNode, name: SoundName) {
  const volume = SOUND_DEFINITIONS[name].volume

  switch (name) {
    case 'click':
      playTone(context, master, {
        frequency: 880,
        endFrequency: 620,
        duration: 0.06,
        gain: volume * 0.55,
        type: 'triangle',
      })
      playTone(context, master, {
        frequency: 1760,
        endFrequency: 1240,
        duration: 0.035,
        gain: volume * 0.14,
        type: 'sine',
      })
      break
    case 'hover':
      playTone(context, master, {
        frequency: 1240,
        endFrequency: 1040,
        duration: 0.032,
        gain: volume * 0.42,
        type: 'sine',
      })
      break
    case 'toggle':
      playTone(context, master, {
        frequency: 587.33,
        duration: 0.16,
        gain: volume * 0.28,
        type: 'triangle',
      })
      playTone(context, master, {
        frequency: 880,
        duration: 0.2,
        delay: 0.07,
        gain: volume * 0.22,
        type: 'sine',
      })
      break
    case 'open':
      playTone(context, master, {
        frequency: 320,
        endFrequency: 640,
        duration: 0.22,
        gain: volume * 0.36,
        type: 'sine',
      })
      playTone(context, master, {
        frequency: 640,
        endFrequency: 1280,
        duration: 0.2,
        delay: 0.02,
        gain: volume * 0.1,
        type: 'sine',
      })
      break
    case 'close':
      playTone(context, master, {
        frequency: 520,
        endFrequency: 260,
        duration: 0.17,
        gain: volume * 0.38,
        type: 'triangle',
      })
      break
    case 'loaded':
      playTone(context, master, {
        frequency: 523.25,
        duration: 0.48,
        gain: volume * 0.18,
        type: 'sine',
      })
      playTone(context, master, {
        frequency: 659.25,
        duration: 0.46,
        delay: 0.08,
        gain: volume * 0.15,
        type: 'sine',
      })
      playTone(context, master, {
        frequency: 783.99,
        duration: 0.5,
        delay: 0.16,
        gain: volume * 0.13,
        type: 'triangle',
      })
      break
  }
}

export default function SoundProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(shouldStartEnabled)
  const [supported] = useState(() => getAudioContextConstructor() !== null)
  const reduceMotion = usePrefersReducedMotion()
  const enabledRef = useRef(enabled)
  const audioRef = useRef<AudioContext | null>(null)
  const masterRef = useRef<GainNode | null>(null)
  const lastPlayedRef = useRef<Partial<Record<SoundName, number>>>({})
  const pendingLoadedRef = useRef(false)
  const manualChoiceRef = useRef(false)

  useEffect(() => {
    enabledRef.current = enabled

    if (!enabled) {
      pendingLoadedRef.current = false
      const context = audioRef.current
      if (context && context.state === 'running') {
        void context.suspend().catch(() => undefined)
      }
    }
  }, [enabled])

  useEffect(() => {
    if (!reduceMotion || manualChoiceRef.current || !enabledRef.current) return
    enabledRef.current = false
    setEnabled(false)
  }, [reduceMotion])

  const ensureAudio = useCallback(() => {
    if (!supported) return null

    if (!audioRef.current) {
      const AudioContextClass = getAudioContextConstructor()
      if (!AudioContextClass) return null

      try {
        const context = new AudioContextClass()
        const master = context.createGain()
        const filter = context.createBiquadFilter()

        master.gain.value = SOUND_MASTER_GAIN
        filter.type = 'lowpass'
        filter.frequency.value = 5200
        filter.Q.value = 0.4

        master.connect(filter)
        filter.connect(context.destination)
        audioRef.current = context
        masterRef.current = master
      } catch {
        return null
      }
    }

    return audioRef.current
  }, [supported])

  const play = useCallback(
    (name: SoundName) => {
      if (!enabledRef.current || document.hidden) return

      const definition = SOUND_DEFINITIONS[name]
      const now = performance.now()
      const lastPlayed = lastPlayedRef.current[name] ?? 0
      if (now - lastPlayed < definition.throttleMs) return

      const context = ensureAudio()
      const master = masterRef.current
      if (!context || !master) return

      lastPlayedRef.current[name] = now

      if (context.state === 'running') {
        synthesize(context, master, name)
        return
      }

      if (name === 'loaded') pendingLoadedRef.current = true

      void context
        .resume()
        .then(() => {
          if (!enabledRef.current || document.hidden || context.state !== 'running') return

          if (pendingLoadedRef.current) {
            pendingLoadedRef.current = false
            synthesize(context, master, 'loaded')
            return
          }

          if (name !== 'loaded') synthesize(context, master, name)
        })
        .catch(() => undefined)
    },
    [ensureAudio],
  )

  const toggleSound = useCallback(() => {
    const next = !enabledRef.current
    manualChoiceRef.current = true
    enabledRef.current = next
    setEnabled(next)
    writeStoredPreference(next)

    if (next) {
      play('toggle')
      return
    }

    const context = audioRef.current
    if (context && context.state === 'running') {
      void context.suspend().catch(() => undefined)
    }
  }, [play])

  useEffect(() => {
    if (!enabled) return

    const unlock = () => {
      const context = ensureAudio()
      if (!context) return

      if (context.state === 'running') {
        if (!pendingLoadedRef.current) return
        const master = masterRef.current
        pendingLoadedRef.current = false
        if (master) synthesize(context, master, 'loaded')
        return
      }

      void context
        .resume()
        .then(() => {
          if (!enabledRef.current || document.hidden || context.state !== 'running') return
          if (!pendingLoadedRef.current) return

          const master = masterRef.current
          pendingLoadedRef.current = false
          if (master) synthesize(context, master, 'loaded')
        })
        .catch(() => undefined)
    }

    window.addEventListener('pointerdown', unlock, { capture: true, passive: true })
    window.addEventListener('keydown', unlock, { capture: true })
    return () => {
      window.removeEventListener('pointerdown', unlock, { capture: true })
      window.removeEventListener('keydown', unlock, { capture: true })
    }
  }, [enabled, ensureAudio])

  useEffect(() => {
    const handleVisibility = () => {
      const context = audioRef.current
      if (!context) return

      if (document.hidden) {
        pendingLoadedRef.current = false
        void context.suspend().catch(() => undefined)
        return
      }

      if (enabledRef.current) {
        void context.resume().catch(() => undefined)
      }
    }

    document.addEventListener('visibilitychange', handleVisibility)
    return () => document.removeEventListener('visibilitychange', handleVisibility)
  }, [])

  useEffect(() => {
    if (!enabled) return

    const handleClick = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return

      const interactive = target.closest<HTMLElement>(INTERACTIVE_SELECTOR)
      if (!interactive) return
      if (interactive.closest('[data-sound-ignore]')) return
      if (interactive.matches(':disabled, [aria-disabled="true"]')) return

      play('click')
    }

    document.addEventListener('click', handleClick, true)
    return () => document.removeEventListener('click', handleClick, true)
  }, [enabled, play])

  useEffect(() => {
    if (!enabled) return

    let hasFinePointer = false
    try {
      hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    } catch {
      hasFinePointer = false
    }
    if (!hasFinePointer) return

    const handlePointerOver = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return

      const target = event.target
      if (!(target instanceof Element)) return

      const interactive = target.closest<HTMLElement>(INTERACTIVE_SELECTOR)
      if (!interactive) return

      const related = event.relatedTarget
      if (related instanceof Element && related.closest(INTERACTIVE_SELECTOR) === interactive) {
        return
      }
      if (interactive.matches(':disabled, [aria-disabled="true"]')) return

      play('hover')
    }

    document.addEventListener('pointerover', handlePointerOver, { passive: true })
    return () => document.removeEventListener('pointerover', handlePointerOver)
  }, [enabled, play])

  useEffect(
    () => () => {
      const context = audioRef.current
      if (context && context.state !== 'closed') {
        void context.close().catch(() => undefined)
      }
    },
    [],
  )

  const value = useMemo(
    () => ({ enabled, supported, play, toggleSound }),
    [enabled, supported, play, toggleSound],
  )

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
}
