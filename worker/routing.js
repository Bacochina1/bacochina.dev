import routing_default from './routing.json' with { type: 'json' }
function decode(raw) {
  const binary = atob(raw)
  const out = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i)
  return new Float32Array(out.buffer)
}
var mean = decode(routing_default.mean)
var matrix = decode(routing_default.weights)
var width = mean.length
function classify(vector) {
  if (!vector || vector.length !== width) return null
  const x = new Float32Array(width)
  let sum = 0
  for (let j = 0; j < width; j++) {
    const v = vector[j] - mean[j]
    x[j] = v
    sum += v * v
  }
  if (!Number.isFinite(sum) || sum <= 1e-12) return null
  const scale = routing_default.scale / Math.sqrt(sum)
  const scores = routing_default.labels.map((_, i) => {
    let dot = 0
    for (let j = 0, offset = i * width; j < width; j++) dot += x[j] * matrix[offset + j]
    return dot * scale
  })
  const best = Math.max(...scores)
  const confidence = 1 / scores.reduce((s, v) => s + Math.exp(v - best), 0)
  return {
    id: routing_default.labels[scores.indexOf(best)],
    confidence,
  }
}
async function semanticMatch(ai, query) {
  let timer
  try {
    const vector = await Promise.race([
      ai.run(routing_default.encoder, {
        text: [query],
      }),
      new Promise((resolve) => {
        timer = setTimeout(() => resolve(null), 2600)
      }),
    ])
    return classify(vector?.data?.[0])
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}
export { semanticMatch }
