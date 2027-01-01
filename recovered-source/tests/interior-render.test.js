import test from 'node:test'
import assert from 'node:assert/strict'
import { drawLibrary } from '../src/library.js'
import { drawShop, shopFloor } from '../src/shop.js'

// Count work submitted to the canvas instead of asserting machine-dependent FPS.
function recorder() {
  const gradients = []
  const fills = []
  function gradient() {
    const item = { addColorStop() {} }
    gradients.push(item)
    return item
  }
  return {
    gradients,
    fills,
    createLinearGradient: gradient,
    createRadialGradient: gradient,
    drawImage() {},
    save() {},
    restore() {},
    translate() {},
    scale() {},
    fillRect(x, y, w, h) {
      fills.push({ x, w })
    },
  }
}

test('the library omits offscreen light and keeps a lamp visible at the edge', () => {
  const ctx = recorder()
  const q = { reduce: true }
  const paint = (left) => drawLibrary(ctx, {}, 1774, 887, q, 'pt', { left, right: 1 })
  paint(0.7) // The edge of the middle light still reaches the frame.
  assert.equal(ctx.fills.length, 2)
  ctx.fills.length = 0
  paint(0.8)
  assert.equal(ctx.fills.length, 1)
  assert.equal(ctx.gradients.length, 1)
})

test('the shop only draws the visible fixtures and dust, then reuses the light profiles', () => {
  const ctx = recorder()
  const view = { left: 0.71, right: 1, x: 0, y: 0 }
  const paint = (time) => drawShop(ctx, {}, 1672, 941, { time }, 'pt', view)
  paint(1)
  assert.equal(ctx.gradients.length, 2)
  assert.ok(ctx.fills.length > 2)
  // The first two fills are the pendant lights. Keep only glints whose
  // sway might bring them into the frame, even from their opposite extreme.
  const margin = 2 * 13 + 3
  for (const { x, w } of ctx.fills.slice(2)) assert.ok(x + w + margin >= view.left * 1672)
  paint(2)
  assert.equal(ctx.gradients.length, 2)
})

test('a phone rotation refreshes the floor shade once for the new projection', () => {
  const ctx = recorder()
  const art = { width: 1360, height: 765 }
  shopFloor(ctx, art, 1000, 600, 900)
  shopFloor(ctx, art, 1000, 600, 900)
  assert.equal(ctx.gradients.length, 1)
  shopFloor(ctx, art, 800, 500, 700)
  assert.equal(ctx.gradients.length, 2)
})
