import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const companyLogos = [
  { name: 'PT TOG Indonesia', src: '/logos/togi.png', width: 139, height: 50 },
  { name: 'Satu Cakrawala', text: 'Satu Cakrawala' },
  { name: 'Seeds Finance', src: '/logos/seeds.png', width: 103, height: 40 },
  { name: 'Dibimbing', src: '/logos/dibimbing.png', width: 138, height: 42 },
  { name: 'Cakrawala University', src: '/logos/cakrawala.png', width: 154, height: 42 },
  { name: 'Wellen Print', src: '/logos/wellen.png', width: 118, height: 50 },
  { name: 'AirAsia', src: '/logos/airasia.png', width: 127, height: 44 },
] as const

export function CompanyMarquee() {
  const root = useRef<HTMLElement>(null)
  const [paused, setPaused] = useState(false)
  const items = [...companyLogos, ...companyLogos]

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(['#companies-title', '.marquee'], {
        y: 18,
        autoAlpha: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: root.current,
          start: 'top 86%',
          once: true,
        },
      })
    })
    return () => mm.revert()
  }, { scope: root })

  return (
    <section ref={root} className="companies-section" aria-labelledby="companies-title">
      <h2 id="companies-title">Places I’ve previously worked.</h2>
      <div className={`marquee${paused ? ' paused' : ''}`} aria-label={companyLogos.map(c => c.name).join(', ')}>
        <button
          className="marquee-toggle"
          type="button"
          aria-label={paused ? 'Play company marquee' : 'Pause company marquee'}
          aria-pressed={paused}
          onClick={() => setPaused(value => !value)}
        >
          {paused ? '▶' : 'Ⅱ'}
        </button>
        <div className="marquee-track">
          {items.map((item, i) => {
            const duplicate = i >= companyLogos.length
            return 'src' in item ? (
              <div className="marquee-logo" key={`${item.name}-${i}`} aria-hidden={duplicate}>
                <img src={item.src} width={item.width} height={item.height} alt={duplicate ? '' : item.name} />
              </div>
            ) : (
              <span className="marquee-text" key={`${item.name}-${i}`} aria-hidden={duplicate}>
                {item.text}
              </span>
            )
          })}
        </div>
      </div>
    </section>
  )
}
