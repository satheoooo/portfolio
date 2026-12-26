import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ThemeToggle } from './Primitives'
import type { WorkItem } from '../data/portfolio'
import './BrandGallery.css'

const collection = {
  Feeds: {
    art: [['business-feed', 'Business analyst, intelligence and development roles'], ['supply-feed', 'Car manufacturing costs in China'], ['finance-feed', 'Finance Series free class schedule']],
    copy: ['Editorial covers introduce business roles, manufacturing costs and finance classes.', 'Give each post a clear starting question or headline.', 'Introduce career topics and class announcements in the Dibimbing feed.'],
  },
  Stories: {
    art: [['career-story', 'Explore new skills with three free classes'], ['data-story', 'Unlocking the Power of Data'], ['finance-story', 'Finance Series class schedule']],
    copy: ['Vertical event posters bring the Career Fest, data and finance classes into a story format.', 'Make the topic and class details easy to scan on a phone.', 'Help viewers find the session and registration information.'],
  },
  Thumbnails: {
    art: [['abigail', 'Abigail and Ilham on receiving a job offer'], ['tiara', 'Tiara and Ilham on moving from agribusiness to data analysis'], ['kurnia', 'Kurnia and Ilham on engineering and mentoring']],
    copy: ['Podcast covers pair guest portraits with a headline drawn from each conversation.', 'Give viewers a reason to choose an episode at thumbnail size.', 'Distinguish individual stories while keeping the series recognizable on YouTube.'],
  },
  'Mockup Design': {
    art: [['finance-feed', 'Finance Series ATM concept — feed layout'], ['finance-story', 'Finance Series ATM concept — story layout'], ['banner', 'Bootcamp standing banner — flat print layout']],
    copy: ['The Finance Series uses an ATM screen to frame its schedule. A standing banner brings bootcamp information into a tall print layout.', 'Fit class details to each surface while keeping the next step visible.', 'Show how Dibimbing presents its course information across social and print formats.'],
  },
}
const allArt = Object.values(collection).flatMap(group => group.art)
const galleries = {
  'All artwork': {
    art: allArt.filter(([id], i) => allArt.findIndex(([other]) => other === id) === i),
    copy: ['A selection of social and print artwork for Dibimbing.', 'Introduce class topics, speakers and alumni stories in a format suited to each channel.', 'Connect course announcements and career content through a consistent visual identity.'],
  },
  ...collection,
}
type Category = keyof typeof galleries
const wrap = (position: number, count: number) => ((position % count) + count) % count

export function BrandGallery({ work, onBack }: { work: WorkItem; onBack: () => void }) {
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [])
  const [category, setCategory] = useState<Category>('All artwork')
  const [position, setPosition] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; start: number; pitch: number } | null>(null)
  const target = useRef<number | null>(null)
  const cursor = useRef(0)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    let frame = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(now - last, 48)
      last = now
      if (target.current !== null) {
        const delta = target.current - cursor.current
        if (Math.abs(delta) < .002 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          cursor.current = target.current
          target.current = null
        } else cursor.current += delta * (1 - Math.exp(-dt / 100))
      } else if (playing && !drag.current && !dialog.current?.open && !stage.current?.matches(':focus-within, :hover')) {
        cursor.current += dt / 4200
      }
      setPosition(cursor.current)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [playing])
  const swiped = useRef(false)
  const { art, copy } = galleries[category]
  const index = wrap(Math.round(position), art.length)
  const radius = Math.min(2, Math.floor((art.length - 1) / 2))
  const [slug, title] = art[index]
  const src = (id: string) => `/projects/dibimbing/${id}.webp`
  const move = (delta: number) => {
    setPlaying(false)
    target.current = Math.round(target.current ?? cursor.current) + delta
  }
  return <article className="case-study-page">
    <div className="cs-topbar">
      <button className="cs-back-btn" onClick={onBack}>← Back to Selected Works</button>
      <ThemeToggle />
    </div>
    <header className="cs-hero">
      <p className="cs-kicker">{work.client}</p>
      <h1>{work.type}</h1>
      <p className="cs-subtitle">{work.description}</p>
    </header>
    <section className="brand-gallery panel" aria-label="Artwork gallery">
      <div className="filters">{(Object.keys(galleries) as Category[]).map(name =>
        <button key={name} aria-pressed={name === category} className={name === category ? 'active' : ''} onClick={() => { setCategory(name); setPlaying(false); target.current = null; cursor.current = 0; setPosition(0) }}>{name}</button>)}</div>
      <div className={`brand-stage${radius === 1 ? ' brand-stage-short' : ''}`}
        ref={stage}
        onPointerDown={e => {
          if (!e.isPrimary || e.button !== 0) return
          const tile = e.currentTarget.querySelector('button')
          if (!tile) return
          drag.current = { x: e.clientX, start: cursor.current, pitch: tile.offsetWidth * 1.055 }
          target.current = null
          swiped.current = false
        }}
        onPointerMove={e => {
          if (!drag.current || !e.isPrimary) return
          if (e.buttons === 0) { drag.current = null; return }
          const dx = e.clientX - drag.current.x
          if (Math.abs(dx) < 5 && !swiped.current) return
          e.currentTarget.setPointerCapture(e.pointerId)
          swiped.current = true
          cursor.current = drag.current.start - dx / drag.current.pitch
          setPosition(cursor.current)
        }}
        onPointerUp={() => {
          if (swiped.current) move(0)
          drag.current = null
        }}
        onPointerCancel={() => { drag.current = null; target.current = Math.round(cursor.current) }}>
        {Array.from({ length: radius * 2 + 3 }, (_, slot) => {
          const tilePosition = Math.round(position) + slot - radius - 1
          const offset = tilePosition - position
          const [id, label] = art[wrap(tilePosition, art.length)]
          const hidden = Math.abs(offset) >= radius + .9
          return <button key={`${category}-${tilePosition}`} inert={hidden} aria-hidden={hidden}
            style={{ '--offset': offset, '--curve': (offset / radius) ** 2, '--angle': `${-offset / radius * 22}deg` } as CSSProperties}
            aria-label={`Enlarge ${label}`} onClick={() => {
              if (swiped.current) return
              setPlaying(false)
              target.current = null
              cursor.current = tilePosition
              setPosition(tilePosition)
              dialog.current?.showModal()
            }}>
            <img src={src(id)} draggable={false} alt={label} loading="lazy" />
          </button>
        })}
      </div>
      <div className="brand-nav"><button aria-label="Previous artwork" onClick={() => move(-1)}>←</button><span aria-live="polite">{index + 1} / {art.length} · {title}</span><button aria-label="Next artwork" onClick={() => move(1)}>→</button>
        <button aria-label={playing ? 'Pause gallery motion' : 'Play gallery motion'} onClick={() => setPlaying(!playing)}>{playing ? 'Ⅱ' : '▷'}</button></div>
      <dl>{['Overview', 'Objective', 'Purpose'].map((label, i) => <div key={label}><dt>{label}</dt><dd>{copy[i]}</dd></div>)}</dl>
      <dialog ref={dialog} aria-label={title} onClick={e => { if (e.target === dialog.current) dialog.current.close() }}>
        <button onClick={() => dialog.current?.close()}>Close ×</button><img src={src(slug)} loading="lazy" alt={title} /><p>{title}</p>
      </dialog>
    </section>
  </article>
}
