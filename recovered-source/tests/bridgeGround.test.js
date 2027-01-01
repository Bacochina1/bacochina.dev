import test from 'node:test'
import assert from 'node:assert/strict'
import { bridgeFrame, groundAt, loop, paintDeck, shoreOffset } from '../src/bridge.js'
import { player, update } from '../src/physics.js'
import { skeleton } from '../src/actor.js'

const screens = [
  [320, 568],
  [390, 844],
  [844, 390],
  [1440, 424],
  [2560, 700],
  [3840, 700],
]

test('bridge scale follows the lamp across screen sizes and keeps room for a jump', () => {
  for (const [width, height] of screens) {
    const { scale, h, top, playerHeight } = bridgeFrame(width, height)
    assert.ok(playerHeight < 179)
    if (width / height <= 3.65) assert.equal(playerHeight, 156)
    assert.ok((groundAt(0) - top - playerHeight) * scale > height * 0.162)
    assert.ok(groundAt(loop / 2) - top < h)
  }
})

test('the painted bridge moves by the exact travel distance through both tile seams', () => {
  const image = { width: loop, height: 508 }
  let created = 0, origin
  const ctx = {
    createPattern(source, repeat) {
      assert.equal(source, image)
      assert.equal(repeat, 'repeat-x')
      created++
      return {}
    },
    save() {},
    restore() {},
    translate(x) { origin = x },
    fillRect(x) { assert.equal(x + origin, 0) },
  }
  for (const [width, height] of screens) {
    const { w } = bridgeFrame(width, height)
    for (const d of [-1230.05, -1230, -1229.95, -0.125, 0, 0.325, 1229.99, 1230, 1230.35, 37621.381]) {
      paintDeck(ctx, image, w, d)
      const paintedX = w / 2 - origin - loop / 2
      assert.ok(Math.abs(shoreOffset(paintedX, d)) < 1e-8)
    }
  }
  assert.equal(created, 1)
})

test('planted feet stay over the same stone on inclines and at the loop seam', () => {
  for (const [width, height] of screens) {
    const { playerHeight } = bridgeFrame(width, height)
    const scale = playerHeight / 299
    for (const dir of [-1, 1]) {
      const p = player(true)
      p.pace = 390 / playerHeight
      let contacts = 0
      let previous
      for (let frame = 0; frame < 420; frame++) {
        update(p, 1 / 60, dir)
        const slope = (groundAt(p.x + 10) - groundAt(p.x - 10)) / 20
        const pose = skeleton(p, false, slope)
        const planted = pose.ankles.map(({ x, ground }, i) => {
          if (pose.weight < 1 || pose.feet[i].y > 0) return
          const stone = p.x + x * p.facing * scale
          assert.ok(Math.abs(groundAt(stone) - groundAt(p.x) - ground * scale) < 0.7)
          if (previous?.[i] != null) {
            assert.ok(Math.abs(stone - previous[i]) < 1e-8)
            contacts++
          }
          return stone
        })
        previous = planted
      }
      assert.ok(contacts > 100)
    }
  }
})
