import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { skillBooks, type SkillBook } from '../data/portfolio'
import { SectionHeading } from './Primitives'

gsap.registerPlugin(ScrollTrigger, useGSAP)

function BookArt({ color }: Pick<SkillBook, 'color'>) {
  return (
    <svg className="book-art" viewBox="0 0 240 180" aria-hidden="true" fill="currentColor">
      {color === 'purple' && <>
        <circle cx="65" cy="44" r="33" fill="#ffba86" />
        {Array.from({ length: 11 }, (_, i) => (
          <path key={i} transform={`translate(${-26 + i * 9} ${135 - i * 12})`}
            d="M0 40 84 0 168 40 84 80Z" fill={i === 10 ? 'currentColor' : 'var(--cover)'} stroke="currentColor" strokeWidth="1.8" />
        ))}
      </>}
      {color === 'blue' && <g transform="translate(0 20)">
        <path d="M0 80A80 80 0 0 1 80 0V80H160A80 80 0 0 1 80 160H0Z" />
        <circle cx="120" cy="40" r="40" fill="var(--ink)" />
        <path d="M160 0A80 80 0 0 1 240 80H160ZM160 160A80 80 0 0 1 240 80V160Z" fill="#68d8ff" />
        <path d="M80 80A80 80 0 0 1 0 160V80ZM100 40Q120 40 120 20Q120 40 140 40Q120 40 120 60Q120 40 100 40" fill="var(--cover)" />
        {Array.from({ length: 7 }, (_, i) => (
          <circle key={i} cx="240" cy="160" r={10 + i * 10} fill="none" stroke="var(--cover)" strokeWidth="2" />
        ))}
      </g>}
      {color === 'green' && <>
        <circle cx="76" cy="52" r="35" fill="#deef78" />
        {Array.from({ length: 22 }, (_, i) => (
          <path key={i} transform={`translate(0 ${i * 6})`}
            d={`M-8 68 C62 ${-40 + i * 7} 100 ${174 - i * 6} 164 64 S236 18 262 44 V220 H-8Z`}
            fill="var(--cover)" stroke="currentColor" strokeWidth="1.6" />
        ))}
      </>}
    </svg>
  )
}

function ToolMark({ name }: { name: string }) {
  if (name === 'Figma') return (
    <svg width="16" height="20" viewBox="0 0 20 30" aria-hidden="true">
      <path fill="#f24e1e" d="M5 0h5v10H5A5 5 0 0 1 5 0" />
      <path fill="#ff7262" d="M10 0h5a5 5 0 0 1 0 10h-5Z" />
      <path fill="#a259ff" d="M5 10h5v10H5a5 5 0 0 1 0-10" />
      <circle fill="#1abcfe" cx="15" cy="15" r="5" />
      <path fill="#0acf83" d="M5 20h5v5a5 5 0 1 1-5-5" />
    </svg>
  )
  if (name === 'React') return (
    <svg width="20" height="20" viewBox="-12 -12 24 24" fill="none" stroke="var(--blue)" aria-hidden="true">
      <circle r="1.6" fill="var(--blue)" />
      {[0, 60, 120].map(angle => <ellipse key={angle} rx="11" ry="4" transform={`rotate(${angle})`} />)}
    </svg>
  )
  return null
}

function Book({ book }: { book: SkillBook }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const { title, color, description, skills, softSkills, tools } = book

  function openBook() {
    const modal = dialog.current!
    modal.toggleAttribute('data-gutter', document.documentElement.clientWidth < window.innerWidth)
    modal.showModal()
    modal.querySelector('.book-spread')?.scrollTo(0, 0)
  }

  return (
    <div className={`book-slot book-${color}`}>
      <button className="skill-book" type="button" aria-haspopup="dialog" onClick={openBook}>
        <span className="book-cover">
          <span className="book-title">{title}</span>
          <BookArt color={color} />
        </span>
      </button>
      <dialog ref={dialog} className="book-dialog" aria-labelledby={`book-${color}`}
        onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
        <button className="book-close" type="button" onClick={() => dialog.current?.close()}>
          Close <span aria-hidden="true">×</span>
        </button>
        <div className="book-spread" tabIndex={0} role="region" aria-label="Book pages">
          <div className="book-intro">
            <h3 id={`book-${color}`}>{title}</h3>
            <p>{description}</p>
            <BookArt color={color} />
          </div>
          <div className="book-details">
            <h4>Technical Skills</h4>
            <ul>{skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
            {softSkills && <>
              <h4>Soft Skills</h4>
              <ul>{softSkills.map(skill => <li key={skill}>{skill}</li>)}</ul>
            </>}
            {tools && <>
              <h4>Tools &amp; Tech Stack</h4>
              <ul className="book-tools">{tools.map(tool => <li key={tool}><ToolMark name={tool} />{tool}</li>)}</ul>
            </>}
          </div>
        </div>
      </dialog>
    </div>
  )
}

export function SkillsNotes() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (location.hash === '#skills' && !window.scrollY) root.current?.scrollIntoView({ behavior: 'instant' })

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.working-note', {
        y: 22,
        clearProps: 'transform',
        autoAlpha: 0,
        duration: 0.55,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.working-note',
          start: 'top 88%',
          once: true,
        },
      })
    })
    return () => mm.revert()
  }, { scope: root })

  return (
    <section ref={root} id="skills" className="page-section skills-section">
      <SectionHeading
        index="05"
        label="SKILLS & NOTES"
        title="What I work with."
        description="Research the problem, align the team, and build the interface."
        meta="OPEN A BOOK TO EXPLORE"
      />
      <div className="skills-layout">
        <div className="bookshelf">
          {skillBooks.map(book => <Book book={book} key={book.title} />)}
        </div>
        <aside className="working-note">
          <small>✎ WORKING NOTE</small>
          <strong>A prototype makes the next conversation more concrete.</strong>
        </aside>
      </div>
      <p className="languages">LANGUAGES / INDONESIAN · ENGLISH</p>
    </section>
  )
}
