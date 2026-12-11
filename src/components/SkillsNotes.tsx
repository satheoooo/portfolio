import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { skillCards } from '../data/portfolio'
import { SectionHeading } from './Primitives'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export function SkillsNotes() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const cards = gsap.utils.toArray<HTMLElement>('.skill-card')

      gsap.from(cards, {
        y: 18,
        autoAlpha: 0,
        duration: 0.45,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.skills-grid',
          start: 'top 85%',
          once: true,
        },
      })

      gsap.from('.working-note', {
        y: 22,
        rotation: 8,
        autoAlpha: 0,
        duration: 0.55,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.working-note',
          start: 'top 88%',
          once: true,
        },
      })

      const cleanups = cards.map(card => {
        const yTo = gsap.quickTo(card, 'y', { duration: 0.22, ease: 'power2.out' })
        const onEnter = () => yTo(-4)
        const onLeave = () => yTo(0)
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
    <section ref={root} id="skills" className="page-section skills-section">
      <SectionHeading
        index="05"
        label="SKILLS & NOTES"
        title="What I work with."
        description="Research the problem, align the team, and build the interface."
        meta="FIGJAM / WORKING NOTES"
      />
      <div className="skills-layout">
        <div className="skills-grid">
          {skillCards.map(([title, text, color]) => (
            <article className="skill-card glass-panel" key={title}>
              <i className={color} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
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
