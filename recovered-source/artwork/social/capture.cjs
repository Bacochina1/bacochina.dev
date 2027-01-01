// After a fresh build, from the app directory:
// node artwork/social/capture.cjs              -> ../checks/social-preview/
// node artwork/social/capture.cjs --write      -> public/social/ (local files only)
// Rebuild once more before shipping, so dist includes the new cards.
const assert = require('node:assert/strict')
const { mkdir, readFile, writeFile } = require('node:fs/promises')
const { resolve, join } = require('node:path')
const { chromium } = require('playwright-core')
const sharp = require('sharp')

const app = resolve(__dirname, '../..')
const out = resolve(app, process.argv.includes('--write') ? 'public/social' : '../checks/social-preview')
const screen = { pt: 'Seu site', en: 'Your site', es: 'Tu web' }
const width = 1200
const height = 630

async function capture(browser, origin, lang, copy) {
  const page = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: 2,
    locale: copy.lang,
    reducedMotion: 'reduce',
    serviceWorkers: 'block',
  })
  const errors = []
  const requests = new Set()
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('response', (r) => {
    requests.add(new URL(r.url()).pathname)
    if (r.status() >= 400) errors.push(r.status() + ' ' + r.url())
  })
  await page.route('**/*', (req) => {
    const url = new URL(req.request().url())
    return url.origin === origin ? req.continue() : req.abort()
  })
  // Reduced motion lands on the finished website. Verify the label actually
  // reached the live 2D context, rather than capturing the scenery fallback.
  await page.addInitScript(() => {
    const fillText = CanvasRenderingContext2D.prototype.fillText
    CanvasRenderingContext2D.prototype.fillText = function (...args) {
      if (this.canvas.parentElement?.dataset.stage === 'hero')
        (window.laptopText ??= []).push(args[0])
      return fillText.apply(this, args)
    }
  })
  try {
    await page.goto(origin + '/' + lang + '/', { waitUntil: 'domcontentloaded' })
    // Use the entire card for the scene. No page boundary or audio settings
    // should be visible when social networks show the static preview. Leave
    // extra space between the longer two-line subtitles and the laptop.
    await page.addStyleTag({
      content: `
        .hero { height: ${height}px; border-radius: 0 }
        #home .intro { top: 40% }
        #root > .audio-button { display: none }
      `,
    })
    await page.locator('#home .meadow[data-status="loaded"] canvas[data-painted]').waitFor()
    await page.locator('#home .type-call').waitFor()
    await page.waitForFunction((label) => window.laptopText?.at(-1) === label, screen[lang])
    await page.evaluate(async () => {
      await document.querySelector('#home .brand img').decode()
      await document.fonts.ready
      await new Promise((ready) => requestAnimationFrame(() => requestAnimationFrame(ready)))
    })
    const headline = page.locator('#home h1 > span')
    assert.deepEqual(await headline.allTextContents(), copy.title)
    assert.equal(await page.locator('#home .intro p').textContent(), copy.subtitle)
    assert.equal(await page.locator('html').getAttribute('lang'), copy.lang)
    assert.equal(await page.locator('#home canvas').evaluate((c) => c.clientHeight), height)
    assert(requests.has('/rigs/hero.webp'), 'A abertura não solicitou a figura da mesa.')
    assert(!requests.has('/art/sprites/hero.webp'), 'A figura da mesa só carregou pela reserva.')
    const pixels = await page.screenshot({
      type: 'png',
      animations: 'disabled',
      clip: { x: 0, y: 0, width, height },
    })
    assert.deepEqual(errors, [])
    const { data, info } = await sharp(pixels)
      .resize(width, height)
      .jpeg({ quality: 91, chromaSubsampling: '4:4:4', progressive: true })
      .toBuffer({ resolveWithObject: true })
    assert.equal(info.width, width)
    assert.equal(info.height, height)
    return data
  } finally {
    await page.close()
  }
}

async function main() {
  const { preview } = await import('vite')
  const { copy } = await import('../../src/content.js')
  for (const name of ['rigs/hero.webp', 'art/sprites/sprites.json']) {
    const current = await readFile(join(app, 'public', name))
    assert(current.equals(await readFile(join(app, 'dist', name))), 'Recompile o site antes de gerar ' + name)
  }
  const server = await preview({
    root: app,
    configFile: false,
    preview: { host: '127.0.0.1', port: 5278, strictPort: false, open: false },
  })
  let browser
  try {
    const origin = new URL(server.resolvedUrls.local[0]).origin
    browser = await chromium.launch({ channel: process.env.COVER_BROWSER || 'msedge', headless: true })
    const cards = new Map()
    for (const lang of Object.keys(screen))
      cards.set('bacochina-' + lang + '.jpg', await capture(browser, origin, lang, copy[lang]))
    await mkdir(out, { recursive: true })
    for (const [name, buffer] of cards) {
      await writeFile(join(out, name), buffer)
      console.log(name, width + ' × ' + height, buffer.length + ' bytes')
    }
    console.log(out)
  } finally {
    await browser?.close()
    await server.close()
  }
}

main().catch((err) => {
  console.error(err)
  process.exitCode = 1
})
