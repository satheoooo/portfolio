import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'

export function CursorGlow() {
  const cursor = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.matchMedia('(pointer: coarse)').matches) return
    const cursorEl = cursor.current
    if (!cursorEl) return
    const cursorX = gsap.quickTo(cursorEl, 'x', { duration: 0.12, ease: 'power2.out' })
    const cursorY = gsap.quickTo(cursorEl, 'y', { duration: 0.12, ease: 'power2.out' })
    const move = (event: PointerEvent) => {
      if (!cursorEl.style.opacity) gsap.set(cursorEl, { x: event.clientX, y: event.clientY, opacity: 1 })
      cursorX(event.clientX)
      cursorY(event.clientY)
    }
    const over = (event: PointerEvent) => {
      const target = event.target as Element | null
      gsap.to(cursorEl, { scale: target?.closest('a,button') ? 1.4 : 1, duration: 0.18, overwrite: 'auto' })
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerover', over, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
    }
  }, [])

  return <div ref={cursor} className="custom-cursor" aria-hidden="true" />
}
