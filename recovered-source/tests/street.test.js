import test from 'node:test'
import assert from 'node:assert/strict'
import { drawStreetLayer, streetReady } from '../src/canvasSite.js'
import { drawStreet } from '../src/street.js'
import { quest } from '../src/quests.js'

test('the cover stays sharp and only the Image pickup resolves the street', () => {
  const q = quest('front')
  assert.equal(streetReady(q), true)
  q.active = true
  assert.equal(streetReady(q), false)
  q.hits[1] = true
  q.ages[1] = 3
  assert.equal(streetReady(q), false)
  q.hits[0] = true
  q.ages[0] = 0.45
  assert.equal(streetReady(q), false)
  q.ages[0] = 1.1
  assert.equal(streetReady(q), true)
})

test('reduced motion skips all intermediate pixel layers and the sign uses the site language', () => {
  const q = Object.assign(quest('front'), { active: true, reduce: true, count: 1, hits: [true, false, false] })
  const pictures = [], labels = []
  const ctx = {
    save() {}, restore() {}, translate() {}, scale() {}, rotate() {}, fillRect() {},
    drawImage(image) { pictures.push(image) },
    fillText(text) { labels.push(text) },
  }
  const image = {}
  drawStreetLayer(ctx, image, 480, 270, q, true)
  assert.deepEqual(pictures, [image])
  drawStreet(ctx, {}, 480, 270, q, 'pt')
  assert.deepEqual(labels, [])
  q.hits[1] = true
  q.count++
  for (const lang of ['en', 'pt', 'es']) drawStreet(ctx, {}, 480, 270, q, lang)
  assert.deepEqual(labels, ['Blue Coast', 'Costa Azul', 'Costa Azul'])
})
