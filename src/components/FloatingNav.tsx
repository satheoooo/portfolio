import { profile } from '../data/portfolio'

const links = [['Works', '#works'], ['Playground', '#playground'], ['Experience', '#experience'], ['Skills', '#skills'], ['Contact', '#contact']]

export function FloatingNav() {
  return <header className="nav-wrap">
    <nav className="floating-nav" aria-label="Main navigation">
      <a className="brand-mark" href="#top" aria-label="Back to top"><img src="/Logo Satrio · Vektor.svg" width="25" height="27" alt="" /></a>
      <div className="nav-links">{links.map(([label, href], i) => <a key={href} className={i === 0 ? 'active' : ''} href={href}>{label}</a>)}</div>
      <span className="canvas-pill">◉ Canvas</span>
      <a className="primary-button nav-cta" href={`mailto:${profile.email}`}>Get in Touch ↗</a>
    </nav>
  </header>
}
