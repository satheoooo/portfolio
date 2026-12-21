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
    const section = root.current!
    const frame = section.querySelector<HTMLElement>('.frame-bounds')!
    const label = section.querySelector<HTMLElement>('.frame-size')!
    let { width, height } = frame.getBoundingClientRect()
    const dimensions = (ratio: number) => `${Math.round(width * ratio)} × ${Math.round(height * ratio)}`
    const observer = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width
      height = entry.contentRect.height
      label.textContent = dimensions(1)
    })
    observer.observe(frame)
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (location.hash && location.hash !== '#top') return

      const size = section.querySelector<HTMLElement>('.drag-size')!
      const pull = { duration: 1.32, ease: 'sine.inOut' }

      // The reveal, outline and pointer travel together from the same anchor.
      const intro = gsap.timeline()
        .set('.selection-frame', { clipPath: 'inset(0% 100% 100% 0%)' })
        .set('.drag-edge, .drag-pointer', { xPercent: -100, yPercent: -100, autoAlpha: 1 })
        .from('.drag-pointer svg', { x: 132, y: 76, autoAlpha: 0, duration: .38, ease: 'power2.out' })
        .to('.drag-pointer svg', { scale: .85, transformOrigin: '2px 2px', duration: .12 })
        .fromTo('.drag-press', { scale: .6, opacity: 1 }, { scale: 2, opacity: 0, duration: .32, ease: 'power2.out', immediateRender: false }, '<')
        .from('.drag-handle', { opacity: 0, duration: .1 }, '<')
        .addLabel('pull', .5)
        .to('.selection-frame', { clipPath: 'inset(0% 0% 0% 0%)', clearProps: 'clipPath', ...pull }, 'pull')
        .to('.drag-edge, .drag-pointer', {
          xPercent: 0, yPercent: 0, ...pull,
          onUpdate(this: gsap.core.Tween) {
            size.textContent = dimensions(this.ratio)
          },
        }, 'pull')
        .from('.drag-size', { opacity: 0, duration: .12 }, width < 680 ? 'pull+=.48' : 'pull+=.28')
        .set('.drag-edge, .drag-handle, .drag-size', { autoAlpha: 0 })
        .to('.drag-pointer svg', { scale: 1, duration: .12 })
        .to('.drag-pointer', { autoAlpha: 0, x: 24, y: 10, duration: .24, ease: 'power2.out' })
      const finish = () => intro.progress(1)
      section.addEventListener('focusin', finish, { once: true })
      return () => section.removeEventListener('focusin', finish)
    })
    return () => {
      observer.disconnect()
      mm.revert()
    }
  }, { scope: root })

  return <section ref={root} id="top" className="hero-section">
    <div className="frame-bounds">
      <div className="drag-mask" aria-hidden="true"><div className="drag-edge" /></div>
      <div className="drag-pointer" aria-hidden="true">
        <span className="drag-press" />
        <span className="drag-handle" />
        <span className="drag-size" />
        <svg viewBox="0 0 24 26" width="34" height="37">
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
                <img data-theme-image="dark" fetchPriority="high" src="/Foto Satrio Lehandika Putra.svg" width="302" height="382" alt="Satrio Lehandika Putra" />
                <img data-theme-image="light" src="/Satrio_Portrait_White_Lavender.svg" width="1122" height="1402" alt="Satrio Lehandika Putra" />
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
        <span className="frame-index">01 / HERO OVERVIEW</span><span className="frame-location">TANGERANG, ID · 2026</span><span className="frame-size" aria-hidden="true" />
      </div>
    </div>
  </section>
}
