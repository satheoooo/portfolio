import { Player } from '@remotion/player'
import type { ComponentType } from 'react'

export default function DemoPlayer({ film, duration }: { film: ComponentType; duration: number }) {
  return (
    <Player
      component={film}
      durationInFrames={duration * 30}
      compositionWidth={1440}
      compositionHeight={810}
      fps={30}
      controls
      showPosterWhenUnplayed
      renderPoster={() => <span className="cs-demo-play" aria-hidden="true">▶</span>}
      style={{ width: '100%', borderRadius: 12, overflow: 'hidden' }}
    />
  )
}
