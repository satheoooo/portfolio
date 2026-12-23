import { Player } from '@remotion/player'
import { AbsoluteFill, Easing, Html5Audio, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import './LensaHireDemo.css'

type View = [left: number, top: number, width: number]
type Shot = {
  start: number
  screen: string
  role: 'Applicant' | 'Recruiter' | 'Admin'
  from: View
  to: View
  focus?: [left: number, top: number, width: number, height: number]
}

const duration = 32
const outro = 30
const accents = { Applicant: '#c90059', Recruiter: '#6043d4', Admin: '#006e84' }

// Camera and focus rectangles use the 1440px-wide Figma frames.
const shots: Shot[] = [
  {
    start: 3, screen: 'home', role: 'Applicant',
    from: [0, 0, 1440], to: [118, 98, 1204], focus: [198, 278, 1044, 85],
  },
  {
    start: 6, screen: 'search', role: 'Applicant',
    from: [118, 98, 1204], to: [120, 518, 1200], focus: [160, 746, 1120, 136],
  },
  {
    start: 8, screen: 'detail', role: 'Applicant',
    from: [122, 123, 1196], to: [122, 876, 1196], focus: [160, 1388, 1120, 56],
  },
  {
    start: 10, screen: 'apply', role: 'Applicant',
    from: [120, 183, 1200], to: [126, 464, 880], focus: [190, 709, 525, 52],
  },
  {
    start: 12, screen: 'done', role: 'Applicant',
    from: [0, 110, 1440], to: [96, 158, 1248],
  },
  {
    start: 14, screen: 'dashboard', role: 'Recruiter',
    from: [0, 0, 1440], to: [120, 258, 942], focus: [401, 527, 222, 50],
  },
  {
    start: 16, screen: 'jobs', role: 'Recruiter',
    from: [118, 120, 1204], to: [118, 368, 1204], focus: [1132, 599, 84, 48],
  },
  {
    start: 18, screen: 'review', role: 'Recruiter',
    from: [118, 153, 1204], to: [124, 340, 852], focus: [386, 470, 214, 51],
  },
  {
    start: 20, screen: 'shortlist', role: 'Recruiter',
    from: [124, 340, 852], to: [130, 402, 1180],
  },
  {
    start: 22, screen: 'adminjobs', role: 'Admin',
    from: [0, 0, 1440], to: [0, 0, 968], focus: [21, 250, 224, 49],
  },
  {
    start: 24, screen: 'admin', role: 'Admin',
    from: [0, 0, 968], to: [270, 0, 780], focus: [481, 238, 215, 52],
  },
  {
    start: 26, screen: 'recommended', role: 'Admin',
    from: [270, 0, 780], to: [0, 0, 1440],
  },
  {
    start: 27.5, screen: 'status', role: 'Applicant',
    from: [118, 116, 1204], to: [120, 190, 925], focus: [386, 317, 214, 50],
  },
]

const captions: [number, string][] = [
  [3.25, 'Let’s follow one through LensaHire.'],
  [5.94, 'Find a design role in Jakarta,'],
  [7.85, 'and check the requirements.'],
  [10, 'Attach your saved résumé,'],
  [11.55, 'and you’re all set.'],
  [14, 'On the other side, the recruiter'],
  [15.85, 'opens the position.'],
  [18, 'One click shows who’s still'],
  [19.48, 'waiting for a review.'],
  [22, 'Admins can check open roles,'],
  [24, 'and switch between direct'],
  [25.45, 'and recommended applicants.'],
  [27.5, 'And you can track your progress.'],
]

function ease(time: number, start: number, end: number) {
  return interpolate(time, [start, end], [0, 1], {
    easing: Easing.bezier(0.36, 0, 0.18, 1), extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  })
}

const icons = [
  { x: 244, y: 188, color: '#7449df', path: 'M6 5h12v15H6z M9 9h6 M9 12h6 M9 15h3' },
  { x: 720, y: 124, color: '#007ea1', path: 'M16 10a6 6 0 1 1-12 0 6 6 0 1 1 12 0 M15 15l6 6' },
  { x: 1140, y: 192, color: '#ca0057', path: 'M3 8h18v12H3z M8 8V4h8v4 M3 12q9 5 18 0 M12 13v3' },
  { x: 1240, y: 553, color: '#058964', path: 'M21 12a9 9 0 1 1-9-9h2 M8 11l4 4 9-10' },
  { x: 951, y: 672, color: '#eb8300', path: 'M3 5h18v14H3z M3 6l9 7 9-7' },
  { x: 303, y: 610, color: '#de3468', path: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M12 6v6l4 2' },
]

function Bookend({ time, closing }: { time: number; closing: boolean }) {
  const collapse = closing ? 1 - ease(time, 0, .5) : ease(time, 2.5, 3)
  const reveal = closing ? ease(time, .05, .55) : 1 - collapse
  return (
    <AbsoluteFill className="lh-bookend">
      {icons.map(({ x, y, color, path }, index) => {
        const phase = time * 2 + index
        const appear = closing ? 1 : ease(time, index * .06, index * .06 + .42)
        return (
          <div key={path} className="lh-icon" style={{
            color, left: x + (720 - x) * collapse, top: y + (405 - y) * collapse,
            translate: `-50% calc(-50% + ${12 * Math.sin(phase)}px)`,
            rotate: `${Math.cos(phase) * 9}deg`, scale: (.7 + .3 * appear) * (1 - collapse),
          }}>
            <svg width="62" height="62" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d={path} />
            </svg>
          </div>
        )
      })}
      <div style={{ opacity: reveal, scale: .86 + .14 * reveal }}>
        {closing ? (
          <div className="lh-lockup">
            <Img src={staticFile('projects/lensahire/logo.webp')} width={180} height={150} alt="" />
            LensaHire
          </div>
        ) : (
          <>
            {['Where did my', 'application go?'].map((line, i) => {
              const revealLine = ease(time, .12 + i * .48, .58 + i * .48)
              return (
                <div key={line} style={{ overflow: 'hidden', paddingBottom: 12 }}>
                  <div style={{
                    color: i ? accents.Applicant : undefined,
                    translate: `0 ${125 * (1 - revealLine)}px`,
                  }}>{line}</div>
                </div>
              )
            })}
          </>
        )}
      </div>
    </AbsoluteFill>
  )
}

function Confirmation({ time }: { time: number }) {
  const burst = ease(time, .05, 1.12)
  return (
    <AbsoluteFill style={{ opacity: 1 - ease(time, .7, 1.42) }}>
      {Array.from({ length: 22 }, (_, index) => (
        <span key={index} style={{
          position: 'absolute', left: '50%', top: '30%', width: 10, height: 22, borderRadius: 4,
          background: ['#00b585', '#db005e', '#ffbb34', '#674be2'][index % 4],
          transform: `translateY(${burst * burst * 125}px) rotate(${index * 137}deg) translateY(${-burst * (210 + index % 5 * 58)}px) rotate(${burst * 440}deg)`,
          scale: Math.min(1, burst * 4),
        }} />
      ))}
    </AbsoluteFill>
  )
}

function ProductWindow({ shot, time, end }: { shot: Shot; time: number; end: number }) {
  const local = time - shot.start
  const remaining = end - time
  const slide = 1 - ease(local, -.28, .26) - ease(-remaining, -.28, .26)
  const depth = Math.abs(slide)
  const pan = ease(local, .26, end - shot.start - .53)
  const [left, top, width] = shot.from.map((start, i) => start + (shot.to[i] - start) * pan)
  const zoom = 1080 / width
  const accent = accents[shot.role]
  const focus = shot.focus
  const approach = ease(-remaining, -1.08, -.28)
  const click = ease(-remaining, -.25, .12)
  const src = staticFile('projects/lensahire/' + shot.screen + '.webp')

  return (
    <div className="lh-window" style={{
      transform: `translateX(${slide * 1160}px) perspective(1800px) rotateY(${-slide * 15}deg) scale(${1 - .15 * depth})`,
      filter: depth ? `blur(${depth * 5}px)` : undefined, opacity: 1 - depth * .6,
    }}>
      <div className="lh-tab" style={{ color: accent }}>
        <span className="lh-dots" />
        {shot.role}
      </div>
      <div className="lh-viewport">
        <Img src={src} alt="" pauseWhenLoading
          style={{ transform: `scale(${zoom}) translate(${-left}px, ${-top}px)` }} />
        {shot.screen === 'done' && <Confirmation time={local} />}
        {focus && (
          <div className="lh-focus" style={{
            left: (focus[0] - left) * zoom, top: (focus[1] - top) * zoom,
            width: focus[2] * zoom, height: focus[3] * zoom, color: accent,
            opacity: approach * (1 - click), scale: 1 + (.18 * (1 - focus[2] / 1200)) * approach - .06 * click,
          }}>
            <div style={{ overflow: 'hidden', height: '100%', borderRadius: 'inherit' }}>
              <Img src={src} alt="" style={{ transform: `scale(${zoom}) translate(${-focus[0]}px, ${-focus[1]}px)` }} />
            </div>
            <span className="lh-pulse" style={{ scale: click * 2.6 }} />
            <svg width="60" height="66" viewBox="0 0 62 66" style={{
              position: 'absolute', left: '62%', top: '55%', filter: 'drop-shadow(0 4px 5px #20031755)',
              translate: `${(1 - approach) * 98}px ${(1 - approach) * 105}px`, scale: 1 - .3 * click,
            }}>
              <path d="M6 6 L51 31 L32 37 L24 56 Z" fill="#241c42" stroke="white" strokeWidth="4" strokeLinejoin="round" />
            </svg>
          </div>
        )}
      </div>
    </div>
  )
}

export function Walkthrough() {
  const { fps } = useVideoConfig()
  const time = useCurrentFrame() / fps
  const caption = captions.filter(([start]) => start <= time).at(-1)?.[1]
  const open = ease(time, 2.67, 3.2) - ease(time, 29.7, 30.16)
  const current = shots.filter(shot => shot.start <= time).length - 1

  return (
    <AbsoluteFill className="lh-film">
      <Html5Audio src={staticFile('projects/lensahire/soundtrack.mp3')} pauseWhenBuffering />
      <AbsoluteFill style={{ translate: `${70 * Math.sin(time)}px ${40 * Math.cos(time)}px` }}>
        <div className="lh-orb" />
        <div className="lh-orb lh-orb-alt" />
      </AbsoluteFill>
      {time < 3.2 && <Bookend closing={false} time={time === 0 ? 1.5 : time} />}
      {time > 29.7 && <Bookend closing time={time - outro} />}
      <AbsoluteFill aria-hidden={open === 0} style={{ clipPath: open === 1 ? undefined : `circle(${open * 840}px at 50% 50%)` }}>
        {shots.map((shot, i) => Math.abs(i - current) <= 1 && (
          <ProductWindow key={shot.screen} shot={shot} end={shots[i + 1]?.start ?? outro} time={time} />
        ))}
        {caption && <span className="lh-caption">{caption}</span>}
      </AbsoluteFill>
    </AbsoluteFill>
  )
}

export default function LensaHireDemo() {
  return (
    <Player
      component={Walkthrough}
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
