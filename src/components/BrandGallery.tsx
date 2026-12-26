import { useRef, useState } from 'react'
import './BrandGallery.css'

export const brandTitle = 'Brand Design & Social Media'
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
type Category = keyof typeof collection

export function BrandGallery() {
  const [category, setCategory] = useState<Category>('Feeds')
  const [index, setIndex] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const { art, copy } = collection[category]
  const [slug, title] = art[index]
  const src = (id: string) => `/projects/dibimbing/${id}.webp`
  const move = (delta: number) => setIndex(i => (i + delta + art.length) % art.length)
  return <section className="brand-gallery panel" aria-label={brandTitle}>
    <p className="card-kicker">Dibimbing / Creative portfolio</p>
    <h3>{brandTitle}</h3>
    <div className="filters">{(Object.keys(collection) as Category[]).map(name =>
      <button key={name} aria-pressed={name === category} className={name === category ? 'active' : ''} onClick={() => { setCategory(name); setIndex(0) }}>{name}</button>)}</div>
    <div className="brand-stage">
      {art.map(([id, label], i) => {
        const offset = (i - index + art.length + 1) % art.length - 1
        return <button key={id} data-position={offset} aria-label={offset ? `Select ${label}` : `Enlarge ${label}`} onClick={() => offset ? setIndex(i) : dialog.current?.showModal()}>
          <img src={src(id)} alt={label} loading="lazy" />
        </button>
      })}
    </div>
    <div className="brand-nav"><button aria-label="Previous artwork" onClick={() => move(-1)}>←</button><span aria-live="polite">{index + 1} / {art.length} · {title}</span><button aria-label="Next artwork" onClick={() => move(1)}>→</button></div>
    <dl>{['Overview', 'Objective', 'Purpose'].map((label, i) => <div key={label}><dt>{label}</dt><dd>{copy[i]}</dd></div>)}</dl>
    <dialog ref={dialog} aria-label={title} onClick={e => { if (e.target === dialog.current) dialog.current.close() }}>
      <button onClick={() => dialog.current?.close()}>Close ×</button><img src={src(slug)} loading="lazy" alt={title} /><p>{title}</p>
    </dialog>
  </section>
}
