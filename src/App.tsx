import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { FloatingNav } from './components/FloatingNav'
import { HeroFrame } from './components/HeroFrame'
import { CompanyMarquee } from './components/CompanyMarquee'
import { SelectedWorks } from './components/SelectedWorks'
import { DesignSystemLab } from './components/DesignSystemLab'
import { ExperienceGrid } from './components/ExperienceGrid'
import { SkillsNotes } from './components/SkillsNotes'
import { ContactFrame } from './components/ContactFrame'
import { CursorGlow } from './components/CursorGlow'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function App() {
  const page = useRef<HTMLDivElement>(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('.page-section, .companies-section, .contact-section').forEach(section => {
        gsap.from(section.children, { y: 38, autoAlpha: 0, duration: .75, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: section, start: 'top 82%', once: true } })
      })
    })
    return () => mm.revert()
  }, { scope: page })

  return <div ref={page} className="workspace">
    <div className="dot-grid" aria-hidden="true" />
    <CursorGlow />
    <FloatingNav />
    <main><HeroFrame /><CompanyMarquee /><SelectedWorks /><DesignSystemLab /><ExperienceGrid /><SkillsNotes /><ContactFrame /></main>
  </div>
}
