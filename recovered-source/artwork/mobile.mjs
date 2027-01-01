// Run with Node and sharp after changing any original painting or cover.
// Keep each complete layer and its transparency, just vary the sample density.
import { mkdir, stat } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { mobileArt, mobileThumbs } from '../src/mobileArt.js'

const root = new URL('../public/', import.meta.url)
await mkdir(new URL('art/mobile/', root), { recursive: true })
let originalBytes = 0, mobileBytes = 0, originalPixels = 0, mobilePixels = 0
for (const [source, target] of [...Object.entries(mobileArt), ...Object.entries(mobileThumbs)]) {
  const thumb = target === mobileThumbs[source]
  const cover = source.startsWith('art/covers/')
  const tallTree = source === 'art/hero/mobile.webp'
  const wide = source.startsWith('art/hero/') || /\/(lakeside|shop)-far\.webp$/.test(source)
  const width = thumb ? 160 : cover || tallTree ? 768 : wide ? 1360 : 1248
  const file = fileURLToPath(new URL(source, root))
  const image = sharp(file)
  const input = await image.metadata()
  const size = (await stat(file)).size
  const result = await image
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: cover ? 83 : 84, alphaQuality: 100, effort: 5, smartSubsample: true })
    .toFile(fileURLToPath(new URL(target, root)))
  if (Math.abs(result.height - (input.height * width) / input.width) > 0.5 || result.width !== width)
    throw Error('Unexpected mobile dimensions for ' + source)
  if (!thumb) originalBytes += size
  mobileBytes += result.size
  if (!thumb) originalPixels += input.width * input.height
  mobilePixels += result.width * result.height
  console.log(target, result.width, result.height, size, result.size)
}
console.log({ originalBytes, mobileBytes, originalPixels, mobilePixels })
