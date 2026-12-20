import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { SectionHeading } from './Primitives'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const tokens = [
  { hex: '#0D99FF', label: 'Copy blue token', className: 'swatch-blue' },
  { hex: '#9747FF', label: 'Copy purple token', className: 'swatch-purple' },
  { hex: '#0AE448', label: 'Copy green token', className: 'swatch-green' },
  { hex: '#FFCD29', label: 'Copy yellow token', className: 'swatch-yellow' },
] as const

export function DesignSystemLab() {
  const root = useRef<HTMLElement>(null)
  const [state, setState] = useState<'default' | 'hover' | 'disabled'>('default')
  const [copied, setCopied] = useState<string | null>(null)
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

      const cards = gsap.utils.toArray<HTMLElement>('.lab-card')
      gsap.from(cards, {
        y: 16,
        autoAlpha: 0,
        duration: 0.45,
        stagger: 0.09,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.lab-grid',
          start: 'top 86%',
          once: true,
        },
      })

      const cleanups = cards.map(card => {
        const yTo = gsap.quickTo(card, 'y', { duration: 0.22, ease: 'power2.out' })
        const onEnter = () => yTo(-4)
        const onLeave = () => yTo(0)
        card.addEventListener('pointerenter', onEnter)
        card.addEventListener('pointerleave', onLeave)
        return () => {
          card.removeEventListener('pointerenter', onEnter)
          card.removeEventListener('pointerleave', onLeave)
        }
      })
      return () => cleanups.forEach(fn => fn())
    })
    return () => mm.revert()
  }, { scope: root })

  const copyToken = (hex: string) => {
    navigator.clipboard?.writeText(hex)
    setCopied(hex)
    window.setTimeout(() => setCopied(current => (current === hex ? null : current)), 1400)
  }

  return (
    <section ref={root} id="playground" className="page-section lab-section">
      <SectionHeading
        index="03"
        label="PLAYGROUND"
        title="Design system & motion lab."
        description="A component sheet for exploring states, tokens, and interaction patterns."
        meta="❖ 3 COMPONENT EXPLORATIONS"
      />
      <div className="component-sheet">
        <header>
          <span>❖ Design_System_&_Motion_Lab</span>
          <span>COMPONENT SHEET / V.01</span>
        </header>
        <div className="lab-grid">
          <article className="lab-card">
            <p className="lab-kicker purple">❖  01 / VARIANTS</p>
            <h3>State explorer</h3>
            <span>A primary action in three interface states.</span>
            <div className="button-states">
              <div className="state-col">
                <button
                  type="button"
                  className={`state-btn default${state === 'default' ? ' active-ring' : ''}`}
                  aria-pressed={state === 'default'}
                  onClick={() => setState('default')}
                >
                  Continue ↗
                </button>
                <span className="state-name">Default</span>
              </div>
              <div className="state-col">
                <button
                  type="button"
                  className={`state-btn hover${state === 'hover' ? ' active-ring' : ''}`}
                  aria-pressed={state === 'hover'}
                  onClick={() => setState('hover')}
                >
                  Continue ↗
                </button>
                <span className="state-name">Hover</span>
              </div>
              <div className="state-col">
                <button
                  type="button"
                  className={`state-btn disabled${state === 'disabled' ? ' active-ring' : ''}`}
                  aria-pressed={state === 'disabled'}
                  onClick={() => setState('disabled')}
                >
                  Continue ↗
                </button>
                <span className="state-name">Disabled</span>
              </div>
            </div>
            <small className="lab-pill purple">PROPERTY / STATE: {state.toUpperCase()}</small>
          </article>

          <article className="lab-card">
            <p className="lab-kicker blue">❖  02 / COLOR TOKENS</p>
            <h3>Token inspector</h3>
            <span>Four workspace accents with assigned roles.</span>
            <div className="swatches">
              {tokens.map(token => (
                <div className="swatch-item" key={token.hex}>
                  <button
                    type="button"
                    className={token.className}
                    aria-label={token.label}
                    onClick={() => copyToken(token.hex)}
                  />
                  <span>{token.hex}</span>
                </div>
              ))}
            </div>
            <small className="lab-pill blue">{copied ? `COPIED / ${copied}` : 'COLLECTION / WORKSPACE'}</small>
          </article>

          <article className="lab-card depth-card">
            <div className="depth-controls">
              <p className="lab-kicker green">❖  03 / SPATIAL DESIGN</p>
              <h3>Behind the interface.</h3>
              <span>See how three layers fit together to form a single component.</span>
              <button type="button" className="depth-toggle" aria-controls="depth-demo" onClick={() => setExploded(value => !value)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" /></svg>
                {exploded ? 'Assemble component' : 'Explore layers'}
                <span aria-hidden="true">{exploded ? '↙' : '↗'}</span>
              </button>
            </div>
            <div id="depth-demo" className={`depth-stage${exploded ? ' is-exploded' : ''}`}>
              <div className="depth-stage-grid" />
              <span className="depth-coordinate" aria-live="polite">{exploded ? 'LAYERS / SEPARATED' : 'COMPONENT / ASSEMBLED'}</span>
              <div className="depth-stack" aria-hidden="true">
                <div className="depth-layer depth-foundation"><span>01 / FOUNDATION</span></div>
                <div className="depth-layer depth-surface"><span>02 / SURFACE</span></div>
                <div className="depth-layer depth-content">
                  <div className="depth-mini-header"><i /> Workspace <span>↗</span></div>
                  <div className="depth-mini-body"><i /><div><b /><b /><b /></div></div>
                  <div className="depth-mini-footer"><span>Ready to build</span><i>→</i></div>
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
