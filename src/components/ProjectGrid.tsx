import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

type Cat = 'Semua' | 'Product' | 'Web' | 'Video'

type Note = {
  id: string
  title: string
  kind: string
  year: string
  outcome: string
  stack: string[]
  cat: Exclude<Cat, 'Semua'>
  tone: string
}

const notes: Note[] = [
  {
    id: 'kunci-karya',
    title: 'KunciKarya',
    kind: 'Micro-SaaS · Client portal',
    year: '2026',
    outcome: 'Serah terima file HD dengan gembok pembayaran QRIS/VA.',
    stack: ['Laravel Rust', 'React', 'PostgreSQL'],
    cat: 'Product',
    tone: 'note--sky',
  },
  {
    id: 'konten-clips',
    title: 'Konten.com Clips',
    kind: 'Short-form video',
    year: '2026',
    outcome: 'Ratusan klip vertikal untuk TikTok, Reels, dan Shorts.',
    stack: ['Premiere', 'CapCut'],
    cat: 'Video',
    tone: 'note--amber',
  },
  {
    id: 'portfolio',
    title: 'Portofolio Blue Glass',
    kind: 'Web · Design engineering',
    year: '2026',
    outcome: 'Halaman ini: kaca biru di atas kanvas gelap, tanpa mengorbankan keterbacaan.',
    stack: ['React', 'TypeScript', 'GSAP'],
    cat: 'Web',
    tone: 'note--lilac',
  },
]

const cats: Cat[] = ['Semua', 'Product', 'Web', 'Video']

export function ProjectGrid() {
  const [active, setActive] = useState<Cat>('Semua')
  const list = useRef<HTMLUListElement>(null)
  const shown = notes.filter((n) => active === 'Semua' || n.cat === active)

  useGSAP(
    () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const cards = gsap.utils.toArray<HTMLElement>('[data-note]')
      if (!cards.length || reduce) return

      gsap.fromTo(
        cards,
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: list.current, start: 'top 85%', once: true },
        },
      )
    },
    { scope: list, dependencies: [active], revertOnUpdate: true },
  )

  return (
    <section id="karya" className="relative mx-auto w-full max-w-6xl px-5 pb-20 pt-32">
      {/* something for the glass to refract */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-24 h-[420px] bg-[radial-gradient(55%_90%_at_50%_10%,rgb(59_124_255_/_0.38),transparent_72%)]"
      />
      <div className="relative z-10 mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-muted)]">
            Frame · Karya terpilih
          </p>
          <h2 className="mt-2 text-4xl font-semibold tracking-[-0.02em]">Selected works</h2>
          <p className="mt-2 max-w-lg text-sm text-[var(--color-muted)]">Bagian ini masih berupa template, detail proyek akan diperbarui.</p>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Kategori karya">
          {cats.map((c) => {
            const on = c === active
            return (
              <button
                key={c}
                type="button"
                aria-pressed={on}
                onClick={() => setActive(c)}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all duration-300 ${
                  on
                    ? 'chip-on border-[var(--color-accent)] bg-[var(--color-accent)] text-white'
                    : 'border-white/15 text-[var(--color-muted)] hover:border-white/35 hover:text-[var(--color-ink)]'
                }`}
              >
                {c}
              </button>
            )
          })}
        </div>
      </div>

      <ul ref={list} className="relative z-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <li key={p.id} data-note className={`note ${p.tone}`}>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-70">
                {p.year} · {p.cat}
              </span>
              <span aria-hidden="true" className="font-mono text-xs opacity-50">
                ✦
              </span>
            </div>
            <h3 className="mt-3 text-xl font-semibold tracking-tight text-balance">{p.title}</h3>
            <p className="note-sub mt-1 font-mono text-[10px] uppercase tracking-[0.14em]">
              {p.kind}
            </p>
            <p className="mt-4 text-sm leading-relaxed">{p.outcome}</p>
            <ul className="mt-6 flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <li
                  key={s}
                  className="rounded-md bg-[#101828]/8 px-2 py-0.5 text-[11px] font-medium ring-1 ring-[#101828]/15"
                >
                  {s}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  )
}
