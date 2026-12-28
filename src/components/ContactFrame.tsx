import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { ActionArrow } from './Primitives'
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
    })
    return () => mm.revert()
  }, { scope: root })

  return (
    <section ref={root} id="contact" className="contact-section">
      <div className="contact-panel panel">
        <p className="section-kicker">06 / CONTACT PANEL</p>
        <h2>Let’s work together.</h2>
        <p>Open to product design and project management opportunities.</p>
        <div className="contact-actions">
          <a className="primary-button" href={`mailto:${profile.email}`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="4" width="20" height="16" rx="3" />
              <path d="m3 6 9 7 9-7" />
            </svg>
            Email me <ActionArrow />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M3 0h18q3 0 3 3v18q0 3-3 3H3q-3 0-3-3V3q0-3 3-3Zm2.3 3a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2ZM3.5 9h3.6v11.5H3.5ZM9.5 9H13v1.6c.7-1.2 1.9-1.9 3.5-1.9 3.6 0 4.2 2.3 4.2 5.4v6.4h-3.6v-5.7c0-1.5 0-3.1-1.9-3.1-2 0-2.1 1.6-2.1 3v5.8H9.5Z" />
            </svg>
            LinkedIn <ActionArrow />
          </a>
          <a href={profile.behance} target="_blank" rel="noreferrer">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M0 5h6.8c3 0 4.7 1.2 4.7 3.6 0 1.4-.7 2.4-1.9 3 1.7.5 2.6 1.8 2.6 3.5 0 2.7-2.3 4.1-5 4.1H0Zm3.1 2.5v3.2h3.3c1.3 0 2-.5 2-1.6s-.8-1.6-2.2-1.6Zm0 5.4v3.8h3.6c1.4 0 2.3-.6 2.3-1.9s-.8-1.9-2.3-1.9ZM15 5.5h7v1.7h-7ZM24 14.8h-7.7c.1 1.7 1 2.6 2.6 2.6 1.2 0 2-.6 2.2-1.3h2.7c-.8 2.4-2.5 3.5-5 3.5-3.4 0-5.5-2.3-5.5-5.6 0-3.2 2.2-5.6 5.5-5.6 3.6 0 5.4 2.9 5.2 6.4Zm-7.7-1.9H21c-.2-1.5-1-2.3-2.3-2.3-1.6 0-2.3 1.1-2.4 2.3Z" />
            </svg>
            Behance <ActionArrow />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            <img src="/logos/tools/github.svg" width="17" height="17" alt="" />
            GitHub <ActionArrow />
          </a>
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
