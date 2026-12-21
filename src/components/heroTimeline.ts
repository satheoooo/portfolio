import { motion } from '../data/heroMotion.ts'

const { frame, pointer } = motion
export type Actor = typeof motion.actors[number]
export type Point = readonly [time: number, x: number, y: number, arcX?: number, arcY?: number]

export const clamp = (p: number) => Math.max(0, Math.min(1, p))
export const progress = (time: number, start: number, end: number) => clamp((time - start) / (end - start))
export const cubic = (p: number) => 1 - (1 - p) ** 3
const smooth = (p: number) => p * p * (3 - 2 * p)

export function position(path: readonly Point[], time: number) {
  let [start, x, y] = path[0]
  for (let i = 1; i < path.length; i++) {
    const [end, toX, toY, arcX = 0, arcY = 0] = path[i]
    if (time <= end) {
      const z = smooth(progress(time, start, end))
      const bend = 4 * z * (1 - z)
      return { x: x + (toX - x) * z + bend * arcX, y: y + (toY - y) * z + bend * arcY }
    }
    start = end
    x = toX
    y = toY
  }
  return { x, y }
}

export function cursorAt(actor: Actor, path: readonly Point[], time: number) {
  const { x, y } = position(path, time)
  const dx = x - position(path, time - 1 / motion.reference.fps).x
  const tilt = Math.max(-.16, Math.min(.16, dx * .01))
  const opacity = smooth(clamp((time - actor.start) / pointer.fadeIn)) * smooth(clamp((actor.end - time) / pointer.fadeOut))
  const dragging = actor.name === 'Satrio' && time >= frame.dragStart && time <= frame.dragEnd
  let press = dragging ? .09 : 0
  for (const click of actor.press) {
    const dt = time - click
    const down = smooth(progress(dt, -.055, .01)) * (1 - smooth(progress(dt, .02, .14)))
    press = Math.max(press, pointer.pressReduction * down)
  }
  return { x, y, tilt, opacity, scale: (1 - press) * (actor.name === 'Satrio' ? pointer.scaleMain : pointer.scaleOthers) }
}

export function popAt(p: number, offset: number, scale: number) {
  const z = 1 + 2.25 * (p - 1) ** 3 + 1.25 * (p - 1) ** 2
  return { opacity: cubic(clamp(1.5 * p)), y: offset * (1 - z), scale: scale + (1 - scale) * z }
}
