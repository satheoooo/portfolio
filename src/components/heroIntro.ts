import { motion } from '../data/heroMotion'
import { clamp, cubic, cursorAt, popAt, position, progress, type Point } from './heroTimeline'

const { actors, frame, pointer, headline, bio, reference } = motion
const [refWidth, refHeight] = reference.frameSize
const selectors = {
  availability: '.availability', uiUx: '.tag-blue', projectManager: '.tag-purple', frontend: '.tag-green',
  headline: 'h1', bio: '.hero-bio', exploreWorks: '.primary-button', downloadCV: '.secondary-button',
  portrait: '.portrait-frame', productTrio: '.product-trio', portraitCaption: '.figure-label',
}
type Target = keyof typeof selectors
type Boxes = Record<Target, DOMRect>
const translate = (x: number, y: number) => `translate3d(${x}px,${y}px,0)`

// Translate the reference coordinates about each component's pivot. Preserve the
// incoming arc and local offsets even when badges wrap or the portrait stacks.
function layout(bounds: DOMRect, boxes: Boxes, flip: DOMRect) {
  const { width, height, left, top } = bounds
  const sx = width / refWidth
  const sy = Math.min(height, innerHeight - top) / refHeight
  const anchor = (refX: number, refY: number, x: number, y: number, scaleX = sx, scaleY = sy) =>
    (px: number, py: number) => [x + (px - refX) * scaleX, y + (py - refY) * scaleY]

  const targets = {} as Record<Target, ReturnType<typeof anchor>>
  const outlines = motion.outlines.map(([key, , , , , , x, y, w, h]) => {
    const box = boxes[key]
    const pad = key === 'portrait' ? 0 : Math.min(6, box.width * .01)
    const rect = new DOMRect(box.left - left - pad, box.top - top - pad, box.width + pad * 2, box.height + pad * 2)
    targets[key] = anchor(x, y, rect.x, rect.y, rect.width / w, rect.height / h)
    return rect
  })
  const pivots = motion.pops.map(([key, , , , , x, y]) => {
    const box = boxes[key]
    const localX = box.left - left
    const localY = box.top - top
    targets[key] ??= anchor(x, y, localX + box.width / 2, localY + box.height / 2)
    const [px, py] = targets[key](x, y)
    return `${px - localX}px ${py - localY}px`
  })

  const { availability, uiUx, projectManager, frontend, exploreWorks, downloadCV, portrait, productTrio, headline, bio } = targets
  const [vw, vh] = reference.viewport
  const [ox, oy] = reference.frameOrigin
  const center = anchor(vw / 2 - ox, vh / 2 - oy, innerWidth / 2 - left, innerHeight / 2 - top)
  // On tall screens of stacked content, drag just past the fold.
  const dragHeight = Math.min(height, innerHeight - top + 40)
  const framePoint = anchor(0, 0, 0, 0, sx, dragHeight / refHeight)
  const above = anchor(858, -215, boxes.headline.right - left, -top - 40)
  const below = anchor(828, 996, 828 * sx, innerHeight - top + 60)
  const right = anchor(refWidth, 122, width, boxes.portrait.top - top)
  const statusEntry = anchor(0, 147, 0, boxes.availability.top - top + boxes.availability.height / 2)
  const titleEntry = anchor(0, 453, 0, boxes.headline.bottom - top)
  const nearFlip = anchor(1075, 492, flip.right - left + 4, flip.top - top + 2, 1, 1)
  const cv = boxes.downloadCV
  const belowCV = anchor(435, 637, cv.left - left + cv.width * .56, cv.bottom - top + 5, 1, 1)
  const anchors = {
    Satrio: [center, center, framePoint, framePoint, framePoint, framePoint, framePoint],
    Stakeholder: [statusEntry, availability, availability, uiUx, projectManager, frontend, frontend,
      exploreWorks, exploreWorks, downloadCV, downloadCV, belowCV, belowCV, belowCV],
    Recruiter: [right, portrait, portrait, productTrio, productTrio, nearFlip, nearFlip, nearFlip, nearFlip],
    Designer: [titleEntry, headline, headline, headline, headline, above],
    Developer: [below, bio, bio, bio, bio, below],
  }
  const routes = actors.map(actor => actor.traj.map(([time, x, y, ax = 0, ay = 0], i): Point => {
    const [px, py] = anchors[actor.name][i](x, y)
    return [time, px, py, ax * sx, ay * sy]
  }))
  return { routes, outlines, pivots }
}

// Read native line breaks before adding masks so balance, hyphenation and emphasis survive.
function maskLines(heading: HTMLElement) {
  const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT)
  const probe = document.createRange()
  const range = document.createRange()
  range.selectNodeContents(heading)
  let top: number | undefined
  const lines: HTMLElement[] = []
  const append = () => {
    const line = document.createElement('span')
    line.append(range.cloneContents())
    lines.push(line)
  }
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    for (let i = 0; i < node.textContent!.length; i++) {
      probe.setStart(node, i)
      probe.setEnd(node, i + 1)
      const y = probe.getBoundingClientRect().top
      if (top !== undefined && y > top + 1) {
        range.setEnd(node, i)
        append()
        range.setStart(node, i)
      }
      top = y
    }
  }
  range.setEnd(heading, heading.childNodes.length)
  append()
  const masks = lines.map(line => {
    const mask = document.createElement('span')
    mask.className = 'hero-line-mask'
    mask.append(line)
    return mask
  })
  heading.replaceChildren(...masks)
  return lines
}

export function playIntro(root: HTMLElement, done: () => void) {
  const get = (selector: string) => root.querySelector<HTMLElement>(selector)!
  const elements = Object.fromEntries(Object.entries(selectors).map(([key, selector]) => [key, get(selector)])) as Record<Target, HTMLElement>
  const original = [...elements.headline.childNodes]
  const surface = get('.selection-frame')
  const chrome = get('.frame-chrome')
  const edge = get('.drag-edge')
  const tr = get('.frame-chrome .tr')
  const bl = get('.frame-chrome .bl')
  const br = get('.frame-chrome .br')
  const title = get('.frame-name')
  const size = get('.frame-size')
  const corners = [get('.frame-index'), get('.frame-location')]
  const companies = root.closest('.intro-canvas')!.querySelector<HTMLElement>('.companies-section')
  const outlines = root.querySelectorAll<HTMLElement>('.intro-outline')
  const cursors = [...root.querySelectorAll<HTMLElement>('.intro-actor')].map(node => ({
    arrow: node.querySelector('svg')!,
    tag: node.querySelector('b')!,
    body: node.querySelector<HTMLElement>('.intro-pointer')!,
    rings: node.querySelectorAll<HTMLElement>('.intro-ripple'),
  }))
  const events = new AbortController()
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let raf = 0
  let start: number | undefined
  let bounds: DOMRect
  let routes: Point[][]
  let lines: HTMLElement[]
  const viewportWidth = innerWidth
  const compact = viewportWidth <= 900
  const duration = compact ? Math.max(...actors.filter(a => a.end < reference.duration).map(a => a.end)) : reference.duration
  let tagWidths: number[]
  let dirty = true

  const styled = [surface, chrome, tr, bl, br, title, size, ...corners, ...Object.values(elements)]
  const initial = styled.map(el => el.style.cssText)
  function reset() {
    elements.headline.replaceChildren(...original)
    styled.forEach((el, i) => { el.style.cssText = initial[i] })
    companies?.style.removeProperty('opacity')
    companies?.style.removeProperty('pointer-events')
  }

  function measure() {
    reset()
    bounds = root.getBoundingClientRect()
    const boxes = Object.fromEntries(Object.entries(elements).map(([key, node]) => [key, node.getBoundingClientRect()])) as Boxes
    const geometry = layout(bounds, boxes, get('.portrait-flip-hint').getBoundingClientRect())
    routes = geometry.routes
    tagWidths = cursors.map(({ tag }) => tag.offsetWidth)
    motion.pops.forEach(([key], i) => { elements[key].style.transformOrigin = geometry.pivots[i] })
    lines = maskLines(elements.headline)
    geometry.outlines.forEach(({ x, y, width, height }, i) => {
      Object.assign(outlines[i].style, {
        left: `${x}px`, top: `${y}px`, width: `${width}px`, height: `${height}px`,
      })
    })
    actors.forEach((actor, i) => actor.press.forEach((time, j) => {
      const { x, y } = position(routes[i], time)
      cursors[i].rings[j].style.translate = `${x}px ${y}px`
    }))
    dirty = false
  }

  function draw(time: number) {
    if (dirty) measure()
    const fade = ([a, b]: readonly number[]) => progress(time, a, b)
    const { width, height } = bounds
    const dragging = time < frame.dragEnd
    const tip = position(routes[0], Math.max(frame.dragStart, time))
    const w = dragging ? tip.x : width
    const h = dragging ? tip.y : height
    surface.style.clipPath = dragging ? `inset(0 ${width - w}px ${height - h}px 0)` : ''
    chrome.style.visibility = time < frame.press ? 'hidden' : ''
    const dx = w - width
    const dy = h - height
    edge.style.visibility = dragging ? '' : 'hidden'
    edge.style.transform = br.style.transform = translate(dx, dy)
    tr.style.transform = translate(dx, 0)
    bl.style.transform = translate(0, dy)
    size.style.translate = `${dx / 2}px ${dy}px`
    chrome.style.opacity = String(compact ? 1 - fade(frame.cornerLabels) : 1)
    title.style.opacity = String(fade(frame.frameTitleFade))
    size.style.opacity = String(w < frame.minWidthForLabel ? 0 : fade(frame.sizeFade))
    const dimensions = `${Math.round(w)} × ${Math.round(h)}`
    if (size.textContent !== dimensions) size.textContent = dimensions
    for (const corner of corners) corner.style.opacity = String(fade(frame.cornerLabels))

    if (companies) {
      companies.style.opacity = '0'
      companies.style.pointerEvents = 'none'
    }
    for (const [key, at, duration, offset, startScale] of motion.pops) {
      const p = clamp((time - at) / duration)
      const { opacity, scale, y } = popAt(p, offset, startScale)
      const style = elements[key].style
      style.opacity = String(opacity)
      style.scale = p === 1 ? '' : String(scale)
      style.translate = p === 1 ? '' : `0 ${y}px`
    }
    lines.forEach((line, i) => {
      const z = cubic(clamp((time - headline.start - i * headline.stagger) / headline.duration))
      line.style.transform = translate(0, headline.offsetY * (1 - z))
      line.style.opacity = String(z)
    })
    const z = cubic(clamp((time - bio.start) / bio.duration))
    elements.bio.style.transform = translate(0, bio.offsetY * (1 - z))
    elements.bio.style.opacity = String(z)
    motion.outlines.forEach(([, , a, b, c, d], i) => {
      outlines[i].style.opacity = String(progress(time, a, b) * (1 - progress(time, c, d)))
    })

    actors.forEach((actor, i) => {
      const { body, arrow, tag, rings } = cursors[i]
      const { x, y, opacity, scale, tilt } = cursorAt(actor, routes[i], time)
      const [a, b, toX, toY] = pointer.recruiterTagShift
      const shift = actor.name === 'Recruiter' ? progress(time, a, b) : 0
      const [tx, ty] = pointer.tagOffset
      const handoff = progress(time, duration - pointer.fadeOut, duration)
      const zoom = compact ? scale * .8 : scale * (1 - .23 * handoff)
      const tagX = tx + (toX - tx) * shift
      const room = (viewportWidth - bounds.left - x - 6) / zoom - tagWidths[i]
      body.style.opacity = String(opacity * (compact ? 1 - handoff : 1))
      body.style.transform = `${translate(x, y)} scale(${zoom})`
      arrow.style.transform = `rotate(${tilt}rad)`
      tag.style.transform = translate(Math.min(tagX, Math.max(-tagWidths[i] - 6, room)), ty + (toY - ty) * shift)
      actor.press.forEach((click, j) => {
        const p = (time - click) / pointer.rippleDuration
        const ring = rings[j].style
        ring.opacity = p < 0 || p >= 1 ? '0' : String(1 - p)
        const [min, max] = pointer.rippleRadius
        if (p >= 0 && p < 1) ring.scale = String((min + (max - min) * cubic(p)) / max)
      })
    })
  }

  function stop() {
    events.abort()
    cancelAnimationFrame(raf)
    reset()
  }

  function finish() {
    stop()
    done()
  }

  function tick(now: number) {
    try {
      start ??= now
      const time = (now - start) / 1000
      if (time >= duration) return finish()
      draw(time)
      raf = requestAnimationFrame(tick)
    } catch (error) {
      console.error(error)
      finish()
    }
  }

  try {
    draw(0)
    raf = requestAnimationFrame(tick)
    const options = { signal: events.signal, passive: true, capture: true }
    for (const event of ['keydown', 'click', 'focusin', 'hashchange', 'resize']) {
      window.addEventListener(event, finish, options)
    }
    reduced.addEventListener('change', finish, options)
    document.fonts.addEventListener('loadingdone', () => { dirty = true }, options)
  } catch (error) {
    console.error(error)
    finish()
  }
  return stop
}
