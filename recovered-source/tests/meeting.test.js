import test from 'node:test'
import assert from 'node:assert/strict'
import { approach, stationX, visitX } from '../src/meeting.js'
import { begin, guide, missions, quest } from '../src/quests.js'
import { player, update } from '../src/physics.js'

function enter() {
  const q = Object.assign(quest('full'), { active: true })
  const p = Object.assign(player(), { x: missions.full.start[0] })
  return { q, p }
}

test('the AI waits at the counter and cannot receive a request at a distance', () => {
  const { q, p } = enter()
  assert.ok(p.x < visitX && visitX < stationX)
  assert.equal(guide(q, p), 0)
  assert.equal(approach(q, p, 1 / 60, false), false)
  assert.equal(begin(q), false)
  p.x = visitX
  p.air = 0.5
  assert.equal(approach(q, p, 1 / 60, false), false)
  p.air = 0
  assert.equal(approach(q, p, 1 / 60, false), true)
  assert.equal(approach(q, p, 1 / 60, false), false)
  assert.equal(q.started, false)
  assert.equal(begin(q), true)
})

for (const hz of [20, 30, 60, 120]) {
  test('guided travel opens a single conversation after arrival at ' + hz + ' fps', () => {
    const { q, p } = enter()
    q.walking = true
    let arrivals = 0
    for (let i = 0; i < hz * 3; i++) {
      update(p, 1 / hz, guide(q, p))
      if (approach(q, p, 1 / hz, false)) arrivals++
    }
    assert.equal(arrivals, 1)
    assert.equal(q.walking, false)
    assert.equal(q.started, false)
    assert.equal(p.speed, 0)
    assert.ok(Math.abs(p.x - visitX) < 0.026)
  })
}

test('reduced motion still needs an explicit action and respects a paused game', () => {
  const { q, p } = enter()
  assert.equal(approach(q, p, 1 / 60, true), false)
  q.walking = true
  assert.equal(approach(q, p, 0, true), false)
  q.active = false
  assert.equal(approach(q, p, 1 / 60, true), false)
  assert.equal(p.x, missions.full.start[0])
  q.active = true
  assert.equal(approach(q, p, 1 / 60, true), true)
  assert.equal(p.x, visitX)
  assert.equal(q.started, false)
})
