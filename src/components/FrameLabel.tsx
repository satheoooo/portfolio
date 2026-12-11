/** FigJam frame label: tiny gray caption sitting above a frame. */
export function FrameLabel({ children }: { children: string }) {
  return (
    <p className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-muted)]">
      <span aria-hidden className="inline-block size-1.5 rounded-[2px] bg-[var(--color-muted)]/60" />
      {children}
    </p>
  )
}
