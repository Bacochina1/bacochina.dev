import { clamp, strideLength, supportTime, touchdown } from './physics.js'
import { footOffsets, portraitFile, portrait } from './portrait.js'
import { litSilhouette } from './bridgeLight.js'
var rig = {
  hip: [0, 0],
  neck: [0, -83],
  shoulder: [-6, -69],
  arm: 44,
  thigh: 76,
  shin: 73,
  sole: 16,
  toe: 33,
  heel: 12,
}
var profileSize = {
  width: 672,
  height: 712,
}
var profileParts = [
  [`leg`, 75, 530, 234, 477, 197, 636, 0.184, rig.thigh / 319, -6, 319],
  [`body`, 467, 10, 240, 478, 590, 437, 0.23, 0.214],
  [`calf`, 477, 525, 187, 479, 583, 598, 0.198, rig.shin / 395, -30, 395],
  [`head`, 57, 26, 319, 436, 190, 365, 0.151, 0.154],
  [`upper`, 849, 40, 208, 404, 969, 133, 0.145, rig.arm / 237, -32, 237],
  [`wrist`, 1228, 10, 174, 473, 1317, 93, 0.157, 0.14, 11, 320],
  [`boot`, 779, 688, 333, 187, 871, 753, 0.142, 0.141],
]
var packedRigs = new WeakMap()
function cutouts({ texture: texture }) {
  if (packedRigs.has(texture)) return packedRigs.get(texture)
  let t = {},
    n = 4,
    r = 4,
    i = 0
  for (let [a, o, s, c, l, u, d, f, p, m = 1, h = 0] of profileParts) {
    let g = Math.ceil(c * f * 3),
      _ = Math.ceil(l * p * 3)
    for (let v of a === `body` || a === `head` ? [!1] : [!1, !0]) {
      n + g + 4 > profileSize.width && ((n = 4), (r += i + 8), (i = 0))
      let y = {
        image: texture,
        u: n,
        v: r,
        sw: g,
        sh: _,
        x: (u - o) * f,
        y: (d - s) * p,
        w: c * f,
        h: l * p,
        angle: Math.atan2(h * p, m * f),
      }
      if (a === `upper`) {
        let e = (rig.arm - 4) / rig.arm
        y.y = (y.y + rig.arm) * e - rig.arm
        y.h *= e
      }
      t[a + (v ? `Far` : ``)] = y
      n += g + 8
      i = Math.max(i, _)
    }
  }
  packedRigs.set(texture, t)
  return t
}
var kd = 2 * Math.PI
var unit = (e) => clamp(e, 0, 1)
var mix = (e, t, n) => e + (t - e) * n
var cubic = (e, t, n, r, i) => {
  let a = 1 - i
  return a * a * a * e + 3 * a * a * i * t + 3 * a * i * i * n + i * i * i * r
}
var ease = (e) => cubic(0, 0, 1, 1, unit(e))
var arc = (e, t, n) => (e <= t ? cubic(0, 0, n, n, e / t) : cubic(n, n, 0, 0, (e - t) / (1 - t)))
function step(phase, run, plant = 0) {
  let r = strideLength(run),
    i = supportTime(run),
    a = touchdown(run),
    o = a - i * r
  plant < 0 && ((phase -= (plant / r) * (1 - ease((phase - i) / (1 - i)))), (plant = 0))
  let s = unit((phase - i) / (1 - i)),
    c = (r * (1 - i)) / 3
  if (phase <= i)
    return {
      x: a - phase * r + plant,
      y: 0,
      roll: 0,
    }
  let l = cubic(o, o - c, a + c, a, s),
    u = 0.929,
    d = a + 0.5 * r * (1 - i) * 0.07099999999999995
  return {
    x:
      mix(
        l,
        s < u ? cubic(o, o - c * u, d, d, s / u) : mix(d, a, ((s - u) / 0.07099999999999995) ** 2),
        run,
      ) +
      plant * (1 - ease(s / 0.45)),
    y: cubic(0, mix(0.095, 0.294, run), mix(0.042, 0.044, run), 0, s),
    roll: mix(0.31, 0.94, run) * arc(s, 0.24, 1) - 0.17 * arc(s, 0.84, 1),
  }
}
function dance(e, t, n) {
  let r = (e.sambaTime / 1.5) % 1,
    i = kd * r,
    a = Math.sin(i - 0.19),
    o = 0.5 - 0.5 * Math.cos(2 * i - 0.38)
  for (let e = 0; e < 2; e++) {
    let a = t[e],
      o = e ? -1 : 1,
      s = (r + e * 0.5) % 1,
      c = ease(s / 0.19) - ease((s - 0.34) / 0.16),
      l = arc(unit(s / 0.19), 0.48, 1),
      u = arc(unit((s - 0.34) / 0.16), 0.52, 1),
      d = arc(unit((s - 0.7) / 0.123), 0.57, 1)
    a.x += n * ((e ? 0.074 : 0.102) * c - 0.012 * d)
    a.y += n * (0.052 * l + 0.037 * u + 0.019 * d)
    a.roll += n * (0.12 * u - 0.085 * l + 0.16 * d)
    let f = o * Math.sin(i - 0.42)
    a.arm = mix(a.arm, -0.25 - 0.47 * f, n)
    a.elbow = mix(a.elbow, 1.06 + 0.18 * Math.cos(2 * i - 0.6) + 0.17 * f, n)
  }
  return {
    shift: n * (0.012 + 0.029 * a),
    sink: n * (0.012 + 0.028 * o + 0.009 * Math.sin(4 * i - 0.32)),
    tilt: n * (0.033 + 0.065 * Math.cos(i + 0.28)),
    nod: n * (0.045 * Math.sin(2 * i - 0.5) - 0.036),
    hem: n * 0.085 * Math.sin(2 * i - 0.74),
  }
}
function prepareStride(player, direction) {
  if (
    (player.launch &&
      (!player.weight ||
      (player.stride >= 0.5 && player.weight >= 1) ||
      player.air > 0.82 ||
      (direction && player.launch.dir !== direction)
        ? (player.launch = null)
        : (player.launch.peak = Math.max(player.launch.peak, player.weight))),
    !direction || player.speed || player.weight || player.jumpTime >= 0 || player.sambaWeight)
  )
    return
  let n =
      !player.bridge && player.activity
        ? footOffsets(player.activity).map((n) => (n * player.facing * direction - 9) / 299)
        : [-0.004, -0.046],
    r = (touchdown(0) - Math.max(...n)) / strideLength(0)
  player.plant.fill(0)
  player.running = 0
  player.stride = r
  player.launch = {
    dir: direction,
    x: player.x,
    start: r,
    peak: 0,
    rear: Math.min(...n),
  }
}
function launchDistance(e) {
  return e.launch ? ((e.x - e.launch.x) * e.launch.dir * e.pace) / (e.bridge ? 390 : 0.49) : 0
}
function pose(player, reducedMotion = !1) {
  let n = player.jumpTime,
    r = player.stride,
    i = ease(n > 0.525 ? (n - 0.525) / 0.108 : player.settle),
    a = n >= 0 ? arc(unit(n / 0.133), 0.42, 0.43) : 0,
    o = n >= 0 ? ease(player.air * 1.23) : 0,
    s = ease((n - 0.1) / 0.43),
    c = reducedMotion ? Number(player.crouching && n < 0) : ease(player.squat),
    l = Math.max(c, a, 0.63 * i),
    u = reducedMotion && player.phase === `idle` ? 0 : ease(player.weight),
    d = player.running,
    f = u * (1 - o),
    p = f * d,
    m = (r * 2) % 1,
    h = reducedMotion ? 0 : Math.sin((kd * player.clock) / 3.85),
    g = 0.5 - 0.5 * Math.cos(kd * m),
    _ =
      0.004 +
      f * mix(0.009 + 0.043 * (1 - g), 0.034 + 0.019 * (0.5 + 0.5 * Math.cos(kd * (m - 0.25))), d) +
      l * 0.214,
    v = reducedMotion ? 0 : Math.sin(Math.PI * player.pivot),
    y =
      0.014 +
      0.026 * (player.activityBlend ?? (player.activity && !player.bridge ? 1 : 0)) +
      u * (0.039 + d * 0.16) +
      0.54 * l +
      0.09 * v +
      (reducedMotion ? 0 : 0.009 * h + 0.016 * f * (g - 0.5) + o * (n - 0.27) * 0.59),
    b = Math.cos(kd * (r + 0.082)),
    x = !player.bridge && player.activity ? footOffsets(player.activity) : null,
    S = player.launch && u > 0 && (r < 0.5 || u < 1),
    C = S ? launchDistance(player) : 0,
    w = [0, 1].map((t) => {
      let n = t ? 1 : -1,
        i = step((r + t * 0.5) % 1, d, player.plant?.[t]),
        a = o * (t ? mix(0.12, 0.205, s) : mix(-0.21, -0.11, s)),
        c = t ? 0.118 + 0.093 * player.air - 0.056 * s : 0.04 + 0.093 * player.air + 0.054 * s,
        m = player.speed === 0 && u > 0 && u < 1 ? arc(u, 0.5, 1) : 0,
        h = mix(x ? (x[1 - t] - 9) / 299 : -0.025 - n * 0.021, i.x, u) * (1 - o) + a,
        g = i.y * f
      if (S) {
        let n = player.weight >= player.launch.peak ? 1 : ease(player.weight / player.launch.peak),
          s = i.x
        if (t === 1 && r < 0.5) {
          let t = 0.5 - player.launch.start,
            a = unit((r - player.launch.start) / t),
            c = touchdown(0) + t * strideLength(0),
            l = ease((a - 0.55) / 0.45)
          s = mix(mix(player.launch.rear, c, ease(a)) - C, i.x, l)
          g = mix(g, 0.041 * arc(a, 0.49, 1) * (1 - o), n * (1 - l))
        }
        h = mix(h, s * (1 - o) + a, n)
      }
      return {
        x: h,
        y: g + c * o + m * 0.033 * Math.abs(i.x) * 4,
        roll: i.roll * f + o * (t ? mix(0.36, 0.04, s) : mix(1.03, 0.73, s)),
        arm:
          mix(
            -0.056 + n * 0.044 - 0.311 * d * u + n * b * f * (0.42 + 0.455 * d),
            t ? mix(1.45, 0.46, s) : mix(-1.16, -0.47, s),
            o,
          ) -
          l * 0.76,
        elbow: mix(0.17 + 0.06 * u + 1.155 * p + n * b * 0.245 * p, 0.77, o) + 0.2 * l,
      }
    }),
    T =
      !reducedMotion && player.bridge && player.sambaWeight
        ? player.sambaWeight * (1 - u) * (1 - l) * (1 - o)
        : 0,
    E = T ? dance(player, w, T) : null
  return {
    feet: w,
    lean: y + (E?.tilt || 0),
    bend: l,
    airborne: o,
    drop: _ + (E?.sink || 0),
    breath: h,
    wind: p,
    turn: v,
    weight: u,
    rhythm: E,
  }
}
function skeleton(player, reducedMotion = !1, slope = 0) {
  let r = pose(player, reducedMotion),
    { feet: i, drop: a, bend: o, lean: s, breath: c, weight: l, airborne: u } = r,
    { thigh: d, shin: f, sole: p } = rig,
    m = d + f,
    h = slope * player.facing,
    g = Math.max(0.09 * h, -0.19 * h) * l * (1 - u) * (1 - o),
    _ = -m - p + (a + g) * 299,
    v = o * 299 * 0.105 - (r.rhythm?.shift || 0) * 299,
    y = i.map(({ x: e, y: t, roll: roll }) => {
      let r = e * 299,
        i = h * r,
        a = roll > 0 ? rig.toe : rig.heel,
        o = i - t * 299 - p * Math.cos(roll) - a * Math.abs(Math.sin(roll)),
        s = Math.sqrt(Math.max(0, m ** 2 - (r + v) ** 2)),
        c = o - s,
        l = Math.max(0, 3 - Math.abs(c - _)),
        u = Math.max(0, c - _) + (l * l) / 12,
        d = ease(t / 0.046)
      _ += u * (1 - d)
      o -= u * d
      return {
        x: r,
        y: o,
        ground: i,
        angle: roll + Math.atan(h),
      }
    }),
    b = y.map(({ x: e, y: t }) => {
      let n = e + v,
        r = t - _,
        i = Math.max(0.001, Math.hypot(n, r)),
        a = Math.atan2(r, n) - Math.acos(clamp((i * i + d * d - f * f) / (2 * i * d), -1, 1)),
        o = Math.cos(a) * d - v,
        s = Math.sin(a) * d + _
      return {
        x: o,
        y: s,
        angle: a,
        lower: Math.atan2(t - s, e - o),
      }
    }),
    x = _ - (reducedMotion ? 0 : c * 1.7 * (1 - l)),
    S = ([e, t]) => {
      let n = e - rig.hip[0],
        r = t - rig.hip[1]
      return {
        x: Math.cos(s) * n - Math.sin(s) * r - v,
        y: x + Math.sin(s) * n + Math.cos(s) * r,
      }
    },
    C = S(rig.neck),
    w = S(rig.shoulder),
    T =
      reducedMotion || (!player.bridge && player.activity && (player.weight || player.input))
        ? 0
        : arc(unit(((player.clock % 6.5) - 0.52) / 1.65), 0.46, 1) * (1 - l) * (1 - o) * (1 - u)
  C.angle =
    s * 0.36 -
    T * 0.105 -
    0.012 * c +
    0.025 * r.wind * Math.sin(kd * (player.stride * 2 - 0.19)) +
    (r.rhythm?.nod || 0)
  return {
    ...r,
    ankles: y,
    knees: b,
    pelvis: _,
    back: v,
    rib: x,
    head: C,
    shoulder: w,
    h: 299,
  }
}
var cacheVd = new WeakMap()
function drawShadow(e, t, n, r, i, a, o) {
  if (a < 0.001) return
  e.save()
  e.translate(t, n)
  e.rotate(o)
  e.scale(r, i)
  let s = cacheVd.get(e)
  s ||
    ((s = e.createRadialGradient(0, 0, 0, 0, 0, 1)),
    s.addColorStop(0, `#221817`),
    s.addColorStop(0.53, `rgba(34,24,23,0.48)`),
    s.addColorStop(1, `rgba(34,24,23,0)`),
    cacheVd.set(e, s))
  e.globalAlpha *= a
  e.fillStyle = s
  e.fillRect(-1, -1, 2, 2)
  e.restore()
}
function isIdle(e) {
  return (
    e.phase === `idle` &&
    !e.speed &&
    !e.input &&
    !e.crouching &&
    e.jumpTime < 0 &&
    !e.air &&
    !e.squat &&
    !e.weight
  )
}
function stepActivity(player, delta, enabled, reducedMotion, scene) {
  if (player.bridge) {
    if (
      enabled &&
      player.phase === `idle` &&
      !player.crouching &&
      !player.input &&
      player.jumpTime < 0 &&
      player.squat < 0.02 &&
      player.weight < 0.02 &&
      !reducedMotion
    ) {
      player.danceTime = (player.danceTime || 0) + delta
      let n = Math.max(0, (player.danceTime - 0.84) % 10.5)
      player.sambaTime = n
      player.sambaWeight = ease(n / 0.5) * (1 - ease((n - 5.62) / 0.58))
    } else {
      player.danceTime = 0
      player.sambaWeight = reducedMotion ? 0 : Math.max(0, (player.sambaWeight || 0) - delta * 6)
    }
    return
  }
  player.activity = scene
  let a = enabled && isIdle(player) && (reducedMotion || !player.settle)
  player.activityBlend = Number(a)
  a && !reducedMotion && (player.activityTime = (player.activityTime || 0) + delta)
}
function drawPlayer(
  ctx,
  assets,
  player,
  x,
  foot,
  height,
  sceneHeight,
  reducedMotion,
  slope = 0,
  preview = 0,
  light = null,
  lift = sceneHeight * (player.bridge ? 0.162 : 0.305),
) {
  let f = height / 299,
    p = player.activity,
    m = !player.bridge && p && assets.images?.[portraitFile(p)],
    h = m && (preview || !assets.texture || (isIdle(player) && (player.activityBlend ?? 1))),
    g = preview ? 1 : player.facing,
    _ = (player.air * lift) / f,
    v = h ? null : skeleton(player, reducedMotion, slope),
    y = Math.atan(slope * g)
  if (
    (ctx.save(),
    ctx.translate(x, foot),
    ctx.scale(g * f, f),
    drawShadow(ctx, 0, 1, 68 + 36 * player.air, 8 + 9 * player.air, 0.29 - 0.19 * player.air, y),
    h)
  )
    for (let t of footOffsets(p)) drawShadow(ctx, t, 1, 21, 3, 0.59, 0)
  else
    v.ankles.forEach((t, r) => {
      let i = v.feet[r].y + player.air
      drawShadow(
        ctx,
        t.x + 9,
        t.ground + 1 + y * 9,
        33 + 48 * i,
        4.5 + 16 * i,
        0.59 * Math.exp(-16 * i),
        y,
      )
    })
  _ && ctx.translate(0, -_)
  light && (player.bridge || light.interior)
    ? (ctx.scale(g, 1),
      litSilhouette(ctx, height, light, (e) => {
        e.scale(g, 1)
        b(e)
      }))
    : b(ctx)
  ctx.restore()
  function b(e) {
    if (h) return portrait(e, m, player, reducedMotion)
    let r = cutouts(assets),
      { feet: i, ankles: a, knees: o, pelvis: c, back: l, rib: u, head: d, shoulder: f, lean: p } = v
    function g(t, n, r, i) {
      e.save()
      e.translate(n, r)
      e.rotate(i - t.angle)
      e.drawImage(t.image, t.u, t.v, t.sw, t.sh, -t.x, -t.y, t.w, t.h)
      e.restore()
    }
    function _(e) {
      let t = a[e],
        n = o[e],
        i = e ? `` : `Far`
      g(r[`boot` + i], t.x, t.y, t.angle)
      g(r[`calf` + i], n.x, n.y, n.lower)
      g(r[`leg` + i], -l, c, n.angle)
    }
    function y(e) {
      let t = e ? `` : `Far`,
        n = Math.PI / 2 - i[e].arm,
        a = n - i[e].elbow,
        o = f.x + (e ? -1 : 8),
        s = f.y
      g(r[`upper` + t], o, s, n)
      g(r[`wrist` + t], o + Math.cos(n) * rig.arm, s + Math.sin(n) * rig.arm, a)
    }
    y(0)
    _(0)
    _(1)
    g(r.head, d.x, d.y, d.angle)
    g(r.body, -l, u, p)
    y(1)
  }
}
export {
  drawPlayer,
  cutouts,
  stepActivity,
  prepareStride,
  profileSize,
  profileParts,
  step,
  pose,
  skeleton,
}
