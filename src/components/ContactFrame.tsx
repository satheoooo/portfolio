import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { profile } from '../data/portfolio'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export function ContactFrame() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.contact-panel', {
        y: 24,
        autoAlpha: 0,
        duration: 0.55,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.contact-panel',
          start: 'top 86%',
          once: true,
        },
      })

      gsap.from('.contact-actions > a', {
        y: 12,
        autoAlpha: 0,
        duration: 0.4,
        stagger: 0.06,
        delay: 0.12,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.contact-panel',
          start: 'top 86%',
          once: true,
        },
      })
    })
    return () => mm.revert()
  }, { scope: root })

  return (
    <section ref={root} id="contact" className="contact-section">
      <div className="contact-panel glass-panel">
        <p className="section-kicker">06 / CONTACT PANEL</p>
        <h2>Let’s work together.</h2>
        <p>Open to product design and project management opportunities.</p>
        <div className="contact-actions">
          <a className="primary-button" href={`mailto:${profile.email}`}>Email me ↗</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href={profile.behance} target="_blank" rel="noreferrer">Behance ↗</a>
          <a href={profile.github} target="_blank" rel="noreferrer">Github ↗</a>
        </div>
        <footer>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <span>● BASED IN TANGERANG, INDONESIA</span>
        </footer>
      </div>
      <div className="canvas-footer">
        <span>SATRIO LEHANDIKA PUTRA / 2026</span>
        <span>END OF CANVAS □</span>
      </div>
    </section>
  )
}
