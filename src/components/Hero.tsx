import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { profile } from '../lib/cv'
import { Lanyard } from './Lanyard'

gsap.registerPlugin(useGSAP)

export function Hero() {
  const hero = useRef<HTMLElement>(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-hero-copy] > *', { y: 22, opacity: 0, duration: 0.75, stagger: 0.09, ease: 'power3.out' })
      gsap.from('[data-hero-visual]', { scale: 0.94, opacity: 0, duration: 1, delay: 0.18, ease: 'power3.out' })
    })
    return () => mm.revert()
  }, { scope: hero })

  return (
    <section ref={hero} id="atas" className="relative mx-auto flex min-h-svh w-full max-w-6xl flex-col justify-center px-5 pb-20 pt-32">
      <div className="grid items-center gap-12 md:grid-cols-[1.5fr_1fr]">
        <div data-hero-copy>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)]">{profile.roles.join(' · ')}</p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)]">{profile.location} · Terbuka untuk peluang</p>
          <h1 className="mt-6 max-w-4xl text-balance text-[clamp(2.3rem,7vw,5rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
            Bridging Product Strategy, Scalable UI/UX, and Front-End Execution.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">{profile.about}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#karya" className="rounded-full bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold text-[#071322] transition-transform hover:scale-[1.03]">Lihat karya</a>
            <a href={profile.cv} download="SATRIO_LEHANDIKA_PUTRA_CV_2026_NEW.pdf" className="glass glass-pill px-6 py-3 text-sm font-medium">Download CV (PDF)</a>
            <a href={profile.behance} target="_blank" rel="noreferrer" className="px-2 py-3 text-sm text-[var(--color-muted)] underline-offset-4 hover:underline">Behance</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="px-2 py-3 text-sm text-[var(--color-muted)] underline-offset-4 hover:underline">LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="px-2 py-3 text-sm text-[var(--color-muted)] underline-offset-4 hover:underline">GitHub</a>
          </div>
        </div>
        <div data-hero-visual><Lanyard /></div>
      </div>
      <dl className="relative z-10 mt-14 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-3">
        {[
          ['7 peran', 'Magang & organisasi', 'note--mint'],
          ['20+ layar', 'Mockup high-fidelity', 'note--lilac'],
          ['15+ komponen', 'Design system dibangun', 'note--amber'],
        ].map(([big, small, tone]) => <div key={small} className={`note ${tone} px-4 py-3.5`}><dt className="text-lg font-semibold tracking-tight">{big}</dt><dd className="note-sub mt-0.5 text-xs">{small}</dd></div>)}
      </dl>
    </section>
  )
}
