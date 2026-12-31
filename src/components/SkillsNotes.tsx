import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { skillBooks, type SkillBook } from '../data/portfolio'
import { SectionHeading } from './Primitives'

gsap.registerPlugin(ScrollTrigger, useGSAP)

function CoverArt({ color }: Pick<SkillBook, 'color'>) {
  return (
    <svg className="cover-art" viewBox="0 0 240 325" preserveAspectRatio="none" aria-hidden="true">
      {color === 'purple' && <>
        <circle cx="172" cy="170" r="43" fill="#ffcc91" />
        <path d="M0 196L97 155L195 196L240 177V325H0Z" fill="#8350d3" />
        <path d="M0 145L150 207V325H0Z" fill="#4c279e" />
        <path d="M104 228L240 172V325H104Z" fill="#9360e5" />
        <path d="M206 182L184 191L30 331H122V291C122 247 174 226 174 270V331H206Z" fill="#301560" />
        {Array.from({ length: 9 }, (_, step) => (
          <g key={step} transform={`translate(${160 - step * 22} ${163 + step * 20})`}>
            <path d="M0 0L46 19L24 28L-22 9Z" fill="#f4dbff" />
            <path d="M-22 9L24 28V39L-22 20Z" fill="#ac78f5" />
          </g>
        ))}
        <path d="M241 256L73 326H241Z" fill="#1d0f45" />
      </>}
      {color === 'blue' && <>
        <circle cx="79" cy="176" r="43" fill="#dcf7ff" />
        <path d="M0 149C75 252 178 208 240 126V325H0Z" fill="#258cf8" />
        <path d="M0 218C110 145 134 285 240 183V325H0Z" fill="#143cbc" />
        <path d="M0 262C130 262 110 157 240 157V325H0Z" fill="#67e2ff" />
        <path d="M0 293C167 293 105 177 240 157C175 185 183 318 0 325Z" fill="#2098fc" />
        <path d="M0 325C164 309 149 180 240 157V325Z" fill="#122482" />
        <path d="M0 325C132 325 149 252 240 263V325Z" fill="#0b1652" />
        <g stroke="currentColor" strokeWidth="2" fill="currentColor">
          <path d="M0 262C130 262 110 157 240 157M54 272.5L186 146.5" fill="none" />
          <circle cx="54" cy="272.5" r="4" /><circle cx="186" cy="146.5" r="4" />
          <rect x="114" y="203.5" width="12" height="12" fill="#1653d7" />
        </g>
      </>}
      {color === 'green' && <>
        <circle cx="155" cy="142" r="43" fill="#d4fa7b" />
        <path d="M0 234L98 136L150 188L240 94V325H0Z" fill="#2bbf94" />
        <path d="M98 136L150 188L12 326H-10Z" fill="#118470" />
        <path d="M240 94L86 248L164 326H240Z" fill="#0a564e" />
        <path d="M240 94L165 248L240 325Z" fill="#08373c" />
        <path d="M0 122L126 248L48 326H0Z" fill="#88f4bf" />
        <path d="M0 122L62 248L0 310Z" fill="#185e55" />
        <path d="M0 310L62 248H126L48 326H0Z" fill="#052f35" />
        <path d="M240 181L96 325H161L240 246Z" fill="#63e7ac" />
        <path d="M240 246L161 325H240Z" fill="#06252e" />
      </>}
    </svg>
  )
}

function BookArt({ color }: Pick<SkillBook, 'color'>) {
  return (
    <svg className="book-art" viewBox="0 0 240 180" aria-hidden="true" fill="none" strokeLinejoin="round">
      {color === 'purple' && <g stroke="currentColor" strokeWidth="2">
        <path d="M0 137H46Q57 137 57 126V59Q57 47 69 47H116M125 91H181Q193 91 193 103V125Q193 137 205 137H240" strokeDasharray="5 4" />
        <path d="M57 112V92H127V47H169" strokeWidth="4" />
        <rect x="34" y="109" width="46" height="46" rx="10" fill="#422079" />
        <rect x="34" y="104" width="46" height="46" rx="10" fill="#c39aff" stroke="#361969" />
        <path d="M49 116L68 127L49 138Z" fill="#391b70" stroke="none" />
        <g transform="rotate(-7 126 92)" stroke="#331967">
          <rect x="79" y="60" width="94" height="71" rx="9" fill="#351769" />
          <rect x="79" y="54" width="94" height="71" rx="9" fill="#f4ebff" />
          <path d="M79 72H173" />
          <path strokeWidth="5" strokeLinecap="round" d="M110 88H156M110 107H141" />
          <path stroke="#8347e9" strokeWidth="3" d="M90 87L94 91L102 83M90 106L94 110L102 102" />
        </g>
        <circle cx="183" cy="44" r="26" fill="#38136e" stroke="none" />
        <circle cx="183" cy="39" r="26" fill="#ffcb64" stroke="#331967" />
        <path d="M171 39L179 47L195 30" stroke="#331967" strokeWidth="6" />
      </g>}
      {color === 'blue' && <>
        <path d="M0 34H240M0 135H240M50 0V180M189 0V180" stroke="currentColor" strokeDasharray="4 4" opacity=".55" />
        <rect x="50" y="34" width="139" height="101" fill="#10388f" stroke="currentColor" strokeWidth="2" />
        <path d="M50 115C107 115 110 49 189 49V135H50Z" fill="#50dcff" />
        <path d="M50 115C107 115 110 49 189 49M50 115H107M189 49H110" stroke="white" strokeWidth="2" />
        <g fill="white" stroke="#1044a5" strokeWidth="1.5">
          <circle cx="107" cy="115" r="5" /><circle cx="110" cy="49" r="5" />
          <path d="M44 28H56V40H44ZM183 28H195V40H183ZM44 129H56V141H44ZM183 129H195V141H183Z" />
        </g>
        <path d="M149 87L210 116L180 123L168 153Z" fill="#112563" stroke="#112563" strokeWidth="5" />
        <path d="M145 81L206 110L176 117L164 147Z" fill="#fff" stroke="#112563" strokeWidth="3" />
      </>}
      {color === 'green' && <g strokeWidth="2">
        <path d="M0 58H240M0 119H240M83 0V180M172 0V180" stroke="currentColor" strokeDasharray="4 4" opacity=".55" />
        <g transform="rotate(-7 120 91)" stroke="#052d27">
          <rect x="47" y="36" width="155" height="112" rx="10" fill="#26c792" />
          <rect x="40" y="28" width="155" height="112" rx="10" fill="#0a3735" stroke="#a2f6ce" />
          <path d="M40 53H195" stroke="#a2f6ce" />
          <g fill="#a2f6ce" stroke="none">
            <circle cx="55" cy="41" r="3.5" /><circle cx="67" cy="41" r="3.5" /><circle cx="79" cy="41" r="3.5" />
          </g>
          <path d="M91 78L70 94L91 110M138 78L159 94L138 110" stroke="#e4fff3" strokeWidth="9" />
          <path d="M123 69L106 119" stroke="#71efbf" strokeWidth="9" />
        </g>
        <rect x="146" y="112" width="70" height="43" rx="7" fill="#dafa6e" stroke="#052d27" />
        <path d="M158 124L170 134L158 144M179 144H201" stroke="#052d27" strokeWidth="4" />
      </g>}
    </svg>
  )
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
          <CoverArt color={color} />
        </span>
      </button>
      <dialog data-lenis-prevent="" ref={dialog} className="book-dialog" aria-labelledby={`book-${color}`}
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
            <h4>Tools &amp; Tech Stack</h4>
            <ul className="book-tools">
              {tools.map(tool => (
                <li key={tool}>
                  <img src={`/logos/tools/${tool.toLowerCase().replaceAll(' ', '-')}.svg`} width="20" height="20" alt="" />
                  {tool}
                </li>
              ))}
            </ul>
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
