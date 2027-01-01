import assert from 'node:assert/strict'
import test from 'node:test'
import { availability } from '../worker/library.js'

test('library distinguishes an available copy from a checked-out title', async () => {
  for (const [id, copies] of [['moon', 1], ['sun', 0]]) {
    const result = availability('GET', id)
    assert.equal(result.status, 200)
    assert.match(result.headers.get('content-type'), /^application\/json/)
    assert.equal(result.headers.get('set-cookie'), null)
    assert.deepEqual(await result.json(), { id, copies })
  }
})

test('library rejects unknown titles, extra path segments and write methods', async () => {
  for (const id of ['', 'star', 'moon/extra', 'constructor', '__proto__']) {
    assert.equal(availability('GET', id).status, 404)
  }
  for (const method of ['POST', 'PUT', 'PATCH', 'DELETE']) {
    const result = availability(method, 'moon')
    assert.equal(result.status, 405)
    assert.equal(result.headers.get('allow'), 'GET')
  }
  assert.deepEqual(await availability('GET', 'moon').json(), { id: 'moon', copies: 1 })
})
