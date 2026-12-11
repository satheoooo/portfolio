import { useState } from 'react'
import { companies } from '../data/portfolio'

export function CompanyMarquee() {
  const [paused, setPaused] = useState(false)
  return <section className="companies-section" aria-labelledby="companies-title">
    <h2 id="companies-title">Where I’ve worked.</h2>
    <div className={`marquee${paused ? ' paused' : ''}`} aria-label={companies.join(', ')}>
      <button className="marquee-toggle" type="button" aria-label={paused ? 'Play company marquee' : 'Pause company marquee'} aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? '▶' : 'Ⅱ'}</button>
      <div className="marquee-track">{[...companies, ...companies].map((name, i) => <span key={`${name}-${i}`} aria-hidden={i >= companies.length}>{name}</span>)}</div>
    </div>
  </section>
}
