import { AbsoluteFill, Easing, Html5Audio, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import DemoPlayer from './DemoPlayer'
import './KunciKaryaDemo.css'

const captions = [
  'Your client wants a look.', 'But the invoice is still open.',
  'In KunciKarya, drop in your photo', 'and turn on the watermark.',
  'Set the balance,', 'then send your client a single link.',
  'They can check the preview', 'without creating an account.',
  'Need a change?', 'They can leave a note right here.',
  'Once they’re happy,', 'they choose how to pay.',
  'When payment clears,', 'that same link unlocks the original.',
]

// Pointer positions in the 1440 × 810 player, with a hold before each click.
const moves = [
  [4, 1330, 605], [5.5, 725, 284], [6.25, 725, 284], [7.15, 1060, 478],
  [8, 1050, 465], [9, 883, 306], [9.9, 883, 306], [10.6, 850, 486],
  [12, 1210, 615], [14, 825, 324], [16, 675, 450], [16.7, 580, 338],
  [18, 580, 338], [18.8, 1000, 476], [20, 1190, 490], [21.6, 480, 307],
  [22, 480, 307], [23.52, 950, 485], [24, 1100, 540], [26.6, 975, 416],
]
const ease = { easing: Easing.inOut(Easing.cubic), extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const

function Handoff() {
  const frame = useCurrentFrame()
  const time = frame / useVideoConfig().fps
  const scene = Math.floor(time / 4)
  const t = time % 4
  const progress = (start: number, end: number) => interpolate(t, [start, end], [0, 1], ease)
  const enter = progress(0, .45)
  const exit = progress(3.7, 4)
  const pointer = (axis: number) => interpolate(time, moves.map(m => m[0]), moves.map(m => m[axis]), ease)
  const click = moves.some(([at]) => time >= at && time < at + .14)
  const typed = (value: string, start: number) => value.slice(0, Math.floor(Math.max(0, t - start) * 16))
  const wipe = exit ? exit - 1 : enter
  const tagline = scene === 7 ? 'One link. Work delivered.' : 'Freelance Handoff'
  const title = scene === 0 || scene === 7

  return (
    <AbsoluteFill className="kk-film" style={{ background: title ? '#101210' : '#f6f7f2' }}>
      <Html5Audio src={staticFile('projects/kk-soundtrack.mp3')} pauseWhenBuffering />
      <div className="kk-stage" style={{
        transform: `translateY(${title ? 0 : 95 * (1 - enter) - 60 * exit}px) scale(${1 + .04 * t / 4 - .08 * exit})`,
        opacity: (title ? 1 : enter) * (1 - exit),
      }}>
        {title && (
          <div className="kk-title">
            <div style={{ transform: `scale(${1 + .08 * Math.sin(enter * Math.PI)})` }}>KunciKarya</div>
            <span>{scene === 7 || !frame ? tagline : t < 2 ? '“Can I see the photo?”' : 'Invoice still open.'}</span>
          </div>
        )}
        {scene === 1 && (
          <div className="kk-panel">
            <div className="kk-drop">{t < 1.5 ? '↑  Unggah foto' : '✓  koleksi-raya-01.jpg'}</div>
            <div className="kk-row">Auto-Watermark
              <span className="kk-toggle" style={{ background: t >= 3.15 ? '#c8f135' : '#eee' }}>
                <span style={{ left: 6 + 49 * progress(3.15, 3.35) }} />
              </span>
            </div>
            {t < 1.5 && <div className="kk-file" style={{ left: pointer(1) - 730, top: pointer(2) - 365 }}>JPG</div>}
          </div>
        )}
        {scene === 2 && (
          <div className="kk-panel">
            Nominal Pelunasan
            <div className="kk-input">Rp{typed('2.500.000', .95)}</div>
            <div className="kk-action">{t < 2.6 ? 'Kunci File & Buat Link Portal' : '✓  Link tersalin'}</div>
          </div>
        )}
        {scene === 3 && (
          <div className="kk-preview" style={{ transform: `scale(${.92 + .14 * progress(.5, 3.6)})` }}>
            <Img src={staticFile('projects/kk-portal.png')} style={{ width: 1368, maxWidth: 'none', translate: '-56px -248px' }} />
          </div>
        )}
        {scene === 4 && (
          <div className="kk-panel">
            Catatan revisi
            <div className="kk-input">{typed('Bisa lebih terang?', .7)}</div>
            <div className="kk-action">{t < 2.8 ? 'Kirim catatan ↗' : '✓  Terkirim'}</div>
          </div>
        )}
        {scene === 5 && (
          <div className="kk-panel">
            Selesaikan pelunasan
            <div className="kk-methods">
              <Img src={staticFile('projects/kk-checkout.png')} style={{ width: 2160, maxWidth: 'none', translate: '-381px -413px' }} />
              <div className="kk-selection" style={{ opacity: progress(1.55, 1.75) }} />
            </div>
            <div className="kk-action">{t < 3.52 ? 'Bayar Rp2.500.000' : '✓'}</div>
          </div>
        )}
        {scene === 6 && (
          <div className="kk-panel">
            <div className="kk-paid" style={{ clipPath: `inset(0 ${100 - 100 * progress(.1, .6)}% 0 0)` }}>✓ Pelunasan diterima</div>
            <div className="kk-row">koleksi-raya-01.jpg <span className="kk-action">{t >= 2.6 ? '✓' : 'Unduh ↓'}</span></div>
          </div>
        )}
      </div>
      {!title && <>
        <b className="kk-brand">KunciKarya</b>
        <svg width="56" height="70" viewBox="0 0 40 50" style={{ position: 'absolute', left: pointer(1), top: pointer(2), scale: click ? '.76' : 1 }}>
          <path d="M3 3 L35 25 L21 26 L30 43 L21 47 L13 29 L3 39 Z" stroke="white" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      </>}
      {frame > 0 && scene < 7 && <div className="kk-caption">{captions[Math.floor(time / 2)]}</div>}
      {(scene > 0 || exit > 0) && <AbsoluteFill style={{ background: '#c8f135', translate: `${wipe * 100}% 0` }} />}
    </AbsoluteFill>
  )
}

export default function KunciKaryaDemo() {
  return <DemoPlayer film={Handoff} duration={30} />
}
