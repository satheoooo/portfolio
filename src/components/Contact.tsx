import { profile } from '../lib/cv'

const channels = [
  { label: profile.email, href: `mailto:${profile.email}`, primary: true },
  { label: 'LinkedIn', href: profile.linkedin, primary: false },
  { label: 'Behance', href: profile.behance, primary: false },
  { label: 'GitHub', href: profile.github, primary: false },
]

export function Contact() {
  return (
    <section id="kontak" className="mx-auto w-full max-w-6xl px-5 pb-28 pt-32">
      <div className="glass overflow-hidden p-8 sm:p-12">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-muted)]">
          Frame · Kontak
        </p>
        <h2 className="mt-3 max-w-xl text-balance text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
          Ada karya? Mari bikin jelas.
        </h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--color-muted)]">
          Terbuka untuk peran produk, desain, dan front-end. Balas cepat, tanpa drama.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          {channels.map((c) =>
            c.primary ? (
              <a
                key={c.href}
                href={c.href}
                className="rounded-full bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold text-[var(--color-ink)] transition-transform hover:scale-[1.03]"
              >
                {c.label}
              </a>
            ) : (
              <a key={c.href} href={c.href} className="glass glass-pill px-6 py-3 text-sm font-medium">
                {c.label}
              </a>
            ),
          )}
        </div>
        <p className="mt-6 font-mono text-[11px] text-[var(--color-muted)]">
          {profile.location} · {profile.phone}
        </p>
      </div>
    </section>
  )
}
