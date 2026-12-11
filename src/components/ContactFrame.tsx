import { profile } from '../data/portfolio'

export function ContactFrame() {
  return <section id="contact" className="contact-section">
    <div className="contact-panel glass-panel">
      <p className="section-kicker">06 / CONTACT PANEL</p><h2>Let’s work together.</h2><p>Open to product design and project management opportunities.</p>
      <div className="contact-actions"><a className="primary-button" href={`mailto:${profile.email}`}>Email me ↗</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={profile.behance} target="_blank" rel="noreferrer">Behance ↗</a><a href={profile.github} target="_blank" rel="noreferrer">Github ↗</a></div>
      <footer><a href={`mailto:${profile.email}`}>{profile.email}</a><span>● BASED IN TANGERANG, INDONESIA</span></footer>
    </div>
    <div className="canvas-footer"><span>SATRIO LEHANDIKA PUTRA / 2026</span><span>END OF CANVAS □</span></div>
  </section>
}
