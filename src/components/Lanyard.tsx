import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { profile } from '../lib/cv'

/**
 * Badge on a lanyard. Straps, clip and card are ONE assembly pivoting from the
 * strap anchor, so the cord swings with the card. Draggable, springs back.
 */
export function Lanyard() {
  const [photo, setPhoto] = useState(true)
  const asm = useRef<HTMLDivElement>(null)
  const drag = useRef({ active: false, startX: 0, x: 0 })

  useGSAP(
    () => {
      const el = asm.current
      if (!el) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      // idle sway, killed on first touch
      const sway = gsap.to(el, {
        rotation: 1.6,
        duration: 2.6,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })

      const clamp = gsap.utils.clamp(-70, 70)
      const down = (e: PointerEvent) => {
        sway.kill()
        drag.current.active = true
        drag.current.startX = e.clientX - drag.current.x
      }
      const move = (e: PointerEvent) => {
        if (!drag.current.active) return
        drag.current.x = clamp(e.clientX - drag.current.startX)
        gsap.to(el, { x: drag.current.x, rotation: drag.current.x / 6, duration: 0.15, ease: 'none' })
      }
      const up = () => {
        if (!drag.current.active) return
        drag.current.active = false
        drag.current.x = 0
        gsap.to(el, { x: 0, rotation: 0, duration: 1.1, ease: 'elastic.out(1, 0.35)' })
      }

      const card = el.querySelector<HTMLElement>('[data-badge]')
      card?.addEventListener('pointerdown', down)
      window.addEventListener('pointermove', move)
      window.addEventListener('pointerup', up)
      window.addEventListener('pointercancel', up)

      return () => {
        sway.kill()
        card?.removeEventListener('pointerdown', down)
        window.removeEventListener('pointermove', move)
        window.removeEventListener('pointerup', up)
        window.removeEventListener('pointercancel', up)
      }
    },
    { scope: asm },
  )

  return (
    <div className="relative mx-auto w-[210px] select-none sm:w-[240px]">
      <div ref={asm} className="origin-top">
        {/* straps + clip inside the moving assembly */}
        <div aria-hidden className="relative mx-auto h-28 w-full">
          <span className="absolute left-1/2 top-0 h-28 w-[3px] origin-top -translate-x-[14px] rotate-[7deg] rounded-full bg-gradient-to-b from-[var(--color-accent)] to-[var(--color-cyan)] opacity-90 shadow-[0_0_12px_rgb(59_124_255/.6)]" />
          <span className="absolute left-1/2 top-0 h-28 w-[3px] origin-top translate-x-[11px] -rotate-[7deg] rounded-full bg-gradient-to-b from-[var(--color-accent)] to-[var(--color-cyan)] opacity-90 shadow-[0_0_12px_rgb(59_124_255/.6)]" />
        </div>
        <div
          aria-hidden
          className="relative mx-auto -mt-1 h-2.5 w-9 rounded-full bg-white/70 shadow-[0_2px_6px_rgb(0_0_0/.5)]"
        />

        <div
          data-badge
          role="button"
          tabIndex={0}
          aria-label="Kartu nama, tarik ke samping"
          onKeyDown={(e) => {
            const el = asm.current
            if (!el) return
            if (e.key === 'ArrowLeft') gsap.to(el, { x: '-=20', duration: 0.3 })
            if (e.key === 'ArrowRight') gsap.to(el, { x: '+=20', duration: 0.3 })
            if (e.key === 'Escape') gsap.to(el, { x: 0, rotation: 0, duration: 0.6 })
          }}
          className="glass relative -mt-1 cursor-grab touch-none p-2.5 outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] active:cursor-grabbing"
        >
          <div className="aspect-[3/4] overflow-hidden rounded-xl bg-[#0f1117]">
            {photo ? (
              <img
                src="/foto.jpg"
                alt={`Foto ${profile.name}`}
                draggable={false}
                className="h-full w-full object-cover"
                onError={() => setPhoto(false)}
              />
            ) : (
              <div className="grid h-full place-items-center bg-[radial-gradient(circle_at_30%_20%,rgb(59_124_255/.4),transparent_62%)]">
                <span className="font-mono text-4xl font-semibold tracking-tight text-[var(--color-accent-soft)]">
                  SLP
                </span>
              </div>
            )}
          </div>
          <div className="mt-2.5 px-1">
            <p className="truncate text-sm font-semibold tracking-tight">{profile.short}</p>
            <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--color-muted)]">
              UI/UX · PM · FE
            </p>
          </div>
        </div>
      </div>

      <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-muted)]">
        Tarik kartunya
      </p>
    </div>
  )
}
