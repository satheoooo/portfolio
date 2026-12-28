import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { ActionArrow, SectionHeading } from './Primitives'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const tokens = [
  { hex: '#4D49FC', name: 'Electric Indigo' },
  { hex: '#00B6FF', name: 'Figma Cyan' },
  { hex: '#24CB71', name: 'Figma Green' },
  { hex: '#FF7237', name: 'Figma Orange' },
] as const

export function DesignSystemLab() {
  const root = useRef<HTMLElement>(null)
  const [state, setState] = useState<'default' | 'hover' | 'disabled'>('default')
  const [copyStatus, setCopyStatus] = useState('Click a color to copy its hex value.')
  const [exploded, setExploded] = useState(false)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.component-sheet', {
        y: 20,
        autoAlpha: 0,
        duration: 0.5,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.component-sheet',
          start: 'top 85%',
          once: true,
        },
      })
    })
    return () => mm.revert()
  }, { scope: root })

  const copyToken = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex)
      setCopyStatus(`Copied ${hex}`)
    } catch {
      setCopyStatus(`Copy unavailable. Select the hex value ${hex} below the swatch.`)
    }
  }

  return (
    <section ref={root} id="playground" className="page-section lab-section">
      <SectionHeading
        index="03"
        label="PLAYGROUND"
        title="Design system & motion lab."
        description="Try button states, copy color tokens, and see how a component fits together."
        meta="❖ 3 COMPONENT EXPLORATIONS"
      />
      <div className="component-sheet">
        <header>
          <span>Portfolio / UI kit</span>
          <a href="https://styles.refero.design/style/5fd3b3b4-02ab-456a-87aa-e4395636b671" target="_blank" rel="noreferrer">Figma style reference <ActionArrow /></a>
        </header>
        <div className="lab-grid">
          <article className="lab-card">
            <p className="lab-kicker">❖  01 / VARIANTS</p>
            <h3>State explorer</h3>
            <span>A primary action in three interface states.</span>
            <div className="button-states">
              <div className="state-col">
                <button
                  type="button"
                  className={`state-btn default${state === 'default' ? ' active-ring' : ''}`}
                  aria-label="Inspect default state"
                  aria-pressed={state === 'default'}
                  onClick={() => setState('default')}
                >
                  Continue <ActionArrow />
                </button>
                <span className="state-name">Default</span>
              </div>
              <div className="state-col">
                <button
                  type="button"
                  className={`state-btn hover${state === 'hover' ? ' active-ring' : ''}`}
                  aria-label="Inspect hover state"
                  aria-pressed={state === 'hover'}
                  onClick={() => setState('hover')}
                >
                  Continue <ActionArrow />
                </button>
                <span className="state-name">Hover</span>
              </div>
              <div className="state-col">
                <button
                  type="button"
                  className={`state-btn disabled${state === 'disabled' ? ' active-ring' : ''}`}
                  aria-label="Inspect disabled state"
                  aria-pressed={state === 'disabled'}
                  onClick={() => setState('disabled')}
                >
                  Continue <ActionArrow />
                </button>
                <span className="state-name">Disabled</span>
              </div>
            </div>
            <small className="lab-pill">PROPERTY / STATE: {state.toUpperCase()}</small>
          </article>

          <article className="lab-card">
            <p className="lab-kicker">❖  02 / COLOR TOKENS</p>
            <h3>Token inspector</h3>
            <span>Explore four brand colors from Figma’s palette.</span>
            <div className="swatches">
              {tokens.map(token => (
                <div className="swatch-item" key={token.hex}>
                  <button
                    type="button"
                    style={{ backgroundColor: token.hex }}
                    aria-label={`Copy ${token.name} token`}
                    title={token.name}
                    onClick={() => copyToken(token.hex)}
                  />
                  <span>{token.hex}</span>
                </div>
              ))}
            </div>
            <small className="lab-pill" role="status">{copyStatus}</small>
          </article>

          <article className="lab-card depth-card">
            <div className="depth-controls">
              <p className="lab-kicker">❖  03 / SPATIAL DESIGN</p>
              <h3>Behind the interface.</h3>
              <span>See how three layers fit together to form a single component.</span>
              <button type="button" className="depth-toggle" aria-controls="depth-demo" aria-pressed={exploded} onClick={() => setExploded(value => !value)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" /></svg>
                {exploded ? 'Assemble component' : 'Explore layers'}
                <span aria-hidden="true"><ActionArrow direction={exploded ? 'down-left' : 'up-right'} /></span>
              </button>
            </div>
            <div id="depth-demo" className={`depth-stage${exploded ? ' is-exploded' : ''}`}>
              <div className="depth-stage-grid" />
              <span className="depth-coordinate" aria-live="polite">{exploded ? 'LAYERS / SEPARATED' : 'COMPONENT / ASSEMBLED'}</span>
              <div className="depth-stack" aria-hidden="true">
                <div className="depth-layer depth-foundation"><span>01 / FOUNDATION</span></div>
                <div className="depth-layer depth-surface"><span>02 / SURFACE</span></div>
                <div className="depth-layer depth-content">
                  <div className="depth-mini-header"><i /> Workspace <span><ActionArrow /></span></div>
                  <div className="depth-mini-body"><i /><div><b /><b /><b /></div></div>
                  <div className="depth-mini-footer"><span>Ready to build</span><i><ActionArrow /></i></div>
                </div>
              </div>
              <dl className="depth-legend">
                <div><dt>Content</dt><dd>Text and icons</dd></div>
                <div><dt>Surface</dt><dd>Fill and border</dd></div>
                <div><dt>Foundation</dt><dd>Shape and shadow</dd></div>
              </dl>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
