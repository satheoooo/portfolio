import { useState, type MouseEvent, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { profile, type WorkItem } from '../data/portfolio'

const arrowAngles = { 'up-right': 0, 'down-right': 90, down: 135, 'down-left': 180, left: 225 }

export function ActionArrow({ direction = 'up-right' }: { direction?: keyof typeof arrowAngles }) {
  return (
    <svg className="action-arrow" width="1em" height="1em" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path transform={`rotate(${arrowAngles[direction]} 8 8)`} d="M3.5 12.5l9-9m-9 0h9v9" />
    </svg>
  )
}

export function SectionHeading({ index, label, title, description, meta }: { index: string; label: string; title: string; description?: string; meta?: string }) {
  return <header className="section-heading">
    <div>
      <p className="section-kicker">{index} / {label}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
    {meta && <p className="section-meta">{meta}</p>}
  </header>
}

export function ProjectFooter({ work, onBack, children }: { work: WorkItem; onBack: () => void; children?: ReactNode }) {
  return (
    <footer className="cs-footer">
      <h3>{work.invitation}</h3>
      <div className="cs-cta-row">
        <a className="primary-button" href={`mailto:${profile.email}`}>
          Discuss a project <ActionArrow />
        </a>
        {children}
        <button type="button" className="secondary-button" onClick={onBack}>
          <ActionArrow direction="left" /> Back to Selected Works
        </button>
      </div>
    </footer>
  )
}

export function GlassPanel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`glass-panel ${className}`}>{children}</div>
}

export function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode'
  const theme = dark ? 'light' : 'dark'

  function applyTheme() {
    document.documentElement.classList.replace(dark ? 'dark' : 'light', theme)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#ffffff' : '#0d0e11')
    setDark(!dark)
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Storage can be disabled in private browsing.
    }
  }

  async function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      applyTheme()
      return
    }

    const button = event.currentTarget
    // Prepare the new portrait before the browser captures the circular reveal.
    const image = document.querySelector<HTMLImageElement>(`[data-theme-image="${theme}"]`)
    if (image) await image.decode().catch(() => undefined)
    if (!button.isConnected || document.documentElement.classList.contains(theme)) return

    const { left, top, width, height } = button.getBoundingClientRect()
    const x = left + width / 2
    const y = top + height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    const transition = document.startViewTransition(() => flushSync(applyTheme))
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 740, easing: 'cubic-bezier(.32, .18, .55, 1)', pseudoElement: '::view-transition-new(root)' },
      )
    }, () => {
      // A second toggle can skip the previous transition before it starts.
    })
  }

  return (
    <button type="button" className="theme-toggle" aria-label={label} title={label} onClick={toggleTheme}>
      <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {dark ? <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
        </> : <path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z" />}
      </svg>
    </button>
  )
}
