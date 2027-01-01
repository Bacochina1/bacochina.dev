// This list is intentionally independent of public/. Vite copies that entire
// directory, even files no application code imports. Never ship this list.
import { lstat, readFile, readdir } from 'node:fs/promises'
import { isAbsolute, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { mobileArt, mobileThumbs } from '../src/mobileArt.js'

const root = fileURLToPath(new URL('../', import.meta.url))
const group = (dir, names, ext = 'webp') => names.split(' ').map((name) => dir + '/' + name + '.' + ext)
const assets = [
  '_headers',
  'favicon.svg',
  'art/sprites/sprites.json',
  ...group('art/assistant', 'pocket window'),
  ...group('art/bridge', 'bridge clouds clouds-day flowers hills night oak sky village'),
  ...Object.values(mobileArt),
  ...Object.values(mobileThumbs),
  ...group('art/covers', 'front-lit lakeside-lit shop-lit ux-lit'),
  ...group('art/hero', 'far mid near mobile mini-back mini-front mini-full mini-ux poster poster-sm'),
  ...group('art/items', 'covers objects sketch'),
  ...group('art/sprites', 'hero idle-back idle-front idle-full idle-ux runner'),
  ...group('art/street', 'twilight'),
  ...group('art/worlds', 'lakeside-far'),
  ...group('art/worlds', 'front-far front-mid front-near'),
  ...group('art/worlds', 'shop-far ux-far ux-mid ux-near'),
  ...group('audio', 'gestos-lyria ponte teclas-red vale', 'mp3'),
  ...group('cover', 'phone tablet wide'),
  ...group('identity', 'b b-light logo logo-light'),
  ...group('identity', 'b b-light logo logo-light', 'svg'),
  ...group('rigs', 'hero'),
  ...group('social', 'bacochina-en bacochina-es bacochina-pt', 'jpg'),
]
const pages = ['index.html', 'pt/index.html', 'en/index.html', 'es/index.html']
const bundled = [
  'index.js',
  'index.css',
  'grain.webp',
  'hanken-grotesk-latin-wght-normal.woff2',
  'pixelify-sans-latin-wght-normal.woff2',
  'source-serif-4-latin-standard-normal.woff2',
].map((file) => 'assets/' + file)

// A server module can otherwise end up inside a perfectly ordinary index.js.
export function checkModule(id) {
  const path = id.split('?')[0]
  if (!isAbsolute(path)) return // virtual modules
  const name = relative(root, path).replaceAll('\\', '/')
  if (
    name === 'index.html' ||
    /^src\/[\w./-]+\.(?:jsx?|css|webp)$/.test(name) ||
    /^src\/headline-(?:normal|italic)\.woff2$/.test(name) ||
    name.startsWith('node_modules/')
  )
    return
  throw Error('Importação fora do cliente: ' + name)
}

async function inventory(dir, prefix = '') {
  const files = []
  if (!(await lstat(dir)).isDirectory()) throw Error('Pasta de publicação inválida')
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const name = prefix + entry.name
    if (entry.isFile()) files.push(name)
    else if (entry.isDirectory()) files.push(...(await inventory(join(dir, entry.name), name + '/')))
    else throw Error('Link ou arquivo especial proibido: ' + name)
  }
  return files.sort()
}

export function checkInventory(files, built) {
  const expected = new Set(assets)
  if (built) {
    for (const name of [...pages, ...bundled, 'robots.txt']) expected.add(name)
    if (files.includes('sitemap.xml')) expected.add('sitemap.xml') // depends on SITE_URL
  }
  for (const file of files) {
    const name = built && file.startsWith('assets/') ? file.replace(/-[\w-]{8}(?=\.[\w]+$)/, '') : file
    if (!expected.delete(name) || (file.startsWith('assets/') && name === file))
      throw Error('Arquivo público inesperado ou duplicado: ' + file)
  }
  if (expected.size) throw Error('Arquivos públicos ausentes: ' + [...expected].join(', '))
}

export async function checkPublic(dir) {
  checkInventory(await inventory(dir), false)
}

// Reject common accidental exposures without printing the matching text.
const blocked = [
  /(?:#|@)\s*source(?:Mapping)?URL\s*=|["']sourcesContent["']\s*:/i,
  /@cf\/(?:meta|baai)\/|cloudflare:workers|CHAT_(?:LIMIT|BUDGET)|(?:worker\/|scripts\/tuning\/)(?:facts|routing|knowledge|interactions|blind)\./i,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----|(?:CLOUDFLARE_API_TOKEN|CF_API_KEY|OPENAI_API_KEY)|\b(?:sk-(?:proj-)?|ghp_)[\w-]{24,}/,
  /(?:api[_-]?key|client[_-]?secret|access[_-]?token|password)["']?\s*[:=]\s*["'][^"'\s]{12,}/i,
]
export function checkText(file, text) {
  if (blocked.some((pattern) => pattern.test(text)))
    throw Error('Possível conteúdo privado ou mapa de código-fonte em ' + file)
}

// A text file accidentally saved over a known asset must not pass by name.
function binaryAsset(file, data) {
  if (file.endsWith('.webp'))
    return data.toString('ascii', 0, 4) === 'RIFF' && data.toString('ascii', 8, 12) === 'WEBP'
  if (file.endsWith('.jpg')) return data.subarray(0, 3).toString('hex') === 'ffd8ff'
  if (file.endsWith('.woff2')) return data.toString('ascii', 0, 4) === 'wOF2'
  if (file.endsWith('.mp3'))
    return data.toString('ascii', 0, 3) === 'ID3' || (data[0] === 255 && (data[1] & 224) === 224)
}

export async function checkBuild(dir, source = join(root, 'public')) {
  const files = await inventory(dir)
  checkInventory(files, true)
  const entry = files.find((file) => file.endsWith('.js'))
  for (const file of files) {
    const data = await readFile(join(dir, file))
    if (assets.includes(file) && !data.equals(await readFile(join(source, file))))
      throw Error('Cópia pública desatualizada: ' + file)
    const binary = binaryAsset(file, data)
    if (binary === false) throw Error('Formato de recurso inesperado: ' + file)
    if (binary) continue
    const text = data.toString('utf8')
    checkText(file, text)
    if (pages.includes(file)) {
      const scripts = [...text.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
      const modules = scripts.filter(
        ([, attrs, body]) =>
          attrs.includes('src="./' + entry + '"') && attrs.includes('type="module"') && !body.trim(),
      )
      const schema = scripts.filter(([, attrs]) => attrs.includes('type="application/ld+json"'))
      if (scripts.length !== 2 || modules.length !== 1 || schema.length !== 1)
        throw Error('Scripts inesperados na página ' + file)
    }
  }
  return files.filter((file) => file !== '_headers') // interpreted by Cloudflare
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const files = await checkBuild(join(root, 'dist'))
  if (process.argv.includes('--list')) console.log(files.join('\n'))
  console.log('Publicação verificada, ' + files.length + ' arquivos públicos.')
}
