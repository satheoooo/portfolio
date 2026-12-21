import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { profile } from '../data/portfolio'

gsap.registerPlugin(useGSAP)

function FlipIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M13 8a5 5 0 1 1-1.5-3.6" />
      <path d="M11.5 1.8v2.9H8.6" />
    </svg>
  )
}

export function HeroFrame() {
  const root = useRef<HTMLElement>(null)
  const [portraitFlipped, setPortraitFlipped] = useState(false)
  const shortBio = 'Information Systems student at Cakrawala University crafting intuitive digital products through user research, design systems, and AI-assisted frontend development.'
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (location.hash && location.hash !== '#top') return

      // Keep the cursor tip on the growing frame, even when the viewport changes.
      const intro = gsap.timeline()
        .set('.drag-pointer, .drag-edge', { xPercent: -96, yPercent: -94, autoAlpha: 1 })
        .from('.drag-pointer svg', { x: 32, y: 18, autoAlpha: 0, duration: .22, ease: 'power2.out' })
        .fromTo('.selection-frame', { clipPath: 'inset(-40px 96% 94% -8px)' },
          { clipPath: 'inset(-40px 0% 0% -8px)', duration: 1, ease: 'power2.inOut', clearProps: 'clipPath' }, .24)
        .to('.drag-edge, .drag-pointer', { xPercent: 0, yPercent: 0, duration: 1, ease: 'power2.inOut' }, .24)
        .set('.drag-edge, .drag-handle', { autoAlpha: 0 })
        .to('.drag-pointer', { autoAlpha: 0, x: 12, y: 8, duration: .22, ease: 'power2.out' }, '+=.08')
      const finish = () => intro.progress(1)
      const section = root.current!
      section.addEventListener('focusin', finish, { once: true })
      return () => section.removeEventListener('focusin', finish)
    })
    return () => mm.revert()
  }, { scope: root })

  return <section ref={root} id="top" className="hero-section">
    <div className="frame-bounds">
      <div className="drag-mask" aria-hidden="true"><div className="drag-edge" /></div>
      <div className="drag-pointer" aria-hidden="true">
        <span className="drag-handle" />
        <svg viewBox="0 0 24 26" width="28" height="30">
          <path d="M2 2 22 13 13 16 9 24Z" fill="var(--selection)" stroke="white" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="selection-frame">
        <div className="hero-backlight" aria-hidden="true" />
        <span className="frame-name">Frame 1 · Satrio_Portfolio_2026</span>
        <span className="resize-handle tl" /><span className="resize-handle tr" /><span className="resize-handle bl" /><span className="resize-handle br" />
        <div className="hero-copy">
          <p className="availability"><i /> Available for Product Design &amp; PM Opportunities · Tangerang, Indonesia</p>
          <div className="role-tags">
            <span className="tag-blue">UI/UX Designer</span>
            <span className="tag-purple">Project Manager</span>
            <span className="tag-green">Front-End Developer</span>
          </div>
          <h1>Bridging Product Strategy, Scalable UI/UX, and Front-End <em>Execution.</em></h1>
          <p className="hero-bio">Hi, I'm <strong>Satrio Lehandika Putra</strong>, {shortBio}</p>
          <div className="hero-actions">
            <a className="primary-button" href="#works">Explore Selected Works ↘</a>
            <a className="secondary-button" href={profile.cv} download="SATRIO_LEHANDIKA_PUTRA_CV_2026_NEW.pdf">Download CV (PDF) ↓</a>
            <a className="collaborator stakeholder" href="#works">
              <svg className="cursor-arrow" width="17" height="19" viewBox="0 0 18 20" fill="none" aria-hidden="true">
                <path d="M2.2 1.8L16.2 9.4L9.4 11.4L6.4 17.8L2.2 1.8Z" fill="#0ae448" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
              <b>Stakeholder</b>
            </a>
          </div>
        </div>
        <div className="portrait-column">
          <button
            id="portrait"
            type="button"
            className={`portrait-frame${portraitFlipped ? ' is-flipped' : ''}`}
            aria-label={portraitFlipped ? 'Show Satrio Lehandika Putra photo' : 'Show Satrio Lehandika Putra profile details'}
            aria-pressed={portraitFlipped}
            aria-describedby={portraitFlipped ? 'portrait-back-description' : undefined}
            onClick={() => setPortraitFlipped(value => !value)}
          >
            <span className="component-label">❖ Portrait_Avatar</span>
            <span className="portrait-card">
              <span className="portrait-face portrait-face-front">
                <img fetchPriority="high" src="/Foto Satrio Lehandika Putra.svg" width="302" height="382" alt="Satrio Lehandika Putra" />
                <span className="fill-label" aria-hidden="true">4:5 · Fill</span>
                <span className="portrait-flip-hint" aria-hidden="true">Flip card <FlipIcon /></span>
              </span>
              <span className="portrait-face portrait-face-back">
                <strong>Satrio Lehandika Putra</strong>
                <span id="portrait-back-description">{shortBio}</span>
                <span className="portrait-flip-hint" aria-hidden="true">Show photo <FlipIcon /></span>
              </span>
            </span>
            <span className="collaborator recruiter" aria-hidden="true">
              <svg className="cursor-arrow" width="17" height="19" viewBox="0 0 18 20" fill="none">
                <path d="M2.2 1.8L16.2 9.4L9.4 11.4L6.4 17.8L2.2 1.8Z" fill="#ac73ff" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
              <b>Recruiter</b>
            </span>
            <span className="product-trio glass-panel" aria-hidden="true">Product Trio : Design · PM · Code</span>
          </button>
          <a className="figure-label" href="#contact" aria-label="Contact Satrio Lehandika Putra"> PRODUCT DESIGNER &amp; BUILDER</a>
        </div>
        <span className="frame-index">01 / HERO OVERVIEW</span><span className="frame-location">TANGERANG, ID · 2026</span><span className="frame-size">1200 × 700</span>
      </div>
    </div>
  </section>
}
