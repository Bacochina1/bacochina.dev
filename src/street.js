import { journey } from './journey.js'
var streetFiles = [`art/street/twilight.webp`]
var _f = (e) => {
  let t = Math.min(1, Math.max(0, e))
  return t * t * (3 - 2 * t)
}
function vf(e, t) {
  let n = document.createElement(`canvas`)
  n.width = e
  n.height = t
  return n.getContext(`2d`, {
    willReadFrequently: !0,
  })
}
var cacheyf = new Map()
function bf(e, t, n, r, i) {
  let a = cacheyf.get(i)
  if (!a) {
    let e = vf(256, 256),
      t = e.createRadialGradient(128, 128, 0, 128, 128, 128)
    t.addColorStop(0, i)
    t.addColorStop(0.31, `#ffad4052`)
    t.addColorStop(1, `#ff942000`)
    e.fillStyle = t
    e.fillRect(0, 0, 256, 256)
    a = e.canvas
    cacheyf.set(i, a)
  }
  e.drawImage(a, t - r, n - r, 2 * r, 2 * r)
}
function xf(e, t, n, r) {
  e.beginPath()
  e.moveTo(t, n - r)
  e.quadraticCurveTo(t, n, t + r * 0.6, n)
  e.quadraticCurveTo(t, n, t, n + r)
  e.quadraticCurveTo(t, n, t - r * 0.6, n)
  e.quadraticCurveTo(t, n, t, n - r)
  e.fillStyle = `#fffed1`
  e.fill()
}
function Sf(e, t, n, r, i, a, o) {
  let s = r.reduce ? 2 : r.night ? r.elapsed : 2,
    c = (e) => t * (0.206 + 0.653 * e),
    l = (e) => n * (0.095 - 0.046 * e + 0.574 * e * (1 - e))
  e.save()
  e.globalAlpha = r.twilight * 0.88 * _f(s / 0.45)
  e.lineWidth = Math.max(0.7, n * 0.003)
  e.strokeStyle = `#361826`
  e.beginPath()
  e.moveTo(c(0), l(0))
  e.quadraticCurveTo(c(0.5), n * 0.359, c(1), l(1))
  e.stroke()
  for (let t = 0; t < 15; t++) {
    let u = (t + 0.5) / 15,
      d = _f((s - 0.16 - (i ? 1 - u : u) * 0.74) / 0.21),
      f = c(u),
      p = l(u),
      m = n * (t % 3 == 1 ? 0.013 : 0.0105)
    if (f + m * 6.2 < a || f - m * 6.2 > o) continue
    let h = r.reduce ? 1 : 0.9 + 0.1 * Math.sin(r.time * 2.8 + t * 2.1)
    e.globalAlpha = r.twilight * _f(s / 0.4)
    e.fillStyle = `#382723`
    e.fillRect(f - m * 0.54, p, m * 1.08, m * 1.2)
    e.beginPath()
    e.arc(f, p + 1.93 * m, m, 0, Math.PI * 2)
    e.fillStyle = `#89654e`
    e.fill()
    d &&
      ((e.globalAlpha = r.twilight * d * h),
      bf(e, f, p + 1.93 * m, 6.1 * m, `#ffe395f8`),
      (e.fillStyle = t % 3 == 1 ? `#fffef0` : `#fff7b0`),
      e.fill(),
      t % 3 == 1 && h > 0.89 && xf(e, f, p + 1.93 * m, 2.5 * m))
  }
  e.restore()
}
function Cf(e, t, n, r, i, a, o) {
  if (!r.active || !r.hits[1]) return
  let s = journey[i]?.title || journey.pt.title,
    c = r.mobile && !r.wide,
    l = r.reduce ? 1 : _f(r.ages[1] / 0.47),
    u = Math.min(2.7, Math.max(1.45, n * (c ? 0.0042 : 0.0056)))
  if (t * 0.805 + 34 * u < a || t * 0.805 - 34 * u > o) return
  let d = r.reduce ? 0 : r.time
  e.save()
  e.translate(t * 0.805, n * (c ? 0.284 : r.wide ? 0.237 : 0.185))
  e.scale(u, u)
  e.rotate(0.035 * Math.sin(d * 1.8) + 0.12 * (1 - l))
  e.globalAlpha = l
  e.translate(0, -7 * (1 - l))
  let f = (t, n, r, i, a) => {
    e.fillStyle = t
    e.fillRect(n, r, i, a)
  }
  for (let e of [-17, 17]) {
    f(`#42261e`, e, -13, 1.5, 9)
    f(`#ffdc88`, e + 0.45, -13, 0.6, 9)
  }
  f(`#352223`, -23, -6, 46, 14)
  f(`#352223`, -25, -4, 50, 10)
  f(`#c58049`, -22, -5, 44, 12)
  f(`#ffde83`, -24, -3, 48, 8)
  f(`#ffde83`, -22, -5, 44, 10)
  f(`#1c4646`, -21, -4, 42, 10)
  f(`#1c4646`, -23, -2, 46, 6)
  f(`#307375`, -20, -4, 40, 1)
  e.font = `700 7.75px Pixelify, monospace`
  e.textAlign = `center`
  e.textBaseline = `middle`
  e.fillStyle = `#fff7dc`
  e.fillText(s, 0, 1, 42)
  l < 1 && xf(e, -22 + 44 * l, -5, 3)
  e.restore()
}
function drawStreet(ctx, images, width, height, quest, language, view) {
  if (!quest.count) return
  let s = (view?.left ?? 0) * width,
    c = (view?.right ?? 1) * width
  if (quest.twilight < 0.001) {
    Cf(ctx, width, height, quest, language, s, c)
    return
  }
  let l = images[streetFiles[0]],
    u = quest.twilight
  ctx.save()
  ctx.globalAlpha = u
  ctx.drawImage(l, 0, 0, width, height)
  for (let t = 0; t < 2; t++) {
    let a = u,
      o = width * (t ? 0.869 : 0.173),
      l = height * (t ? 0.582 : 0.533),
      d = Math.max(height * 0.26, width * 0.105 + height * 0.021)
    if (!(o + d < s || o - d > c)) {
      ctx.globalAlpha = 0.31 * a
      bf(ctx, o, l, height * 0.26, `#ffda64e0`)
      for (let t = 0; t < 12; t++) {
        let s = quest.reduce ? 0.45 : (quest.time * 0.43 + t * 0.391) % 1
        ctx.globalAlpha = a * Math.sin(Math.PI * s)
        xf(
          ctx,
          o + width * (0.21 * (((t * 0.618) % 1) - 0.5)),
          l + height * (0.22 - s * 0.38),
          height * (t % 3 == 0 ? 0.021 : 0.01),
        )
      }
    }
  }
  if (u > 0.001) {
    for (let t = 0; t < 26; t++) {
      let a = quest.reduce ? 0 : quest.time,
        o = width * ([0.553, 0.582, 0.63, 0.66][t % 4] + 0.004 * Math.sin(t * 1.7 + a))
      if (o + width * 0.012 < s || o > c) continue
      let l = 0.5 + 0.5 * Math.cos(a * 2.5 + t * 3.7),
        d = height * (0.537 + (t % 7) * 0.014)
      ctx.globalAlpha = u * l
      ctx.fillStyle = `#fff8b0`
      ctx.fillRect(o, d, (0.004 + 0.008 * l) * width, height * 0.0035)
    }
    ctx.save()
    ctx.globalAlpha = u
    Sf(ctx, width, height, quest, 1, s, c)
    ctx.restore()
  }
  ctx.restore()
  Cf(ctx, width, height, quest, language, s, c)
}
function streetActorLight(e, t, n, r) {
  if (!r || r < 0.001) return null
  let i = e < 0.5 ? 0.168 : 0.856
  return {
    daylight: {
      day: 1 - r,
      night: r,
      dawn: 0,
      progress: 0.25,
      moon: !0,
    },
    lampDx: ((i - e) * n * 299) / t,
    interior: !0,
  }
}
var stateEf
function Df() {
  let e = vf(1, 384),
    t = e.createLinearGradient(0, 0.384 / 0.265, 0, 94.08 / 0.265)
  t.addColorStop(0, `#1f165000`)
  t.addColorStop(0.2, `#281a55b3`)
  t.addColorStop(1, `#120c38ed`)
  e.fillStyle = t
  e.fillRect(0, 0, 1, 384)
  let n = vf(768, 224)
  n.scale(768 / 0.288, 224 / 0.23)
  n.translate(0.113, 0.08)
  let r = n.createLinearGradient(0, -0.08, 0, 0.15)
  r.addColorStop(0, `#ffab1800`)
  r.addColorStop(0.28, `#ffac3d80`)
  r.addColorStop(1, `#ffaf2800`)
  n.fillStyle = r
  for (let e = 0; e < 4; e++) {
    let t = -0.113 + e * 0.056
    n.beginPath()
    n.moveTo(t, -0.08)
    n.lineTo(t + 0.05, -0.08)
    n.lineTo(t + 0.12, 0.15)
    n.lineTo(t + 0.068, 0.15)
    n.fill()
  }
  return {
    dark: e.canvas,
    panes: n.canvas,
  }
}
function streetLight(e, t, n, r, i = 0, a = 1) {
  if (!r.count || r.twilight < 0.001) return
  let { dark: o, panes: s } = (stateEf ??= Df())
  e.save()
  e.globalAlpha = r.twilight
  e.globalCompositeOperation = `multiply`
  e.drawImage(o, 0, n * 0.735, t, n * 0.265)
  e.globalCompositeOperation = `screen`
  e.globalAlpha = r.twilight * 0.89
  e.scale(t, n)
  for (let t = 0; t < 2; t++) {
    let n = t ? 0.856 : 0.168
    n + 0.24 < i ||
      n - 0.24 > a ||
      (e.save(),
      e.translate(n, 0.795),
      e.scale(t ? -1 : 1, 0.43),
      bf(e, 0, 0, 0.24, `#ffb23fc4`),
      e.drawImage(s, -0.113, -0.08, 0.288, 0.23),
      e.restore())
  }
  e.restore()
}
export { streetFiles, drawStreet, streetLight, streetActorLight }
