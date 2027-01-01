var clamp = (e, t, n) => Math.min(n, Math.max(t, e))
function player(bridge = !1) {
  return {
    bridge: bridge,
    x: bridge ? 0 : 0.46,
    facing: 1,
    speed: 0,
    air: 0,
    walkOnly: !1,
    crouching: !1,
    phase: `idle`,
    elapsed: 0,
    held: 0,
    jumpTime: -1,
    queue: 0,
    stride: 0.22,
    plant: [0, 0],
    clock: 0,
    pace: bridge ? 390 / 210 : ((16 / 9) * 0.49) / 0.32,
    input: 0,
    weight: 0,
    running: 0,
    squat: 0,
    settle: 0,
    pivot: 0,
  }
}
function jump(e) {
  e.jumpTime < 0 ? (e.jumpTime = 0) : e.jumpTime > 0.51 && (e.queue = 0.14)
}
function update(e, delta, direction) {
  e.clock += delta
  let r = e.bridge ? 390 : 0.49,
    i = e.phase,
    a = e.x,
    o = e.speed,
    s = e.running
  e.held = direction && direction === e.input ? e.held + delta : 0
  e.input = direction
  let c = direction * r * (e.held > 0.24 && !e.walkOnly ? 1 : 0.45)
  e.speed += clamp(c - e.speed, -r * delta * 10, r * delta * 10)
  e.pivot = Math.max(0, e.pivot - delta * 7)
  direction &&
    e.facing !== direction &&
    e.speed * direction >= 0 &&
    (e.weight > 0 && (e.pivot = 1), (e.facing = direction))
  let l = a + (o + e.speed) * delta * 0.5
  e.x = e.bridge ? l : clamp(l, 0.058, 0.942)
  l !== e.x && (e.speed = 0)
  let u = Math.abs(e.speed) / r,
    d = (e, n, r) => e + clamp(n - e, -delta / r, delta / r)
  if (
    ((e.running = d(e.running, clamp((u - 0.45) / 0.55, 0, 1), 0.22)),
    (e.weight =
      direction && o * direction < 0
        ? d(e.weight, 0, 0.091)
        : d(e.weight, +(u > 0), u > 0 ? 0.18 : 0.2)),
    (e.squat = d(e.squat, e.crouching && e.jumpTime < 0 ? 1 : 0, 0.17)),
    (e.settle = Math.max(0, e.settle - delta / 0.13)),
    e.jumpTime < 0)
  ) {
    let t = (Math.abs(e.x - a) / r) * e.pace,
      n = strideLength(e.running),
      i = (e.stride + t / n) % 1
    for (let r = 0; r < 2; r++) {
      let i = (e.stride + r * 0.5) % 1
      i + t / n >= 1 || !e.weight || e.pivot > 0
        ? (e.plant[r] = 0)
        : s !== e.running &&
          i <= supportTime(s) &&
          (e.plant[r] += touchdown(s) - touchdown(e.running) + i * (n - strideLength(s)))
    }
    e.stride = i
  } else e.air > 0.8 && e.plant.fill(0)
  if (((e.queue = Math.max(0, e.queue - delta)), e.jumpTime >= 0)) {
    e.jumpTime += delta
    let n = clamp((e.jumpTime - 0.055) / 0.51, 0, 1)
    e.air = 4 * n * (1 - n)
    e.jumpTime > 0.635 && ((e.settle = 1), (e.jumpTime = e.queue > 0 ? 0 : -1), (e.queue = 0))
  }
  e.phase =
    e.jumpTime >= 0
      ? `jump`
      : Math.abs(e.speed) < 0.001
        ? `idle`
        : Math.abs(e.speed) > 0.55 * r
          ? `run`
          : `walk`
  e.elapsed = e.phase === i ? e.elapsed + delta : 0
}
var strideLength = (e) => 0.73 + e * 0.77
var touchdown = (e) => 0.185 - 0.069 * e
var supportTime = (e) => (0.318 + 0.057 * (1 - e) ** 2) / strideLength(e)
function stickInput(e, t) {
  let n = t > 0.58 && Math.abs(e) < 0.66
  return {
    crouch: n,
    dir: !n && Math.abs(e) > 0.25 ? Math.sign(e) : 0,
    walkOnly: Math.abs(e) < 0.68,
    jump: t < -0.48,
  }
}
export { clamp, strideLength, supportTime, touchdown, jump, player, update, stickInput }
