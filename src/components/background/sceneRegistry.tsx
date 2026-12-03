import type { ComponentType } from 'react'
import type { SceneId } from './config'
import type { SceneProps } from './sceneTypes'
import GalaxyScene from './scenes/dark/GalaxyScene'
import AuroraScene from './scenes/dark/AuroraScene'
import SynthwaveScene from './scenes/dark/SynthwaveScene'
import CodeRainScene from './scenes/dark/CodeRainScene'
import OceanScene from './scenes/dark/OceanScene'
import SunriseScene from './scenes/light/SunriseScene'
import PastelScene from './scenes/light/PastelScene'
import WavesScene from './scenes/light/WavesScene'
import GardenScene from './scenes/light/GardenScene'
import SakuraScene from './scenes/light/SakuraScene'

interface SceneEntry {
  Component: ComponentType<SceneProps>
  layerClass: string
}

export const SCENE_REGISTRY: Record<SceneId, SceneEntry> = {
  galaxy: { Component: GalaxyScene, layerClass: 'bg-space' },
  aurora: { Component: AuroraScene, layerClass: 'bg-au' },
  synthwave: { Component: SynthwaveScene, layerClass: 'bg-sw' },
  coderain: { Component: CodeRainScene, layerClass: 'bg-cr' },
  ocean: { Component: OceanScene, layerClass: 'bg-oc' },
  sunrise: { Component: SunriseScene, layerClass: 'bg-lt-a' },
  pastel: { Component: PastelScene, layerClass: 'bg-lt-b' },
  waves: { Component: WavesScene, layerClass: 'bg-lt-c' },
  garden: { Component: GardenScene, layerClass: 'bg-lt-d' },
  sakura: { Component: SakuraScene, layerClass: 'bg-sk' },
}
