import assert from 'node:assert/strict'
import test from 'node:test'
import { motion } from '../src/data/heroMotion.ts'
import { cursorAt, popAt, position } from '../src/components/heroTimeline.ts'

test('cursor paths pass through every waypoint and bend toward the incoming arc', () => {
  for (const { traj } of motion.actors) {
    for (const [time, x, y] of traj) assert.deepEqual(position(traj, time), { x, y })
  }
  const { dragStart, dragEnd } = motion.frame
  const middle = position(motion.actors[0].traj, (dragStart + dragEnd) / 2)
  assert.ok(Math.abs(middle.x - 693) < 1e-6 && Math.abs(middle.y - 364) < 1e-6)
})

test('press, drag, fade and placement finish at the reference states', () => {
  const [main, stakeholder] = motion.actors
  const sample = time => cursorAt(main, main.traj, time)
  assert.equal(sample(0).opacity, 1)
  assert.ok(sample(motion.frame.press).scale < sample(1.2).scale)
  assert.ok(sample(1.2).scale < sample(0).scale)
  assert.equal(sample(main.end).opacity, 0)
  assert.equal(cursorAt(stakeholder, stakeholder.traj, motion.reference.duration).opacity, 1)
  assert.deepEqual(popAt(0, 13, .74), { opacity: 0, scale: .74, y: 13 })
  assert.ok(popAt(.75, 13, .74).scale > 1)
  assert.deepEqual(popAt(1, 13, .74), { opacity: 1, scale: 1, y: 0 })
})
