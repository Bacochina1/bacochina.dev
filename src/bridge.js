import { nightFile, dayCloudFile, yu, vu, lightAt, atmosphere, G, vegetation } from './daylight.js'
var bridgeFiles = [
  ...[`sky`, `clouds`, `hills`, `village`, `oak`, `bridge`, `flowers`].map(
    (e) => `art/bridge/` + e + `.webp`,
  ),
  nightFile,
  dayCloudFile,
]
var cachePu = new WeakMap()
function bridgeWarmup(e) {
  return [() => yu(e[bridgeFiles[0]], !1), () => Iu(e[bridgeFiles[4]]), () => yu(e[nightFile], !0)]
}
function Iu(e) {
  if (!cachePu.has(e)) {
    let t = document.createElement(`canvas`)
    t.width = 1232
    t.height = 720
    let n = t.getContext(`2d`)
    n.drawImage(e, 0, 0, e.width, 355, 0, 0, t.width, 320)
    n.drawImage(e, 0, 355, e.width, 93, 0, 320, t.width, 300)
    n.drawImage(e, 0, 448, e.width, 102, 0, 620, t.width, 100)
    cachePu.set(e, t)
  }
  return cachePu.get(e)
}
var Lu = 2460
var Ru = [
  {
    x: -947,
    span: 1035,
    height: 563,
    dir: 1,
  },
  {
    x: 959,
    span: 793,
    height: 550,
    dir: -1,
  },
]
function zu(e, t) {
  return Vu(e - t + Lu / 2, Lu) - Lu / 2
}
function Bu(e, t, n, r, i, a, o, s) {
  let { dir: c } = n,
    l = Math.min(1, o / 160),
    u = n.span * (0.9 + 0.1 * l),
    d = n.height + 130 * (1 - l),
    f = a ? 0 : Math.sin(i * 0.89 + c) * 0.006 + Math.sin(i * 1.74) * 0.003
  if (
    (e.save(),
    e.translate(r, 532),
    e.transform(c, 0, f + 0.074 * c, 1, 0, 0),
    vu(e, Iu(t), -u / 2, -d, u, d, s),
    e.restore(),
    !a)
  )
    for (let t = 0; t < 9; t++) {
      let n = (i * (0.097 + (t % 3) * 0.006) + t * 0.381) % 1,
        a = u * (0.37 * Math.sin(t * 5.43) + 0.06 * Math.sin(8 * n + t) + 0.076 * n),
        o = 80 + 395 * n + 55 * Math.sin(t)
      e.save()
      e.translate(r + a, o)
      e.rotate(t + n * 10)
      e.globalAlpha = Math.sin(Math.PI * n) * 0.78
      e.fillStyle = t % 2 ? `#a4a242` : `#deb858`
      e.beginPath()
      e.ellipse(0, 0, 6, 1.5 + Math.sin(n * 23 + t), 0, 0, Math.PI * 2)
      e.fill()
      e.restore()
    }
}
var Vu = (e, t) => ((e % t) + t) % t
var cacheHu = new WeakMap()
var Uu = [
  [-186, 598],
  [-139, 614],
  [-168, 636],
  [-79, 638],
  [-118, 651],
  [-142, 660],
  [-177, 681],
  [-97, 694],
  [-245, 702],
  [139, 675],
  [172, 683],
  [217, 698],
  [20, 710],
  [-385, 730],
  [489, 744],
]
var Wu = [
  [-1230, 517],
  [-1011, 517],
  [-851, 515],
  [-746, 511],
  [-631, 502],
  [-543, 491],
  [-441, 477],
  [-330, 464],
  [-264, 457],
  [-180, 449],
  [-87, 442],
  [0, 440],
  [98, 444],
  [181, 450],
  [291, 461],
  [392, 473],
  [499, 487],
  [607, 501],
  [724, 509],
  [824, 514],
  [1011, 517],
  [1230, 517],
]
function bridgeGround(e) {
  let t = Vu(e + Lu / 2, Lu) - Lu / 2,
    n = Wu.findIndex((e) => e[0] > t),
    [r, i] = Wu[n - 1],
    [a, o] = Wu[n],
    [s, c] = Wu[Math.max(0, n - 2)],
    [l, u] = Wu[Math.min(Wu.length - 1, n + 1)],
    d = a - r,
    f = (t - r) / d,
    p = 1 - f,
    m = i + (d * (o - c)) / (a - s) / 3,
    h = o - (d * (u - i)) / (l - r) / 3
  return i * p * p * p + 3 * m * p * p * f + 3 * h * p * f * f + o * f * f * f
}
function Ku(e, t) {
  let n = Math.max(e / 2022, t / 778),
    r = e / n,
    i = t / n
  return {
    scale: n,
    w: r,
    h: i,
    top: Math.max(0, Math.min(778 - i, 452 - i / 2)),
    playerHeight: Math.min(156, i * 0.285),
  }
}
function qu(e, t, n, r) {
  let i = n / 2 - Lu / 2 - r,
    a = i - Math.ceil(i / Lu) * Lu
  for (let r = a; r < n; r += Lu) e.drawImage(t, r, 270)
}
function Ju(e, t, n, r, i) {
  if (!(i >= 0.85)) {
    e.save()
    e.fillStyle = `#423939`
    e.globalAlpha = 0.83 * (1 - i / 0.85)
    for (let i = 0; i < 4; i++) {
      let a = n + i * 7.17,
        o = Vu(t * 0.42 + 82 * n - r * 0.16 - i * 57 + 19 * Math.sin(i * 2.3) + 50, t + 100) - 50,
        s = 240 + 11 * i + 29 * Math.sin(n * 0.46 + i * 1.84) + 7 * Math.cos(a * 1.1),
        c = 3 + 8 * Math.sin(a * 12) * Math.max(0, Math.sin(a * 1.57)),
        l = 0.67 + 0.37 * Math.cos(i * 2.7) ** 2
      e.save()
      e.translate(o, s)
      e.scale(l, l)
      e.beginPath()
      e.moveTo(-15, -c)
      e.quadraticCurveTo(-6, -c - 4, 0, -1)
      e.quadraticCurveTo(6, -c - 6, 16, -c - 3)
      e.quadraticCurveTo(8, -c - 3, 2, 2)
      e.lineTo(-3, 4)
      e.quadraticCurveTo(-7, -c, -15, -c)
      e.fill()
      e.restore()
    }
    e.restore()
  }
}
function Yu(e, t, n, r) {
  e.save()
  e.strokeStyle = `#fff8cf`
  e.lineWidth = 1.7
  for (let [i, a] of [
    [-265, 652],
    [235, 644],
    [-132, 690],
    [40, 724],
  ]) {
    let o = t / 2 + Vu(Lu / 2 + i - n, Lu) - Lu / 2
    if (!(o < -105 || o > t + 105))
      for (let t = 0; t < 3; t++) {
        let n = (r * 0.38 + t / 3 + a * 0.017) % 1,
          i = 8 + 86 * n
        e.globalAlpha = Math.sin(Math.PI * n) * 0.58
        e.beginPath()
        e.ellipse(o + n * 29, a + n * 8, i, i * 0.115, 0, 0.13, 2.72)
        e.stroke()
      }
  }
  e.restore()
}
function drawBridge(ctx, images, width, height, position, time, reducedMotion, player, active) {
  let [l, u, d, f, p, m, h] = bridgeFiles.map((e) => images[e]),
    { scale: g, w: _, h: v, top: y, playerHeight: b } = Ku(width, height),
    x = bridgeGround(position),
    S = reducedMotion ? 0 : time,
    C = ctx,
    w = Math.max(1, Math.sqrt(7e5 / (width * height)))
  if (ctx.canvas.width > width * w * 1.05) {
    let t = cacheHu.get(ctx)
    t ||
      ((t = document.createElement(`canvas`).getContext(`2d`, {
        alpha: !1,
      })),
      cacheHu.set(ctx, t))
    let i = Math.round(width * w),
      a = Math.round(height * w)
    ;(t.canvas.width !== i || t.canvas.height !== a) && ((t.canvas.width = i), (t.canvas.height = a))
    t.setTransform(i / width, 0, 0, a / height, 0, 0)
    C = t
  }
  function T(e, t, r, a, o, s = e.width, c = e.height) {
    let l = Vu(_ / 2 + t - s / 2 - position * o + s, a) - s
    if (s === a) {
      let t = (g * C.canvas.width) / width
      for (let n = l; n < _; n += a) {
        let i = Math.round(n * t),
          o = Math.round((n + a) * t)
        C.drawImage(e, i / t, r, (o - i) / t, c)
      }
    } else for (let t = l; t < _; t += a) C.drawImage(e, t, r, s, c)
  }
  C.save()
  C.imageSmoothingQuality = `low`
  C.scale(g, g)
  C.translate(0, -y)
  let E = lightAt(active?.distance ?? Math.abs(position)),
    { night: D, day: O } = E
  atmosphere(C, l, u, images[dayCloudFile], images[nightFile], _, v, y, S, E, T)
  reducedMotion || Ju(C, _, S, position, D)
  T(d, 0, 310, d.width, reducedMotion ? 0 : 0.2)
  let k = reducedMotion ? 0 : 0.45
  if ((T(f, 0, 226, f.width, k), D > 0)) {
    let e = _ / 2 - f.width / 2 - position * k
    for (let t = Vu(e, f.width) - f.width; t < _; t += f.width)
      for (let [e, n] of [
        [1360, 398],
        [1399, 396],
        [1434, 393],
        [1398, 442],
        [1434, 439],
      ])
        t + e < -36 ||
          t + e > _ + 36 ||
          G(C, t + e, n, 38, `lamp`, D * (0.78 + 0.065 * Math.sin(S * 2 + e)))
  }
  function A(e) {
    for (let t of Ru) {
      let n = _ / 2 + zu(t.x, position)
      for (let r = n - Lu; r < _ + t.span; r += Lu) r > -t.span / 2 && r < _ + t.span / 2 && e(t, r)
    }
  }
  if ((A((e, t) => Bu(C, p, e, t, S, reducedMotion, y, D)), qu(C, m, _, position), !reducedMotion)) {
    Yu(C, _, position, S)
    C.fillStyle = `#fff8c3`
    for (let [e, t] of Uu) {
      let n = _ / 2 + Vu(Lu / 2 + e - position, Lu) - Lu / 2
      if (n < -12 || n > _ + 12) continue
      let r = S * (1.7 + (t % 7) * 0.23) + e,
        a = Math.max(0, Math.sin(r)) ** 3
      C.globalAlpha = a * 0.82
      C.beginPath()
      C.ellipse(n + Math.sin(r * 0.5) * 4, t, 3 + a * 7, 1.3, 0, 0, Math.PI * 2)
      C.fill()
    }
    C.globalAlpha = 1
  }
  vegetation(C, _, v, y, S, E)
  let j = _ / 2 + Vu(Lu / 2 - 264 - position, Lu) - Lu / 2
  if (j > -85 && j < _ + 85) {
    let e = (1 - O) * (0.87 + 0.06 * Math.sin(S * 1.7))
    G(C, j, 319, 83, `lamp`, e * (0.41 + D * 0.59))
    G(C, j, 319, 32, `noon`, e * D)
    G(C, j, 450, 88, `lamp`, e * D * 0.35)
  }
  C.restore()
  C !== ctx &&
    (ctx.save(),
    (ctx.imageSmoothingQuality = `low`),
    ctx.drawImage(C.canvas, 0, 0, width, height),
    ctx.restore(),
    (C = ctx))
  player(
    width / 2,
    (x - y) * g,
    b * g,
    (bridgeGround(position + 10) - bridgeGround(position - 10)) / 20,
    {
      daylight: E,
      lampDx: j - _ / 2,
    },
  )
  C.save()
  C.scale(g, g)
  C.translate(0, -y)
  A((e, t) => {
    C.save()
    C.translate(t + e.dir * 55, 780)
    C.transform(e.dir, 0, reducedMotion ? 0 : 0.015 * Math.sin(S * 1.4 + e.dir), 1, 0, 0)
    let n = e.dir > 0 ? 495 : 408,
      r = (n * h.height) / h.width
    vu(C, h, -n / 2, -r, n, r, D)
    C.restore()
  })
  C.restore()
}
export { bridgeFiles, drawBridge, bridgeWarmup, Ku }
