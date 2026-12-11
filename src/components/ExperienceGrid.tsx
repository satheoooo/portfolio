import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { experience } from '../data/portfolio'
import { SectionHeading } from './Primitives'

gsap.registerPlugin(ScrollTrigger, useGSAP)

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

      gsap.from('.education-row', {
        y: 14,
        autoAlpha: 0,
        duration: 0.4,
        delay: 0.18,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.education-row',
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
      <SectionHeading
        index="04"
        label="EXPERIENCE LOG"
        title="Experience."
        description="A timeline across design, delivery, and technical operations."
        meta="6 ROLES / 2023–26"
      />
      <div className="experience-grid">
        {experience.map(([role, company, date, description, color]) => (
          <article className="experience-card glass-panel" key={`${company}-${role}`}>
            <header>
              <span className={`role-color ${color}`}>{role}</span>
              <time>{date}</time>
            </header>
            <h3>{company}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
      <div className="education-row">
        <b>EDUCATION</b>
        <span>Cakrawala University, Jakarta / Bachelor of Information System and Technology</span>
        <time>2025 – PRESENT</time>
      </div>
    </section>
  )
}
