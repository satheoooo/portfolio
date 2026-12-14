import { useRef } from 'react'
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

export default function App() {
  const page = useRef<HTMLDivElement>(null)

  return (
    <div ref={page} className="workspace">
      <DotGrid />
      <CursorGlow />
      <FloatingNav />
      <main>
        <HeroFrame />
        <CompanyMarquee />
        <SelectedWorks />
        <DesignSystemLab />
        <ExperienceGrid />
        <SkillsNotes />
        <ContactFrame />
      </main>
    </div>
  )
}
