import { experience } from '../data/portfolio'
import { SectionHeading } from './Primitives'

export function ExperienceGrid() {
  return <section id="experience" className="page-section experience-section">
    <SectionHeading index="04" label="EXPERIENCE LOG" title="Experience." description="A timeline across design, delivery, and technical operations." meta="6 ROLES / 2023–26" />
    <div className="experience-grid">{experience.map(([role, company, date, description, color]) => <article className="experience-card glass-panel" key={`${company}-${role}`}>
      <header><span className={`role-color ${color}`}>{role}</span><time>{date}</time></header><h3>{company}</h3><p>{description}</p>
    </article>)}</div>
    <div className="education-row"><b>EDUCATION</b><span>Cakrawala University, Jakarta / Bachelor of Information System and Technology</span><time>2025 – PRESENT</time></div>
  </section>
}
