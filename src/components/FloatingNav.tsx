import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { profile } from '../data/portfolio'

gsap.registerPlugin(useGSAP)

const links = [
  ['Works', '#works'],
  ['Playground', '#playground'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
] as const

export function FloatingNav() {
  const navRef = useRef<HTMLElement>(null)
  const [activeHref, setActiveHref] = useState<string>('#top')

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.floating-nav', {
        y: -14,
        autoAlpha: 0,
        duration: 0.55,
        ease: 'power3.out',
        clearProps: 'transform',
      })
    })
    return () => mm.revert()
  }, { scope: navRef })

  useEffect(() => {
    const ids = ['top', ...links.map(([, href]) => href.slice(1))]
    const elements = ids.map(id => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el))
    if (!elements.length) return

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) {
          setActiveHref(`#${visible.target.id}`)
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
    )

    elements.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <header ref={navRef} className="nav-wrap">
      <nav className="floating-nav" aria-label="Main navigation">
        <a className="brand-mark" href="#top" aria-label="Back to top">
          <img src="/Logo Satrio · Vektor.svg" width="25" height="27" alt="" />
        </a>
        <div className="nav-links">
          {links.map(([label, href]) => (
            <a key={href} className={activeHref === href ? 'active' : ''} href={href} aria-current={activeHref === href ? 'location' : undefined}>
              {label}
            </a>
          ))}
        </div>
        <span className="canvas-pill">◉ Canvas</span>
        <a className="primary-button nav-cta" href={`mailto:${profile.email}`}>
          Get in Touch ↗
        </a>
      </nav>
    </header>
  )
}
