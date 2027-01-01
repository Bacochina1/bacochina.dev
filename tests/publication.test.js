import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import test from 'node:test'
import config from '../vite.config.js'
import { checkInventory, checkModule, checkPublic, checkText } from '../scripts/check-public.mjs'

const path = (name) => fileURLToPath(new URL('../' + name, import.meta.url))

test('only the reviewed asset set is public, with no extra server files or stale atlases', async () => {
  await checkPublic(path('public'))
  for (const name of [
    '.dev.vars',
    '.env.local',
    'wrangler.jsonc',
    'app.zip',
    'worker/facts.js',
    'scripts/tuning/blind.json',
    'assets/index-abcd1234.js.map',
    'assets/index.js',
    'art/sprites/rest.webp',
    'art/hero/private.webp',
  ]) {
    assert.throws(() => checkInventory([name], true), /inesperado/)
  }
  assert.throws(() => checkInventory(['_headers', '_headers'], false), /duplicado/)
  assert.throws(() => checkInventory([], true), /ausentes/)
})

test('server-side imports and environment files stay out of the browser module graph', () => {
  for (const id of [
    'worker/chat.js',
    'worker/facts.js?raw',
    '.env?raw',
    'src/.env',
    'scripts/tuning/blind.json',
  ]) {
    assert.throws(() => checkModule(path(id.split('?')[0]) + '?raw'), /fora do cliente/)
  }
  for (const id of ['index.html', 'src/main.jsx', 'src/sound.js', 'node_modules/react/index.js']) {
    assert.doesNotThrow(() => checkModule(path(id)))
  }
  assert.deepEqual(config.envPrefix, [])
})

test('production rejects external, hidden and inline source maps, even on override', async () => {
  assert.equal(config.build.sourcemap, false)
  const guard = config.plugins.find((plugin) => plugin.name === 'public-files-only')
  for (const sourcemap of [true, 'hidden', 'inline']) {
    for (const build of [{ sourcemap }, { rolldownOptions: { output: [{ sourcemap }] } }]) {
      await assert.rejects(guard.configResolved({ build }), /Mapas de código/)
    }
  }
  for (const data of [
    '//# sourceMappingURL=data:application/json;base64,AAAA',
    '/*# sourceMappingURL=site.css.map */',
    '{"sourcesContent":["example"]}',
    'const model = "@cf/meta/example"',
    'const api_key = "test-only-demo-string"',
    '-----BEGIN PRIVATE KEY-----',
    'env.CHAT_BUDGET',
  ]) {
    assert.throws(
      () => checkText('assets/index.js', data),
      (error) => error.message.includes('assets/index.js') && !error.message.includes(data),
    )
  }
})

test('static CSP permits localized bases, same-origin chat, image fallbacks and fullscreen games', async () => {
  const headers = await readFile(path('public/_headers'), 'utf8')
  const csp = headers.match(/Content-Security-Policy:\s*([^\r\n]+)/)[1].split(/;\s*/)
  for (const rule of [
    "default-src 'none'",
    "script-src 'self' https://static.cloudflareinsights.com/beacon.min.js/",
    "script-src-attr 'none'",
    "base-uri 'self'",
    "connect-src 'self'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    "object-src 'none'",
    "frame-ancestors 'none'",
  ])
    assert.ok(csp.includes(rule), rule)
  assert.match(headers, /Permissions-Policy: .*fullscreen=\(self\)/)
  assert.doesNotMatch(headers, /unsafe-eval|SourceMap:/i)
})
