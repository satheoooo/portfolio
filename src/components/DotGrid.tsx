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
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches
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
      width = window.innerWidth
      height = window.innerHeight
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

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = 'rgba(255, 255, 255, 0.16)'
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i]
        ctx.beginPath()
        ctx.arc(d.bx, d.by, 1.1, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    buildGrid()

    if (reduceMotion || coarsePointer) {
      drawStatic()
      const onResize = () => {
        buildGrid()
        drawStatic()
      }
      window.addEventListener('resize', onResize, { passive: true })
      return () => window.removeEventListener('resize', onResize)
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height)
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

        d.dx += (tx - d.dx) * 0.18
        d.dy += (ty - d.dy) * 0.18

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(d.bx + d.dx, d.by + d.dy, 1.15, 0, Math.PI * 2)
        ctx.fill()
      }

      rafId = window.requestAnimationFrame(render)
    }

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const onLeave = () => {
      mouseX = -9999
      mouseY = -9999
    }

    window.addEventListener('resize', buildGrid, { passive: true })
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerleave', onLeave, { passive: true })
    rafId = window.requestAnimationFrame(render)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', buildGrid)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={canvasRef} className="dot-grid" aria-hidden="true" />
}
