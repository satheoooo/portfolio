import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { profile } from '../data/portfolio'

gsap.registerPlugin(useGSAP)

const layers = ['# 01_Hero_Overview', '❖ Portrait_Avatar', '◇ 02_Selected_Works', '❖ 03_Design_System_Lab', '▤ 04_Experience_Log', '✎ 05_Skills_&_Notes', '⚙ 06_Contact_Panel']

export function HeroFrame() {
  const root = useRef<HTMLElement>(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.selection-frame', { scale: .985, autoAlpha: 0, duration: .7 })
        .from('.hero-copy > *', { y: 20, autoAlpha: 0, stagger: .07, duration: .6 }, '-=.35')
        .from('.portrait-frame', { x: 28, rotation: 2, autoAlpha: 0, duration: .8 }, '-=.55')
        .from('.collaborator', { scale: .5, autoAlpha: 0, stagger: .12, duration: .35 }, '-=.25')
    })
    return () => mm.revert()
  }, { scope: root })

  return <section ref={root} id="top" className="hero-section">
    <div className="selection-frame">
      <span className="frame-name">Frame 1 · Satrio_Portfolio_2026</span>
      <span className="resize-handle tl" /><span className="resize-handle tr" /><span className="resize-handle bl" /><span className="resize-handle br" />
      <div className="layers-panel glass-panel">
        <div className="layers-heading"><span>LAYERS</span><span>⌄</span></div>
        {layers.map((layer, i) => <span key={layer} className={i === 0 ? 'selected' : ''}>{layer}</span>)}
      </div>
      <div className="hero-copy">
        <p className="availability"><i /> Available for Product Design & PM Opportunities · Tangerang, Indonesia</p>
        <div className="role-tags"><span>UI/UX Designer</span><span>Project Manager</span><span>Front-End Developer</span></div>
        <h1>Bridging Product<br />Strategy, Scalable<br />UI/UX, and Front-End<br /><em>Execution.</em></h1>
        <p className="hero-bio">Hi, I'm <strong>Satrio Lehandika Putra</strong>, Information Systems student at Cakrawala University crafting intuitive digital products through user research, design systems, and AI-assisted frontend development.</p>
        <div className="hero-actions"><a className="primary-button" href="#works">Explore Selected Works ↘</a><a className="secondary-button" href={profile.cv} download="SATRIO_LEHANDIKA_PUTRA_CV_2026_NEW.pdf">Download CV (PDF) ↓</a></div>
      </div>
      <div className="portrait-frame">
        <span className="component-label">❖ Portrait_Avatar</span>
        <img src="/Foto Satrio Lehandika Putra.svg" width="302" height="382" alt="Satrio Lehandika Putra" />
        <span className="fill-label">4:5 · Fill</span>
        <span className="product-trio glass-panel">Product Trio: Design · PM · Code</span>
      </div>
      <div className="collaborator recruiter"><span>➤</span><b>Recruiter</b></div>
      <div className="collaborator stakeholder"><span>➤</span><b>Stakeholder</b></div>
      <span className="figure-label">FIG. 01 / PRODUCT DESIGNER & BUILDER</span>
      <span className="frame-index">01 / HERO OVERVIEW</span><span className="frame-location">TANGERANG, ID · 2026</span><span className="frame-size">1200 × 700</span>
    </div>
  </section>
}
