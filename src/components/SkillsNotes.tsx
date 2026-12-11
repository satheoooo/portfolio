import { skillCards } from '../data/portfolio'
import { SectionHeading } from './Primitives'

export function SkillsNotes() {
  return <section id="skills" className="page-section skills-section">
    <SectionHeading index="05" label="SKILLS & NOTES" title="What I work with." description="Research the problem, align the team, and build the interface." meta="FIGJAM / WORKING NOTES" />
    <div className="skills-layout"><div className="skills-grid">{skillCards.map(([title, text, color]) => <article className="skill-card glass-panel" key={title}><i className={color} /><h3>{title}</h3><p>{text}</p></article>)}</div><aside className="working-note"><small>✎ WORKING NOTE</small><strong>A prototype makes the next conversation more concrete.</strong></aside></div>
    <p className="languages">LANGUAGES / INDONESIAN · ENGLISH</p>
  </section>
}
