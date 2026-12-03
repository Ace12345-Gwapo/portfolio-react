import type { SceneProps, SceneStyle } from '../../sceneTypes'

export default function WavesScene(_props: SceneProps) {
  return (
    <>
      <div className="bg-aur">
        <i className="bg-rib bg-r1" />
        <i className="bg-rib bg-r2" />
        <i className="bg-rib bg-r3" />
        <i className="bg-rib bg-r4" />
      </div>
      <div className="bg-par" style={{ '--d': 0.9, inset: 0 } as SceneStyle}>
        <i className="bg-orb bg-o1 bg-float bg-f2" />
        <i className="bg-orb bg-o2 bg-float bg-f3" />
        <i className="bg-orb bg-o3 bg-float bg-f4" />
        <i className="bg-orb bg-o4 bg-float bg-f1" />
        <i className="bg-orb bg-o5 bg-float bg-f2" />
      </div>
      <i className="bg-beam" />
      <div className="bg-grain" />
    </>
  )
}
