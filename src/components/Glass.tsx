import type { ReactNode } from 'react'

type GlassProps = {
  children: ReactNode
  className?: string
  pill?: boolean
}

export function Glass({ children, className = '', pill = false }: GlassProps) {
  return (
    <div className={`glass ${pill ? 'glass-pill' : 'p-6'} ${className}`}>
      {children}
    </div>
  )
}
