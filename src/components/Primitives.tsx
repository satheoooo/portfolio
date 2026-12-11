import type { ReactNode } from 'react'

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

export function GlassPanel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`glass-panel ${className}`}>{children}</div>
}
