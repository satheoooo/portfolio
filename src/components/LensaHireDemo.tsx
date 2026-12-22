import { Player } from '@remotion/player'
import { AbsoluteFill, Easing, Img, interpolate, Series, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'

const fps = 30
type View = [left: number, top: number, width: number]
type Shot = {
  screen: string
  role: string
  title: string
  seconds: number
  from: View
  to: View
  click?: [x: number, y: number]
}

// Camera and pointer coordinates follow the 1440px-wide prototype frames.
const shots: Shot[] = [
  {
    screen: 'home', role: 'Applicant', title: 'Search for a design job', seconds: 4,
    from: [0, 0, 1440], to: [120, 102, 1200], click: [352, 318],
  },
  {
    screen: 'search', role: 'Applicant', title: 'Find a full-time role in Jakarta', seconds: 4,
    from: [120, 102, 1200], to: [122, 560, 1020], click: [405, 804],
  },
  {
    screen: 'detail', role: 'Applicant', title: 'Check the role and requirements', seconds: 6,
    from: [122, 123, 1196], to: [122, 897, 1196], click: [742, 1410],
  },
  {
    screen: 'apply', role: 'Applicant', title: 'Attach a saved résumé', seconds: 4,
    from: [120, 186, 1200], to: [134, 500, 816],
  },
  {
    screen: 'done', role: 'Applicant', title: 'Application submitted', seconds: 3,
    from: [0, 140, 1440], to: [46, 150, 1348],
  },
  {
    screen: 'dashboard', role: 'Company', title: 'Open the hiring dashboard', seconds: 4,
    from: [0, 0, 1440], to: [124, 273, 936], click: [539, 556],
  },
  {
    screen: 'jobs', role: 'Company', title: 'Choose the UI/UX opening', seconds: 4,
    from: [118, 120, 1204], to: [118, 376, 1204], click: [1166, 626],
  },
  {
    screen: 'review', role: 'Company', title: 'Review applications by status', seconds: 4,
    from: [118, 153, 1204], to: [130, 334, 930], click: [507, 497],
  },
  {
    screen: 'shortlist', role: 'Company', title: 'See who’s waiting for review', seconds: 3,
    from: [130, 334, 930], to: [130, 391, 1180],
  },
  {
    screen: 'adminjobs', role: 'Admin', title: 'Monitor open positions', seconds: 3,
    from: [0, 0, 1440], to: [0, 0, 968], click: [138, 274],
  },
  {
    screen: 'admin', role: 'Admin', title: 'Browse direct applications', seconds: 3,
    from: [0, 0, 968], to: [186, 0, 780], click: [577, 263],
  },
  {
    screen: 'recommended', role: 'Admin', title: 'See recommended candidates', seconds: 3,
    from: [186, 0, 780], to: [26, 24, 1390],
  },
  {
    screen: 'status', role: 'Applicant', title: 'Track your application status', seconds: 3,
    from: [118, 116, 1204], to: [120, 201, 924],
  },
]

function Screen({ shot }: { shot: Shot }) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const end = shot.seconds * fps
  const pan = interpolate(frame, [fps * 0.6, end - fps * 0.8], [0, 1], {
    easing: Easing.bezier(0.4, 0, 0.2, 1), extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  })
  const [left, top, width] = shot.from.map((start, i) => start + (shot.to[i] - start) * pan)
  const zoom = 1240 / width
  const approach = interpolate(frame, [end - fps * 1.6, end - fps * 0.35], [0, 1], {
    easing: Easing.out(Easing.cubic), extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  })

  return (
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 92% 125%, #bf0054, #49052c 55%, #230b20)', color: 'white', fontFamily: 'Inter, sans-serif' }}>
      <div style={{ position: 'absolute', top: 38, left: 100, right: 100, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <strong style={{ fontSize: 52, letterSpacing: '-0.035em', lineHeight: 1.2 }}>{shot.title}</strong>
        <span style={{ fontSize: 28, color: '#ffbcd9', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>{shot.role}</span>
      </div>
      <div style={{ position: 'absolute', left: 100, top: 137, width: 1240, height: 600, overflow: 'hidden', borderRadius: 24, boxShadow: '0 24px 64px #19061d66' }}>
        <Img src={staticFile('projects/lensahire/' + shot.screen + '.webp')} alt="" style={{
          width: 1440, maxWidth: 'none', transformOrigin: 'top left',
          transform: `scale(${zoom}) translate(${-left}px, ${-top}px)`,
        }} />
        {shot.click && (
          <svg width="62" height="66" viewBox="0 0 62 66" style={{
            position: 'absolute', top: (shot.click[1] - top) * zoom + 80 * (1 - approach) - 12,
            left: (shot.click[0] - left) * zoom + 160 * (1 - approach) - 12,
            opacity: Math.min(1, approach * 4), filter: 'drop-shadow(0 3px 4px #20031755)',
            scale: interpolate(frame, [end - 9, end - 4, end], [1, 0.77, 1], { extrapolateLeft: 'clamp' }),
          }}>
            <path d="M12 12 L51 33 L33 38 L26 55 Z" fill="#270e22" stroke="white" strokeWidth="4" strokeLinejoin="round" />
          </svg>
        )}
      </div>
    </AbsoluteFill>
  )
}

export function Walkthrough() {
  return (
    <Series>
      {shots.map(shot => (
        <Series.Sequence key={shot.screen} name={shot.title} durationInFrames={shot.seconds * fps} premountFor={fps}>
          <Screen shot={shot} />
        </Series.Sequence>
      ))}
    </Series>
  )
}

export default function LensaHireDemo() {
  return (
    <Player
      component={Walkthrough}
      durationInFrames={shots.reduce((total, shot) => total + shot.seconds * fps, 0)}
      compositionWidth={1440}
      compositionHeight={810}
      fps={fps}
      controls
      showVolumeControls={false}
      showPosterWhenUnplayed
      renderPoster={() => <span className="cs-demo-play" aria-hidden="true">▶</span>}
      style={{ width: '100%', borderRadius: 12, overflow: 'hidden' }}
    />
  )
}
