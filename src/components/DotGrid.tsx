import { useEffect, useRef } from 'react'

interface Dot {
  bx: number
  by: number
  dx: number
  dy: number
}

export function DotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas?.parentElement) return
    const intro = canvas.parentElement
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const interactive = window.matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)')
    const spacing = 24
    const radius = 115
    const maxPush = 20

    let width = 0
    let height = 0
    let dots: Dot[] = []
    let mouseX = -9999
    let mouseY = -9999
    let rafId = 0

    const buildGrid = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = intro.clientWidth
      height = intro.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      dots = []
      for (let y = spacing / 2; y < height + spacing; y += spacing) {
        for (let x = spacing / 2; x < width + spacing; x += spacing) {
          dots.push({ bx: x, by: y, dx: 0, dy: 0 })
        }
      }
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height)
      let moving = false
      const rSq = radius * radius

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i]
        const vx = d.bx - mouseX
        const vy = d.by - mouseY
        const distSq = vx * vx + vy * vy

        let tx = 0
        let ty = 0
        let alpha = 0.16

        if (distSq < rSq && distSq > 0.01) {
          const dist = Math.sqrt(distSq)
          const strength = 1 - dist / radius
          const push = strength * strength * maxPush
          tx = (vx / dist) * push
          ty = (vy / dist) * push
          alpha = 0.16 + strength * 0.28
        }

        if (Math.abs(tx - d.dx) + Math.abs(ty - d.dy) > 0.05) moving = true
        d.dx += (tx - d.dx) * 0.18
        d.dy += (ty - d.dy) * 0.18

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(d.bx + d.dx, d.by + d.dy, 1.15, 0, Math.PI * 2)
        ctx.fill()
      }

      rafId = moving ? requestAnimationFrame(render) : 0
    }

    const onMove = (event: PointerEvent) => {
      if (!interactive.matches) return
      const bounds = canvas.getBoundingClientRect()
      mouseX = event.clientX - bounds.left
      mouseY = event.clientY - bounds.top
      if (!rafId) rafId = requestAnimationFrame(render)
    }

    const onLeave = () => {
      if (mouseX === -9999) return
      mouseX = mouseY = -9999
      if (!rafId) rafId = requestAnimationFrame(render)
    }

    const observer = new ResizeObserver(() => {
      buildGrid()
      if (!rafId) rafId = requestAnimationFrame(render)
    })
    observer.observe(intro)
    intro.addEventListener('pointermove', onMove)
    intro.addEventListener('pointerleave', onLeave)
    window.addEventListener('scroll', onLeave, { passive: true })
    return () => {
      observer.disconnect()
      cancelAnimationFrame(rafId)
      intro.removeEventListener('pointermove', onMove)
      intro.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('scroll', onLeave)
    }
  }, [])

  return <canvas ref={canvasRef} className="dot-grid" aria-hidden="true" />
}
