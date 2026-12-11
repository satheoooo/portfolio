import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'

/**
 * Blue glow that trails the pointer, plus a slow parallax on the auroras.
 * Pointer position is read once per rAF via quickTo, so nothing re-renders.
 */
export function CursorGlow() {
  const glow = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const el = glow.current
    if (!el || reduce) return

    const xTo = gsap.quickTo(el, 'x', { duration: 0.55, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.55, ease: 'power3.out' })

    const move = (e: PointerEvent) => {
      xTo(e.clientX - 220)
      yTo(e.clientY - 220)
    }

    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return (
    <div
      ref={glow}
      data-glow
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 -z-10 hidden size-[440px] rounded-full bg-[radial-gradient(circle,var(--color-accent)_0%,transparent_62%)] opacity-25 blur-3xl md:block"
    />
  )
}
