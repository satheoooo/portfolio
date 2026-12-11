import { experience } from '../lib/cv'

export function Experience() {
  return (
    <section id="pengalaman" className="mx-auto w-full max-w-6xl px-5 pb-20 pt-32">
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-muted)]">
        Frame · Pengalaman
      </p>
      <h2 className="mt-2 text-4xl font-semibold tracking-[-0.02em]">Yang sudah dikerjakan.</h2>

      <ol className="mt-10 space-y-5">
        {experience.map((s) => (
          <li key={`${s.company}-${s.title}`} className="fig-frame">
            <span className="fig-frame__label">
              {s.current ? 'Sekarang · ' : ''}
              {s.period}
            </span>
            <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 className="text-lg font-semibold tracking-tight">{s.title}</h3>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-muted)]">
                  {s.company}
                </p>
              </div>
              {s.current && (
                <span className="chip-on rounded-full bg-[var(--color-accent)] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
                  Sekarang
                </span>
              )}
            </div>
            <ul className="mt-4 space-y-1.5 text-sm leading-relaxed text-[var(--color-muted)]">
              {s.points.map((p) => (
                <li key={p} className="flex gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1 shrink-0 rounded-full bg-[var(--color-accent)]"
                  />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  )
}
