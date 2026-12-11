import { SectionHeading } from './Primitives'

export function DesignSystemLab() {
  return <section id="playground" className="page-section lab-section">
    <SectionHeading index="03" label="PLAYGROUND" title="Design system & motion lab." description="A component sheet for exploring states, tokens, and interaction patterns." meta="❖ 3 COMPONENT EXPLORATIONS" />
    <div className="component-sheet">
      <header><span>❖ Design_System_&_Motion_Lab</span><span>COMPONENT SHEET / V.01</span></header>
      <div className="lab-grid">
        <article className="lab-card"><p>01 / VARIANTS</p><h3>State explorer</h3><span>A primary action in three interface states.</span><div className="button-states"><button>Continue ↗</button><button>Continue ↗</button><button disabled>Continue ↗</button></div><small>PROPERTY / STATE</small></article>
        <article className="lab-card"><p>02 / COLOR TOKENS</p><h3>Token inspector</h3><span>Four workspace accents with assigned roles.</span><div className="swatches"><i /><i /><i /><i /></div><small>COLLECTION / WORKSPACE</small></article>
        <article className="lab-card"><p>03 / EASING PREVIEW</p><h3>Motion curve</h3><span>A timing study for short, responsive UI transitions.</span><div className="curve"><i /></div><small>EASE IN OUT / 240 MS</small></article>
      </div>
    </div>
  </section>
}
