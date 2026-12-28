import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { ActionArrow, ThemeToggle } from './Primitives'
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
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const [activeHref, setActiveHref] = useState<string>('#top')

  useGSAP(() => {
    if (!location.hash || location.hash === '#top') return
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

  useEffect(() => {
    if (!menuOpen) return
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setMenuOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }
    window.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  return (
    <header ref={navRef} className="nav-wrap">
      <nav className="floating-nav" aria-label="Main navigation">
        <a className="brand-mark" href="#top" aria-label="Back to top" onClick={() => setMenuOpen(false)}>
          <img src="/Logo Satrio · Vektor.svg" width="25" height="27" alt="" />
        </a>
        <button
          ref={menuButton}
          className="nav-menu-button"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="navigation-links"
          onClick={() => setMenuOpen(open => !open)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d={menuOpen ? 'M6 6l12 12M6 18L18 6' : 'M4 6h16M4 12h16M4 18h16'} />
          </svg>
        </button>
        <div id="navigation-links" className={`nav-links${menuOpen ? ' is-open' : ''}`}>
          {links.map(([label, href]) => (
            <a key={href} className={activeHref === href ? 'active' : ''} href={href} onClick={() => setMenuOpen(false)} aria-current={activeHref === href ? 'location' : undefined}>
              {label}
            </a>
          ))}
        </div>
        <ThemeToggle />
        <a className="primary-button nav-cta" href={`mailto:${profile.email}`}>
          Get in Touch <ActionArrow />
        </a>
      </nav>
    </header>
  )
}
