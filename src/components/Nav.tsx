import { profile } from '../lib/cv'

const links = [
  { label: 'Karya', href: '#karya' },
  { label: 'Pengalaman', href: '#pengalaman' },
  { label: 'Keahlian', href: '#keahlian' },
  { label: 'Kontak', href: '#kontak' },
]

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav aria-label="Navigasi utama" className="glass glass-pill mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-3 py-2">
        <a href="#atas" className="rounded-full px-3 py-2 text-sm font-semibold tracking-tight">theoo</a>
        <ul className="hidden items-center gap-1 sm:flex">
          {links.map((l) => <li key={l.href}><a href={l.href} className="block rounded-full px-3 py-2 text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]">{l.label}</a></li>)}
        </ul>
        <a href={`mailto:${profile.email}`} className="rounded-full bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-[#071322] transition-transform hover:scale-[1.03]">Hubungi saya</a>
      </nav>
    </header>
  )
}
