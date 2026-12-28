import { useLayoutEffect, useRef, useState } from 'react'
import { ActionArrow } from './Primitives'
import { profile } from '../data/portfolio'
import { motion } from '../data/heroMotion'
import { playIntro } from './heroIntro'

const { actors, pointer } = motion
let firstLoad = !location.hash || location.hash === '#top'

function Handles() {
  return <><span className="resize-handle tl" /><span className="resize-handle tr" /><span className="resize-handle bl" /><span className="resize-handle br" /></>
}

function IntroLayer() {
  return <div className="intro-layer" aria-hidden="true">
    <span className="drag-mask"><span className="drag-edge" /></span>
    {motion.outlines.map(outline =>
      <span key={outline[0]} className="intro-outline" style={{ color: actors.find(a => a.name === outline[1])!.color, fontSize: outline[10] }}>
        <Handles />
      </span>)}
    {actors.map(actor => <div key={actor.name} className="intro-actor" style={{ color: actor.color }}>
      {actor.press.map(time => <span key={time} className="intro-ripple" />)}
      <span className="intro-pointer">
        <svg width="21" height="22">
          <path d={pointer.svgPath} fill="currentColor" stroke={pointer.stroke} strokeWidth={pointer.strokeWidth} strokeLinejoin="round" />
        </svg>
        <b style={{ background: actor.color, color: pointer.tagColor, font: pointer.tagFont + ', sans-serif', height: pointer.tagHeight, borderRadius: pointer.tagRadius }}>{actor.name}</b>
      </span>
    </div>)}
  </div>
}

function FlipIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M13 8a5 5 0 1 1-1.5-3.6" />
      <path d="M11.5 1.8v2.9H8.6" />
    </svg>
  )
}

export function HeroFrame() {
  const root = useRef<HTMLDivElement>(null)
  const [portraitFlipped, setPortraitFlipped] = useState(false)
  const shortBio = 'Information Systems student at Cakrawala University crafting intuitive digital products through user research, design systems, and AI-assisted frontend development.'
  const [playing, setPlaying] = useState(() => firstLoad && !scrollY && !matchMedia('(prefers-reduced-motion: reduce)').matches)

  useLayoutEffect(() => {
    firstLoad = false
    if (playing) return playIntro(root.current!, () => setPlaying(false))
    const bounds = root.current!
    const label = bounds.querySelector<HTMLElement>('.frame-size')!
    const observer = new ResizeObserver(([{ contentRect }]) => {
      label.textContent = `${Math.round(contentRect.width)} × ${Math.round(contentRect.height)}`
    })
    observer.observe(bounds)
    return () => observer.disconnect()
  }, [playing])

  return <section id="top" className="hero-section">
    <div ref={root} className="frame-bounds">
      {playing && <IntroLayer />}
      <div className="frame-chrome" style={{ fontSize: motion.frame.handles }}>
        <span className="frame-name">Frame 1 · Satrio_Portfolio_2026</span>
        <Handles />
        <span className="frame-size" aria-hidden="true" />
      </div>
      <div className="selection-frame">
        <div className="hero-backlight" aria-hidden="true" />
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
            <a className="primary-button" href="#works">Explore Selected Works <ActionArrow direction="down-right" /></a>
            <a className="secondary-button" href={profile.cv} download="SATRIO_LEHANDIKA_PUTRA_CV_2026_NEW.pdf">Download CV (PDF) <ActionArrow direction="down" /></a>
            {!playing && <a className="collaborator stakeholder" href="#works">
              <svg className="cursor-arrow" width="17" height="19" viewBox="0 0 18 20" fill="none" aria-hidden="true">
                <path d="M2.2 1.8L16.2 9.4L9.4 11.4L6.4 17.8L2.2 1.8Z" fill="#0ae448" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
              <b>Stakeholder</b>
            </a>}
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
            {!playing && <span className="collaborator recruiter" aria-hidden="true">
              <svg className="cursor-arrow" width="17" height="19" viewBox="0 0 18 20" fill="none">
                <path d="M2.2 1.8L16.2 9.4L9.4 11.4L6.4 17.8L2.2 1.8Z" fill="#ac73ff" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
              <b>Recruiter</b>
            </span>}
            <span className="product-trio glass-panel" aria-hidden="true">Product Trio : Design · PM · Code</span>
          </button>
          <a className="figure-label" href="#contact" aria-label="Contact Satrio Lehandika Putra"> PRODUCT DESIGNER &amp; BUILDER</a>
        </div>
        <span className="frame-index">01 / HERO OVERVIEW</span><span className="frame-location">TANGERANG, ID · 2026</span>
      </div>
    </div>
  </section>
}
