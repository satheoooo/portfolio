import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const companyLogos = [
  { name: 'PT TOG Indonesia', src: '/logos/togi.webp', width: 139, height: 50 },
  { name: 'Satu Cakrawala', text: 'Satu Cakrawala' },
  { name: 'Seeds Finance', src: '/logos/seeds.svg', width: 103, height: 40 },
  { name: 'Dibimbing', src: '/logos/dibimbing.webp', width: 174, height: 40 },
  { name: 'Cakrawala University', src: '/logos/cakrawala.webp', width: 154, height: 42 },
  { name: 'Wellen Print', src: '/logos/wellen.png', width: 118, height: 50 },
  { name: 'AirAsia', src: '/logos/airasia.webp', width: 72, height: 69 },
] as const

export function CompanyMarquee() {
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState<number | null>(null)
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
      <svg width="0" height="0" aria-hidden="true">
        <filter id="logo-dark-ink" colorInterpolationFilters="sRGB">
          {/* Only replace ink where all three channels are dark. Keep the original alpha and brand accents. */}
          <feComponentTransfer>
            <feFuncR type="discrete" tableValues="1 1 0 0 0" />
            <feFuncG type="discrete" tableValues="1 1 0 0 0" />
            <feFuncB type="discrete" tableValues="1 1 0 0 0" />
          </feComponentTransfer>
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1 1 1 0 -2" />
          <feComposite in2="SourceGraphic" operator="atop" />
        </filter>
      </svg>
      <div className="marquee" role="group" aria-label="Company logos">
        <div className="marquee-track">
          {items.map((item, i) => (
            <button
              type="button"
              className="marquee-logo"
              key={i}
              data-company={item.name}
              tabIndex={i < companyLogos.length ? 0 : -1}
              aria-pressed={active === i}
              onPointerEnter={event => { if (event.pointerType === 'mouse') setActive(i) }}
              onPointerLeave={event => { if (event.pointerType === 'mouse') setActive(null) }}
              onFocus={event => {
                if (!event.currentTarget.matches(':focus-visible')) return
                event.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' })
                setActive(i)
              }}
              onBlur={() => setActive(null)}
              onClick={event => {
                if (event.nativeEvent instanceof PointerEvent && event.nativeEvent.pointerType === 'mouse') return
                event.currentTarget.focus({ preventScroll: true })
                setActive(active === i ? null : i)
              }}
            >
              {'src' in item ? (
                <img src={item.src} width={item.width} height={item.height} alt={item.name} />
              ) : item.text}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
