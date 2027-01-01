import assert from 'node:assert/strict'
import test from 'node:test'
import { player } from '../src/physics.js'
import { stepRedirect } from '../src/redirect.js'
import { pivotFrame } from '../src/turn.js'

const activities = ['ux', 'front', 'back', 'full']
const actor = (activity, facing) => Object.assign(player(), { activity, facing, turnOrigin: facing })

// Sample the visible torso after the physics and activity clocks have advanced.
function sample(p, facing, progress = 1, dt = 1 / 60, reduce = false) {
  p.facing = facing
  p.turnProgress = progress
  if (progress === 1) p.turnOrigin = facing
  stepRedirect(p, dt, reduce)
  assert.equal(p.facing, facing)
  assert.equal(p.turnProgress, progress)
  const cel = p.redirectCel ?? pivotFrame(p.activity, progress, p.turnOrigin !== facing)
  return facing * cel || 0
}

function released(p) {
  assert.equal(p.redirectCel, undefined)
  assert.equal(p.redirectLean, undefined)
  assert.equal(p.redirectToe, undefined)
}

test('ordinary departures, stops and backwards starts retain their original cel timing', () => {
  for (const activity of activities)
    for (const direction of [1, -1]) {
      const p = actor(activity, 1)
      sample(p, 1, 0)
      for (let tick = 1; tick <= 15; tick++) {
        sample(p, direction, tick / 15)
        released(p)
      }
      for (let tick = 23; tick >= 0; tick--) {
        sample(p, direction, tick / 24)
        released(p)
      }
    }
})

test('a reversal crosses the front view before reaching the opposite profile at any refresh rate', () => {
  for (const fps of [30, 60, 90, 120])
    for (const direction of [1, -1]) {
      const p = actor('front', direction)
      let previous = sample(p, direction)
      let frames = 0
      let front = false
      do {
        const cel = sample(p, -direction, 1, 1 / fps)
        const distance = direction * (previous - cel)
        assert.ok(distance >= 0 && distance <= Math.ceil(56 / fps))
        if (!cel) {
          front = true
          assert.equal(p.redirectCel, 0)
          assert.equal(p.redirectLean, 0)
          assert.equal(p.redirectToe, 0)
        }
        for (const value of [p.redirectLean, p.redirectToe])
          if (value !== undefined) assert.ok(Math.abs(value) <= 1)
        previous = cel
        frames++
      } while (p.redirectCel !== undefined && frames < fps)
      assert.equal(previous, -7 * direction)
      assert.ok(front && Math.abs(frames / fps - 0.25) <= 1 / fps)
      released(p)
    }
})

test('interrupting the last prop cel or the penultimate profile uses adjacent drawings', () => {
  for (const [offset, activity] of activities.entries())
    for (const direction of [-1, 1])
      for (const [t, start] of [[0.5, 24 + offset], [0.88, 6]]) {
        const p = actor(activity, direction)
        assert.equal(sample(p, direction, t), direction * start)
        const cels = []
        for (let i = 1; i <= 18; i++) {
          const cel = sample(p, -direction, Math.min(1, t + i / 15)) * direction || 0
          if (cels.at(-1) !== cel) cels.push(cel)
        }
        const first = start === 6 ? 5 : 3
        assert.deepEqual(cels, Array.from({ length: first + 8 }, (_, i) => first - i))
        released(p)
      }
})

test('another reversal retraces the visible turn, while a jump, crouch or reduced motion cancels it', () => {
  for (const action of ['retry', 'jump', 'crouch', 'reduce', 'rest']) {
    const p = actor('ux', 1)
    sample(p, 1)
    for (let i = 0; i < 5; i++) sample(p, -1)
    assert.equal(p.redirectCel, -2)
    if (action === 'retry') {
      assert.equal(sample(p, 1), 3)
      for (let i = 0; i < 6; i++) sample(p, 1)
    } else {
      if (action === 'jump') p.jumpTime = 0
      if (action === 'crouch') p.crouching = true
      sample(p, -1, action === 'rest' ? 0 : 1, 1 / 60, action === 'reduce')
    }
    released(p)
  }
})
