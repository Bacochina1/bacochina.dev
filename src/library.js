import { clamp } from './physics.js'
var kf = 1774
var Af = 887
var jf = Math.PI * 2
function Mf(e) {
  let t = clamp(e, 0, 1)
  return t * t * (3 - 2 * t)
}
var stateNf
var statePf
function Ff(e, t) {
  let n = e.createRadialGradient(0, 0, 0, 0, 0, 1)
  n.addColorStop(0, t)
  n.addColorStop(1, t + `00`)
  return n
}
function If(e, t, n, r, i, a = !1) {
  let o = a ? (statePf ??= Ff(e, `#64f9ed`)) : (stateNf ??= Ff(e, `#ffe682`))
  e.save()
  e.translate(t, n)
  e.scale(r, r)
  e.fillStyle = o
  e.globalAlpha = i
  e.fillRect(-1, -1, 2, 2)
  e.restore()
}
var cacheLf = new WeakMap()
var Rf = [
  [617, 626],
  [681, 697],
  [763, 771],
  [829, 857],
  [917, 926],
  [995, 1009],
  [1050, 1058],
]
var zf = [
  [205, 282],
  [291, 375],
  [384, 476],
  [485, 543],
]
function Bf(e) {
  if (cacheLf.has(e)) return cacheLf.get(e)
  let t = document.createElement(`canvas`)
  t.width = 482
  t.height = 342
  let n = t.getContext(`2d`),
    r = e.width / kf,
    i = e.height / Af,
    a = (t, a, o, s) => n.drawImage(e, t * r, 203 * i, a * r, 342 * i, o, 0, s, 342)
  a(597, 482, 0, 482)
  let o = new Path2D()
  for (let e = 0; e < Rf.length; e++) {
    let [t, n] = Rf[e],
      r = Math.floor((n - t) / 2)
    if ((a(t - 5, 5, t - 597, r), a(n, 5, t + r - 597, n - t - r), e > 0))
      for (let [n, r] of zf) {
        let i = Rf[e - 1][1]
        o.rect(i, n, t - i, r - n)
      }
  }
  let s = {
    layer: t,
    panes: o,
  }
  cacheLf.set(e, s)
  return s
}
function Vf(e, t, n, r, i, a) {
  let { layer: o, panes: s } = Bf(t)
  e.save()
  e.clip(s)
  e.translate(n, 0)
  e.drawImage(o, 597, 203)
  i = Math.max(i, 626) - n
  a = Math.min(a, 1050) - n
  e.fillStyle = `#fffde3`
  for (let t = 0; t < 16; t++) {
    let n = 852 + ((t * 71) % 188)
    if (n + 10 < i || n > a) continue
    let o = Math.sin(r * 1.7 + t * 4.2) ** 4
    e.globalAlpha = 0.82 * o
    e.fillRect(n, 467 + ((t * 37) % 67), 2 + 8 * o, 1.6)
  }
  e.globalAlpha = 0.73
  e.strokeStyle = `#715849`
  e.lineWidth = 2.4
  for (let t = 0; t < 3; t++) {
    let n = 579 + ((r * 39 + t * 27) % 790)
    if (n + 13 < i || n - 13 > a) continue
    let o = 237 - t * 9 + 5 * Math.cos(1.5 * r + t),
      s = 5 * Math.sin(5.5 * r + t)
    e.beginPath()
    e.moveTo(n - 10, o + s)
    e.quadraticCurveTo(n - 4, o - 3, n, o + 3)
    e.quadraticCurveTo(n + 4, o - 3, n + 10, o + s)
    e.stroke()
  }
  e.restore()
}
function drawLibrary(ctx, images, width, height, quest, language, view) {
  let s = images[`art/worlds/lakeside-far.webp`]
  ctx.drawImage(s, 0, 0, width, height)
  let c = (view.left ?? 0) * kf,
    l = (view.right ?? 1) * kf,
    u = quest.reduce ? 0 : quest.time
  ctx.save()
  ctx.scale(width / kf, height / Af)
  !quest.reduce &&
    c < 1050 &&
    l > 626 &&
    Vf(ctx, s, clamp((view.track * kf * 0.04) / width - view.x * 4, -17, 17), u, c, l)
  ctx.globalCompositeOperation = `screen`
  for (let t of [355, 1156, 1694])
    t + 98 < c || t - 98 > l || If(ctx, t, 162, 98, 0.38 + 0.09 * Math.sin(u * 1.8 + t))
  if (
    (c < 488 && l > 326 && If(ctx, 407, 440, 81, 0.46 + 0.09 * Math.cos(u * 1.34)),
    c < 399 &&
      l > 275 &&
      If(ctx, 337, 469, 62, quest.completed ? 0.76 : 0.33 + 0.1 * Math.cos(u * 2.8), !0),
    !quest.reduce)
  ) {
    ctx.fillStyle = `#fffad0`
    for (let t = 0; t < 38; t++) {
      let n = 167 + ((t * 239) % 1420) - view.x * 8
      if (n + 17 < c || n - 17 > l) continue
      let r = (u * (0.064 + (t % 4) * 0.015) + t * 0.618) % 1,
        i = n + 14 * Math.sin(r * 6 + t),
        a = 682 - r * 480 + 24 * Math.cos(t),
        s = 1 + (t % 3)
      ctx.globalAlpha = 0.78 * Math.sin(r * Math.PI) ** 2
      ctx.fillRect(i - s, a - 1, s * 2, 2)
      ctx.fillRect(i - 1, a - s, 2, s * 2)
    }
  }
  ctx.restore()
}
function libraryPetals(e, t, n, r, i) {
  let a = (i.left ?? 0) * t,
    o = (i.right ?? 1) * t
  e.save()
  for (let s = 0; s < 9; s++) {
    let c = (r * (0.07 + (s % 3) * 0.013) + s * 0.419) % 1,
      l = t * (0.08 + ((s * 0.38) % 0.84) + 0.055 * Math.sin(9 * c + s) - i.x * 0.012) - i.track * 0.13,
      u = n * (0.0045 + (s % 3) * 0.002)
    if (l + u < a || l - u > o) continue
    let d = n * (0.014 + c * 0.85 - i.y * 0.015)
    e.globalAlpha = Math.sin(Math.PI * c) * 0.78
    e.fillStyle = [`#ffe98e`, `#cddd5a`, `#ffb8a2`][s % 3]
    e.beginPath()
    e.ellipse(l, d, u, u * (0.1 + 0.45 * Math.abs(Math.cos(12 * c))), 11 * c + s, 0, jf)
    e.fill()
  }
  e.restore()
}
var X = {
  k: `#102b26`,
  b: `#96501e`,
  o: `#df8729`,
  y: `#ffcb50`,
  l: `#fff1a3`,
  w: `#fffde4`,
  d: `#123947`,
  t: `#106072`,
  a: `#159392`,
  f: `#59d9bf`,
  r: `#ed5439`,
  g: `#21864b`,
  m: `#bfff9a`,
  s: `#dca872`,
}
var cacheWf = new Map()
function Gf(e, t, n, r, i) {
  if (i < 0.5) return
  let a = cacheWf.get(t)
  if (!a) {
    a = document.createElement(`canvas`)
    a.width = t[0].length
    a.height = t.length
    let e = a.getContext(`2d`)
    t.forEach((t, n) => {
      for (let r = 0; r < t.length; r++)
        t[r] !== `.` && ((e.fillStyle = X[t[r]]), e.fillRect(r, n, 1, 1))
    })
    cacheWf.set(t, a)
  }
  let o = (i * a.height) / a.width
  e.drawImage(a, n - i / 2, r - o / 2, i, o)
}
var Kf = [
  `..kkkkkkkkkkkkkkkkkk..`,
  `.kaffffffffffffffffak.`,
  `kattaaaaaaaaaaaaaaatk.`,
  `ktytdttyyyyyyyyyyytdk.`,
  `ktytdtyyttttttttyytdk.`,
  `kattdtyttttttttttytdk.`,
  `kattdtytttlltttttytdk.`,
  `kattdtyttllyttwttytdk.`,
  `kattdtytlltttwlwtytdk.`,
  `kattdtytlyttttwttytdk.`,
  `kattdtytlytttttttytdk.`,
  `kattdtytlyyttttttytdk.`,
  `kattdtytlyyyttttlytdk.`,
  `kattdtyttlyyyyyylytdk.`,
  `kattdtytttlyyyyltytdk.`,
  `kattdtyttttttttttytdk.`,
  `ktytdtyyttttttttyytdk.`,
  `ktytdttyyyyyyyyyyytdk.`,
  `katttttttttttttttttdk.`,
  `kdkkkkkkkkkkkkkkkkkkk.`,
  `kkswwwwwwwwwwwwwwwwk..`,
  `kkslllllllllrrrllllk..`,
  `.kasssssssssrrrssssak.`,
  `..kkkkkkkkkkrrrkkkkkk.`,
  `............r.r.......`,
]
var qf = [
  `...kkkkkkkkk...`,
  `..kmmmmmmmmmk..`,
  `.kmggggggggggk.`,
  `kmggggggggggggk`,
  `kmgggggggggwwgk`,
  `kmggggggggwwwgk`,
  `kmgggggggwwwggk`,
  `kmggwgggwwwgggk`,
  `kmggwwgwwwggggk`,
  `kmgggwwwwgggggk`,
  `kmggggwwggggggk`,
  `kgggggggggggggk`,
  `.kgggggggggggk.`,
  `..kgggggggggk..`,
  `...kkkkkkkkk...`,
]
var Jf = [
  `...kkkkkkk.......`,
  `..kllllllok......`,
  `.klyyyyyyyok.....`,
  `klykdddddkook....`,
  `klydfwwwffdyk....`,
  `klydfwfffadyk....`,
  `klydffffaadyk....`,
  `klydffaaaadyk....`,
  `koydaaaaatdyk....`,
  `kooykddddkyok....`,
  `.koyyyyyyyokk....`,
  `..koooooookyyk...`,
  `...kkkkkkkkylok..`,
  `...........kylok.`,
  `............kyyok`,
  `.............kook`,
  `..............kk.`,
]
var Yf = [
  `.kkkkkkkkkkkkkkkkkk.`,
  `kwwwwwwwwwwwwwwwwwwk`,
  `kbyllllllllllllllybk`,
  `kwbbyllllllllllybbwk`,
  `kwwwbbyllllllybbwwwk`,
  `kwwwwwbbrrrrbbwwwwwk`,
  `kwwwwwwroyyrrwwwwwwk`,
  `kwwwwwbrorrorbwwwwwk`,
  `kwwwbbwwrrrrwwbbwwwk`,
  `kwbbwwwwwwwwwwwwbbwk`,
  `kbyyyyyyyyyyyyyyyybk`,
  `kssssssssssssssssssk`,
  `.kkkkkkkkkkkkkkkkkk.`,
]
function Xf(e, t, n, r, i) {
  if (i <= 0 || i >= 1) return
  let a = Math.sin(i * Math.PI) * r * 0.092
  for (let o = 0; o < 6; o++) {
    let s = (o * jf) / 6 + 0.52,
      c = t + Math.cos(s) * r * (0.5 + 0.4 * i),
      l = n + Math.sin(s) * r * (0.59 + 0.4 * i)
    e.fillStyle = o % 2 ? `#fff5bd` : `#ffce5e`
    e.fillRect(c - a, l - a / 3, a * 2, (a * 2) / 3)
    e.fillRect(c - a / 3, l - a, (a * 2) / 3, a * 2)
  }
}
function drawBook(e, t, n, r, i, a, o) {
  if (!r.active) return
  let s = r.reduce ? 0 : r.time,
    c = Math.min(n * 0.152, o * 0.28),
    l = t * 0.775,
    u = t * 0.19,
    d = n * 0.53,
    f = r.sending ? (r.completed ? 1 : Mf((r.goals[0][0] - i.x - 0.012) / 0.087)) : 0
  if ((e.save(), (e.imageSmoothingEnabled = !1), l > a - c && l < a + o + c)) {
    let t = r.count >= 2 && r.result?.copies !== 0,
      i = r.count ? (1 - f) * (r.reduce ? 1 : Mf(r.ages[0] * 2.4)) : 0,
      a = t ? (1 - f) * (r.reduce ? 1 : Mf(r.ages[1] * 4.2)) : 0,
      o = c * (0.91 * i + 0.09 * a),
      u = n * 0.606 - o * 0.56 - i * n * 0.051
    if (
      (If(e, l, u, Math.max(o, c * 0.5), 0.18 + 0.3 * i + 0.11 * Math.sin(s * 3)),
      (e.globalAlpha = 1),
      (r.count < 2 || t) && Gf(e, Kf, l, u, o),
      r.count === 1)
    ) {
      let t = r.ages[0]
      Gf(
        e,
        Jf,
        l + (0.14 + 0.32 * Math.sin(t * 5)) * o,
        u + o * (0.18 + 0.18 * Math.cos(t * 5)),
        o * 0.66 * Mf(t * 5),
      )
    }
    t &&
      (Gf(e, qf, l + o * 0.33, u - o * 0.42, o * 0.44 * a),
      !r.reduce && !r.sending && Xf(e, l, u, o, r.ages[1] * 1.4))
  }
  if (!r.started && u + c > a && u - c < a + o) Gf(e, Yf, u, d, c * 0.44)
  else if (r.sending) {
    let a = Mf(r.handoff),
      o = r.mobile && !r.wide,
      l = i.x * t + c * (o ? 0.69 : 1.05),
      p = n * 0.51 + c * 0.048 * Math.sin(s * 4.2),
      m = (e) => l + (u - l) * e,
      h = (e) => p + (d - p) * e - n * (o ? 0.135 : 0.207) * Math.sin(e * Math.PI),
      g = Mf((a - 0.8) * 5)
    if (!r.reduce && a > 0 && a < 1) {
      e.fillStyle = `#fff3b7`
      for (let t = 1; t <= 3; t++) {
        let n = a - t * 0.083,
          r = c * (0.056 - 0.012 * t) * Math.sin(a * Math.PI)
        n > 0 && e.fillRect(m(n) - r, h(n) - r, r * 2, r * 2)
      }
    }
    Gf(e, Yf, m(a), h(a), c * (0.74 - a * 0.33) * (1 - g) * f)
    Gf(e, qf, u, d, c * 0.52 * g)
    r.completed && !r.reduce && Xf(e, u, d, c * 0.73, r.elapsed * 1.4)
  }
  e.restore()
}
export { drawLibrary, drawBook, libraryPetals }
