import { education, skills } from '../lib/cv'

export function Skills() {
  return (
    <section id="keahlian" className="mx-auto w-full max-w-6xl px-5 pb-20 pt-32">
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-muted)]">
        Frame · Keahlian
      </p>
      <h2 className="mt-2 text-4xl font-semibold tracking-[-0.02em]">Alat dan kemampuan.</h2>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((g) => (
          <div key={g.label} className="fig-frame pb-6">
            <span className="fig-frame__label">{g.label}</span>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {g.items.map((i) => (
                <li key={i} className="fig-chip normal-case tracking-normal">
                  {i}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="fig-frame mt-8">
        <span className="fig-frame__label">Pendidikan</span>
        <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-lg font-semibold tracking-tight">
            {education.school}{' '}
            <span className="text-[var(--color-muted)]">· {education.city}</span>
          </h3>
          <span className="font-mono text-[11px] text-[var(--color-muted)]">{education.period}</span>
        </div>
        <p className="mt-1 text-sm text-[var(--color-muted)]">{education.degree}</p>
        <ul className="mt-3 space-y-1.5 text-sm leading-relaxed">
          {education.points.map((p) => (
            <li key={p} className="flex gap-2">
              <span
                aria-hidden="true"
                className="mt-2 size-1 shrink-0 rounded-full bg-[var(--color-accent)]"
              />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
