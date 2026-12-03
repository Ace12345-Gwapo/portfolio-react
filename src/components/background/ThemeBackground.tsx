import { useEffect, useRef, useState } from 'react'
import { useBackgroundMotion } from '../../hooks/useBackgroundMotion'
import { SCENE_REGISTRY } from './sceneRegistry'
import { useSceneRotation } from './useSceneRotation'
import './background.css'

function SceneLayer({
  id,
  leaving,
  paused,
  staticFrame,
  motion,
}: {
  id: keyof typeof SCENE_REGISTRY
  leaving: boolean
  paused: boolean
  staticFrame: boolean
  motion: ReturnType<typeof useBackgroundMotion>
}) {
  const { Component, layerClass } = SCENE_REGISTRY[id]
  const [shown, setShown] = useState(leaving)
  const classes = ['scene-layer', layerClass, leaving ? 'is-leaving' : 'is-active']

  useEffect(() => {
    if (leaving) return
    const frame = requestAnimationFrame(() => setShown(true))
    return () => cancelAnimationFrame(frame)
  }, [leaving])

  if (shown && !leaving) classes.push('is-shown')

  return (
    <div className={classes.join(' ')} data-scene={id} aria-hidden="true">
      <Component paused={paused} staticFrame={staticFrame} motion={motion} />
    </div>
  )
}

/**
 * Fixed background stack: one active scene, plus the outgoing scene while the
 * 1.8s crossfade plays. Only those two canvases/layers are mounted at once.
 */
export default function ThemeBackground() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { current, previous, paused, staticFrame } = useSceneRotation()
  const motion = useBackgroundMotion(containerRef, paused)

  return (
    <div
      className="theme-bg"
      ref={containerRef}
      aria-hidden="true"
      data-static={staticFrame ? 'true' : undefined}
    >
      {previous && previous !== current && (
        <SceneLayer
          key={previous}
          id={previous}
          leaving
          paused={paused}
          staticFrame={staticFrame}
          motion={motion}
        />
      )}
      <SceneLayer
        key={current}
        id={current}
        leaving={false}
        paused={paused}
        staticFrame={staticFrame}
        motion={motion}
      />
    </div>
  )
}
