import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'

export function CursorGlow() {
  const glow = useRef<HTMLDivElement>(null)
  const cursor = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.matchMedia('(pointer: coarse)').matches) return
    const glowEl = glow.current
    const cursorEl = cursor.current
    if (!glowEl || !cursorEl) return
    const glowX = gsap.quickTo(glowEl, 'x', { duration: .55, ease: 'power3.out' })
    const glowY = gsap.quickTo(glowEl, 'y', { duration: .55, ease: 'power3.out' })
    const cursorX = gsap.quickTo(cursorEl, 'x', { duration: .12, ease: 'power2.out' })
    const cursorY = gsap.quickTo(cursorEl, 'y', { duration: .12, ease: 'power2.out' })
    const move = (event: PointerEvent) => {
      glowX(event.clientX - 180); glowY(event.clientY - 180)
      cursorX(event.clientX - 6); cursorY(event.clientY - 6)
    }
    const over = (event: PointerEvent) => gsap.to(cursorEl, { scale: (event.target as Element).closest('a,button') ? 2 : 1, duration: .18 })
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerover', over, { passive: true })
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerover', over) }
  }, [])

  return <><div ref={glow} className="cursor-glow" aria-hidden="true" /><div ref={cursor} className="custom-cursor" aria-hidden="true" /></>
}
