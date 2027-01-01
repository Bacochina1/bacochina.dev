// Bake the bridge's midday palette once, without a GPU readback during play.
// Rebuild with node artwork/daylight.cjs after replacing the cloud plate.
const sharp = require('sharp')
const path = require('node:path')
const dir = path.join(__dirname, '../public/art/bridge')

async function main() {
  const { data, info } = await sharp(path.join(dir, 'clouds.webp'))
    .ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const rgba = new Uint8ClampedArray(data.buffer, data.byteOffset, data.length)
  let i = 0
  for (let y = 0; y < info.height; y++) {
    const t = y / 510
    const r = 70 + t * 151, g = 165 + t * 71, b = 233 + t * 13
    for (let x = 0; x < info.width; x++, i += 4) {
      if (!rgba[i + 3]) continue
      const strength = Math.max(0, Math.min(1, (rgba[i] - 144 - 97 * t) / 75 + (rgba[i + 1] - 192) / 160))
      const shade = Math.max(0, 188 - rgba[i + 1]) * 0.75
      const edge = Math.max(0, rgba[i + 1] - 184)
      rgba[i] = r + strength * (250 - r) + edge * 0.8
      rgba[i + 1] = g + strength * (251 - g) - shade * 0.65 + edge * 0.3
      rgba[i + 2] = b + strength * (248 - b) - shade
    }
  }
  await sharp(data, { raw: info }).webp({ quality: 78, alphaQuality: 87, effort: 6 })
    .toFile(path.join(dir, 'clouds-day.webp'))
}

main().catch(e => { console.error(e); process.exitCode = 1 })
