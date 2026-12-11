import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { profile } from '../data/portfolio'

gsap.registerPlugin(useGSAP)

const layers = [
  { icon: '#', label: '01_Hero_Overview', href: '#top', child: false },
  { icon: '❖', label: 'Portrait_Avatar', href: '#portrait', child: true },
  { icon: '◇', label: '02_Selected_Works', href: '#works', child: false },
  { icon: '❖', label: '03_Design_System_Lab', href: '#playground', child: false },
  { icon: '▤', label: '04_Experience_Log', href: '#experience', child: false },
  { icon: '✎', label: '05_Skills_&_Notes', href: '#skills', child: false },
  { icon: '⚙', label: '06_Contact_Panel', href: '#contact', child: false },
] as const

export function HeroFrame() {
  const root = useRef<HTMLElement>(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.selection-frame', { scale: .985, autoAlpha: 0, duration: .7 })
        .from('.hero-copy > *', { y: 20, autoAlpha: 0, stagger: .07, duration: .6 }, '-=.35')
        .from('.portrait-frame', { y: 18, autoAlpha: 0, duration: .7 }, '-=.5')
        .from('.collaborator', { scale: .5, autoAlpha: 0, stagger: .12, duration: .35 }, '-=.25')

      gsap.to('.collaborator.recruiter', {
        y: -5,
        x: -3,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.1,
      })
      gsap.to('.collaborator.stakeholder', {
        y: 4,
        x: -4,
        duration: 3.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.4,
      })
    })
    return () => mm.revert()
  }, { scope: root })

  return <section ref={root} id="top" className="hero-section">
    <div className="selection-frame">
      <div className="hero-backlight" aria-hidden="true" />
      <span className="frame-name">Frame 1 · Satrio_Portfolio_2026</span>
      <span className="resize-handle tl" /><span className="resize-handle tr" /><span className="resize-handle bl" /><span className="resize-handle br" />
      <nav className="layers-panel glass-panel" aria-label="Portfolio sections">
        <div className="layers-heading"><span>LAYERS</span><span aria-hidden="true">⌄</span></div>
        {layers.map((layer, i) => (
          <a
            key={layer.href}
            href={layer.href}
            className={`${i === 0 ? 'selected' : ''}${layer.child ? ' layer-child' : ''}`.trim()}
          >
            <span className="layer-icon" aria-hidden="true">{layer.icon}</span>
            <span>{layer.label}</span>
          </a>
        ))}
      </nav>
      <div className="hero-copy">
        <p className="availability"><i /> Available for Product Design &amp; PM Opportunities · Tangerang, Indonesia</p>
        <div className="role-tags">
          <span className="tag-blue">UI/UX Designer</span>
          <span className="tag-purple">Project Manager</span>
          <span className="tag-green">Front-End Developer</span>
        </div>
        <h1>Bridging Product<br />Strategy, Scalable<br />UI/UX, and Front-End<br /><em>Execution.</em></h1>
        <p className="hero-bio">Hi, I'm <strong>Satrio Lehandika Putra</strong>, Information Systems student at Cakrawala University crafting intuitive digital products through user research, design systems, and AI-assisted frontend development.</p>
        <div className="hero-actions">
          <a className="primary-button" href="#works">Explore Selected Works ↘</a>
          <a className="secondary-button" href={profile.cv} download="SATRIO_LEHANDIKA_PUTRA_CV_2026_NEW.pdf">Download CV (PDF) ↓</a>
        </div>
      </div>
      <div className="portrait-column">
        <a id="portrait" className="portrait-frame" href="#contact" aria-label="Contact Satrio Lehandika Putra">
          <span className="component-label">❖ Portrait_Avatar</span>
          <img src="/Foto Satrio Lehandika Putra.svg" width="302" height="382" alt="Satrio Lehandika Putra" />
          <span className="fill-label" aria-hidden="true">4:5 · Fill</span>
          <span className="product-trio glass-panel" aria-hidden="true">Product Trio: Design · PM · Code</span>
        </a>
        <span className="figure-label">FIG. 01 / PRODUCT DESIGNER &amp; BUILDER</span>
      </div>
      <a className="collaborator recruiter" href="#experience">
        <svg className="cursor-arrow" width="18" height="20" viewBox="0 0 18 20" fill="none" aria-hidden="true">
          <path d="M2.2 1.8L16.2 9.4L9.4 11.4L6.4 17.8L2.2 1.8Z" fill="#ac73ff" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
        <b>Recruiter</b>
      </a>
      <a className="collaborator stakeholder" href="#works">
        <svg className="cursor-arrow" width="18" height="20" viewBox="0 0 18 20" fill="none" aria-hidden="true">
          <path d="M2.2 1.8L16.2 9.4L9.4 11.4L6.4 17.8L2.2 1.8Z" fill="#0ae448" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
        <b>Stakeholder</b>
      </a>
      <span className="figure-label">FIG. 01 / PRODUCT DESIGNER & BUILDER</span>
      <span className="frame-index">01 / HERO OVERVIEW</span><span className="frame-location">TANGERANG, ID · 2026</span><span className="frame-size">1200 × 700</span>
    </div>
  </section>
}
