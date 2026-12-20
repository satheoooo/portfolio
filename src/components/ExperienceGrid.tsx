import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { experience } from '../data/portfolio'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const METRIC = /(\d+\+|\d+%)/g
const boldMetrics = (text: string) =>
  text.split(METRIC).map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part))

export function ExperienceGrid() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const cards = gsap.utils.toArray<HTMLElement>('.experience-card')

      gsap.from(cards, {
        y: 18,
        autoAlpha: 0,
        duration: 0.45,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.experience-grid',
          start: 'top 84%',
          once: true,
        },
      })

      gsap.from('.education-card', {
        y: 14,
        autoAlpha: 0,
        duration: 0.4,
        delay: 0.18,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.education-card',
          start: 'top 90%',
          once: true,
        },
      })

      const cleanups = cards.map(card => {
        const yTo = gsap.quickTo(card, 'y', { duration: 0.24, ease: 'power2.out' })
        const scaleTo = gsap.quickTo(card, 'scale', { duration: 0.24, ease: 'power2.out' })
        const onEnter = () => {
          yTo(-4)
          scaleTo(1.01)
        }
        const onLeave = () => {
          yTo(0)
          scaleTo(1)
        }
        card.addEventListener('pointerenter', onEnter)
        card.addEventListener('pointerleave', onLeave)
        return () => {
          card.removeEventListener('pointerenter', onEnter)
          card.removeEventListener('pointerleave', onLeave)
        }
      })

      return () => cleanups.forEach(fn => fn())
    })
    return () => mm.revert()
  }, { scope: root })

  return (
    <section ref={root} id="experience" className="page-section experience-section">
      <div className="experience-layout">
        <aside className="experience-rail">
          <p className="section-kicker">— 04 / EXPERIENCE LOG</p>
          <h2>Experience.</h2>
          <p className="section-description">
            A timeline across design, delivery, and technical operations.
          </p>
          <hr className="experience-divider" />
          <p className="experience-pill">
            <span aria-hidden="true" />
            {experience.length} ROLES / 2023–26
          </p>
          <section className="education-card" aria-labelledby="education-title">
            <header>
              <h3 id="education-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                  <path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v6q6 5 12 0v-6m4-2v7" />
                </svg>
                Education
              </h3>
              <a
                className="education-link"
                href="https://www.cakrawala.ac.id/program/sistem-dan-teknologi-informasi"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Explore Cakrawala University’s Information System and Technology program (opens in a new tab)"
                title="Explore program at Cakrawala University"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 4h6v6M20 4 10 14M10 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-4" />
                </svg>
              </a>
            </header>
            <div>
              <strong>Cakrawala University</strong>
              <p>Bachelor of Information System and Technology</p>
            </div>
            <footer>
              <span>Jakarta</span>
              <span><time dateTime="2025">2025</time> — Present</span>
            </footer>
          </section>
        </aside>

        <div className="experience-grid">
          {experience.map(([role, company, date, description, color], i) => (
            <article
              className={`experience-card glass-panel${role === 'UI/UX Designer Intern' ? ' is-featured' : ''}`}
              key={`${company}-${role}`}
            >
              <header>
                <span className={`role-num ${color}`}>{String(i + 1).padStart(2, '0')}</span>
                <time>{date}</time>
              </header>
              <h3>{company}</h3>
              <span className={`role-color ${color}`}>{role}</span>
              <p>{boldMetrics(description)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
