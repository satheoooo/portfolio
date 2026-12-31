import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ActionArrow, ProjectFooter, ThemeToggle } from './Primitives'
import type { WorkItem } from '../data/portfolio'
import feeds from '../data/brandFeeds.json'
import './BrandGallery.css'

const galleries = {
  Feeds: {
    art: feeds,
    copy: [
      'Career topics can feel abstract. I used familiar examples like onigiri stickers to introduce how businesses deal with food waste.',
      'I gave the cover one question or topic, then used the next slides to walk readers through the example.',
      'Open the onigiri series and compare the cover with the illustrations and explanations inside.',
    ],
  },
  Stories: {
    art: [
      ['career-story', 'Explore new skills with three free classes'],
      ['audit-story', 'Finance Series audit class'],
      ['data-story', 'Unlocking the Power of Data'],
      ['research-story', 'Career Fest market research class'],
      ['finance-story', 'Finance Series class schedule'],
      ['registration-story', 'Finance Series registration reminder'],
    ],
    copy: [
      'Students choosing between free classes need to find the subject, date and registration details on a phone.',
      'I adapted the Finance Series artwork for vertical screens. The class poster introduces the topic, the schedule compares sessions and the reminder focuses on registration.',
      'Compare the audit class poster with the Finance Series schedule and the registration reminder.',
    ],
  },
  Thumbnails: {
    art: [
      ['abigail', 'Abigail and Ilham on receiving a job offer'],
      ['mekari-tax', 'Mekari on the latest tax rules'],
      ['finance-classes', 'Finance Series class lineup'],
      ['tiara', 'Tiara and Ilham on moving from agribusiness to data analysis'],
      ['erajaya', 'Erajaya on adapting communication to meet targets'],
      ['data-class', 'Unlocking the Power of Data: machine learning'],
      ['kurnia', 'Kurnia and Ilham on engineering and mentoring'],
      ['career-classes', 'Career Fest free class lineup'],
      ['cloud-class', 'The role of a cloud engineer in building systems'],
    ],
    copy: [
      'A viewer browsing career interviews needs to recognize the guest and understand what the conversation covers at a small size.',
      'I paired each portrait with a specific moment in the guest’s career. For Tiara, it was her move from agribusiness into data analysis.',
      'Compare the interview covers with the partner workshops. The tax session leads with the topic, while the career interviews put the guests first.',
    ],
  },
}
type Category = keyof typeof galleries
const wrap = (position: number, count: number) => ((position % count) + count) % count

export function BrandGallery({ work, onBack }: { work: WorkItem; onBack: () => void }) {
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [])
  const [category, setCategory] = useState<Category>('Feeds')
  const [position, setPosition] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; start: number; pitch: number } | null>(null)
  const target = useRef<number | null>(null)
  const cursor = useRef(0)
  const feedPosition = useRef(0)
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(now - last, 48)
      last = now
      if (target.current !== null) {
        const delta = target.current - cursor.current
        if (Math.abs(delta) < .002 || reducedMotion.matches) {
          cursor.current = target.current
          target.current = null
        } else cursor.current += delta * (1 - Math.exp(-dt / 100))
      } else if (!reducedMotion.matches && !drag.current && !dialog.current?.open && !stage.current?.matches(':focus-within, :hover')) {
        cursor.current += dt / 4200
      }
      setPosition(cursor.current)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])
  const swiped = useRef(false)
  const { art, copy } = galleries[category]
  const index = wrap(Math.round(position), art.length)
  const [radius, setRadius] = useState(2)
  useEffect(() => {
    const strip = stage.current
    if (!strip) return
    const resize = new ResizeObserver(() => {
      const width = strip.querySelector('button')?.offsetWidth
      if (width) setRadius(Math.max(1, Math.ceil(strip.clientWidth / (2 * width))))
    })
    resize.observe(strip)
    return () => resize.disconnect()
  }, [category])
  const [slug, title] = art[index]
  const src = (id: string) => `/projects/dibimbing/${id}.webp`
  const move = (delta: number) => {
    target.current = Math.round(target.current ?? cursor.current) + delta
  }
  return <article className="case-study-page">
    <div className="cs-topbar">
      <button className="cs-back-btn" onClick={onBack}><ActionArrow direction="left" /> Back to Selected Works</button>
      <ThemeToggle />
    </div>
    <header className="cs-hero">
      <p className="cs-kicker dibimbing-label">{work.client}</p>
      <h1>Helping students choose their next class at Dibimbing</h1>
      <p className="cs-subtitle">As a graphic design intern, I turned course schedules and career interviews into artwork for different screens. Choose a format below and select any of the 62 designs for a closer look.</p>
    </header>
    <section className="brand-gallery" aria-label="Artwork gallery">
      <div className="filters">{(Object.keys(galleries) as Category[]).map(name =>
        <button key={name} aria-pressed={name === category} className={name === category ? 'active' : ''} onClick={() => {
          if (name === category) return
          if (category === 'Feeds') feedPosition.current = cursor.current
          cursor.current = name === 'Feeds' ? feedPosition.current : 0
          target.current = null
          setPosition(cursor.current)
          setCategory(name)
        }}>{name}</button>)}</div>
      <div className="brand-stage" data-format={category}
        ref={stage} tabIndex={0} role="region" aria-roledescription="carousel"
        aria-label={`${category} artwork. Use the left and right arrow keys to browse.`}
        onKeyDown={e => {
          if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault()
            stage.current?.focus({ preventScroll: true })
            move(e.key === 'ArrowLeft' ? -1 : 1)
          }
        }}
        onPointerDown={e => {
          if (!e.isPrimary || e.button !== 0) return
          const tile = e.currentTarget.querySelector('button')
          if (!tile) return
          drag.current = { x: e.clientX, start: cursor.current, pitch: tile.offsetWidth * 1.04 }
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
              target.current = null
              cursor.current = tilePosition
              setPosition(tilePosition)
              dialog.current?.showModal()
            }}>
            <img src={src(id)} draggable={false} alt={label} loading="lazy" />
          </button>
        })}
      </div>
      <dl>{['The brief', 'My approach', 'What to look for'].map((label, i) => <div key={label}><dt>{label}</dt><dd>{copy[i]}</dd></div>)}</dl>
      <dialog data-lenis-prevent="" ref={dialog} aria-label={title} onClick={e => { if (e.target === dialog.current) dialog.current.close() }}>
        <button onClick={() => dialog.current?.close()}>Close ×</button><img src={src(slug)} loading="lazy" alt={title} /><p>{title}</p>
      </dialog>
    </section>
    <ProjectFooter work={work} onBack={onBack} />
  </article>
}
