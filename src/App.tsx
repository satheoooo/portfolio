import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FloatingNav } from './components/FloatingNav'
import { HeroFrame } from './components/HeroFrame'
import { CompanyMarquee } from './components/CompanyMarquee'
import { SelectedWorks } from './components/SelectedWorks'
import { DesignSystemLab } from './components/DesignSystemLab'
import { ExperienceGrid } from './components/ExperienceGrid'
import { SkillsNotes } from './components/SkillsNotes'
import { ContactFrame } from './components/ContactFrame'
import { CursorGlow } from './components/CursorGlow'
import { DotGrid } from './components/DotGrid'
import { CaseStudyPage } from './pages/CaseStudyPage'
import { BrandGallery } from './components/BrandGallery'
import { brandGallerySlug, works } from './data/portfolio'

function getSlugFromHash() {
  const match = window.location.hash.match(/^#case-study\/([a-z0-9-]+)$/i)
  return match ? match[1] : null
}

export default function App() {
  const page = useRef<HTMLDivElement>(null)
  const [activeSlug, setActiveSlug] = useState<string | null>(() => getSlugFromHash())

  useEffect(() => {
    const onHashChange = () => setActiveSlug(getSlugFromHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({ anchors: { duration: 0.85 }, autoRaf: false })
      const tick = (seconds: number) => lenis.raf(seconds * 1000)
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(tick)
      return () => {
        gsap.ticker.remove(tick)
        lenis.destroy()
      }
    })
    return () => media.revert()
  }, [activeSlug])

  const activeWork = activeSlug ? works.find(w => w.slug === activeSlug) : undefined

  const openCaseStudy = (slug: string) => {
    window.location.hash = `#case-study/${slug}`
    setActiveSlug(slug)
  }

  const closeCaseStudy = () => {
    window.location.hash = '#works'
    setActiveSlug(null)
    window.setTimeout(() => {
      document.getElementById('works')?.scrollIntoView({ behavior: 'instant' })
    }, 20)
  }

  return (
    <div ref={page} className="workspace">
      <CursorGlow />
      {activeWork ? (
        <main>
          {activeWork.slug === brandGallerySlug
            ? <BrandGallery work={activeWork} onBack={closeCaseStudy} />
            : <CaseStudyPage work={activeWork} onBack={closeCaseStudy} />}
        </main>
      ) : (
        <>
          <FloatingNav />
          <main>
            <div className="intro-canvas">
              <DotGrid />
              <HeroFrame />
              <CompanyMarquee />
            </div>
            <SelectedWorks onOpenCaseStudy={openCaseStudy} />
            <DesignSystemLab />
            <ExperienceGrid />
            <SkillsNotes />
            <ContactFrame />
          </main>
        </>
      )}
    </div>
  )
}
