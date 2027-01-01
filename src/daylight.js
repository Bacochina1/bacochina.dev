var cycle = 5100
var nightFile = `art/bridge/night.webp`
var dayCloudFile = `art/bridge/clouds-day.webp`
var du = Math.PI * 2
var cachefu = new WeakMap()
var cachepu = new Map()
var mu = (e) => Math.max(0, Math.min(1, e))
function hu(e, t, n) {
  let r = mu((n - e) / (t - e))
  return r * r * (3 - 2 * r)
}
function lightAt(e = 0) {
  let t = (e % cycle) / cycle,
    n = hu(0.003, 0.159, t),
    r = hu(0.355, 0.536, t),
    i = hu(0.536, 0.68, t),
    a = hu(0.795, 0.989, t),
    o = n - r,
    s = r - i,
    c = i - a,
    l = t >= 0.04 && t < 0.49
  return {
    night: o,
    dawn: s,
    day: c,
    moon: l,
    progress: l ? (t - 0.04) / 0.45 : (t + (t < 0.04 ? 0.51 : -0.49)) / 0.55,
  }
}
function _u(e, t, n = !1) {
  let r = document.createElement(`canvas`)
  r.width = e
  r.height = t
  return r.getContext(`2d`, {
    willReadFrequently: n,
  })
}
function vu(e, t, n, r, i, a, o) {
  if (
    (o < 1 && (e.save(), (e.globalAlpha = 1 - hu(0.72, 1, o)), e.drawImage(t, n, r, i, a), e.restore()),
    !(o <= 0))
  ) {
    if (!cachefu.has(t)) {
      let e = _u(t.width, t.height)
      e.drawImage(t, 0, 0)
      e.globalCompositeOperation = `source-atop`
      e.fillStyle = `#07174586`
      e.fillRect(0, 0, t.width, t.height)
      cachefu.set(t, e.canvas)
    }
    e.save()
    e.globalAlpha = o
    e.drawImage(cachefu.get(t), n, r, i, a)
    e.restore()
  }
}
function yu(e, t) {
  if (cachefu.has(e)) return cachefu.get(e)
  let n = _u(e.width, e.height, !0)
  n.drawImage(e, 0, 0)
  let [r, i, a, o] = t ? [436, 342, 132, 689] : [449, 374, 106, 310],
    s = _u(a * 2, a * 2, !0)
  s.drawImage(e, a - o, a - i)
  let c = s.createRadialGradient(a, a, 0, a, a, a)
  c.addColorStop(0, `#000`)
  c.addColorStop(t ? 0.46 : 0.43, `#000`)
  c.addColorStop(1, `#0000`)
  s.globalCompositeOperation = `destination-in`
  s.fillStyle = c
  s.fillRect(0, 0, a * 2, a * 2)
  n.drawImage(s.canvas, r - a, i - a)
  cachefu.set(e, n.canvas)
  return n.canvas
}
function bu(e) {
  if (cachefu.has(e)) return cachefu.get(e)
  let t = _u(e.width, e.height, !0)
  t.drawImage(e, 0, 0)
  let n = t.createLinearGradient(0, 0, 0, e.height)
  n.addColorStop(0, `#399cf3e9`)
  n.addColorStop(0.56, `#77dbffed`)
  n.addColorStop(1, `#d6fffde6`)
  t.fillStyle = n
  t.fillRect(0, 0, e.width, e.height)
  cachefu.set(e, t.canvas)
  return t.canvas
}
function G(e, t, n, r, i, a) {
  if (!(a < 0.002)) {
    if (!cachepu.has(i)) {
      let e = _u(192, 192, !0),
        t = {
          sun: `#ffba43`,
          moon: `#9acfff`,
          lamp: `#ffb32d`,
          noon: `#fffdd5`,
        }[i],
        n = e.createRadialGradient(96, 96, 0, 96, 96, 96)
      n.addColorStop(0, t)
      n.addColorStop(0.22, t + `90`)
      n.addColorStop(0.59, t + `2f`)
      n.addColorStop(1, t + `00`)
      e.fillStyle = n
      e.fillRect(0, 0, 192, 192)
      cachepu.set(i, e.canvas)
    }
    e.save()
    e.globalAlpha *= a
    e.globalCompositeOperation = `lighter`
    e.drawImage(cachepu.get(i), t - r, n - r, r * 2, r * 2)
    e.restore()
  }
}
function xu(e, t, n, r, i) {
  e.save()
  e.fillStyle = `#effaff`
  for (let a = 0; a < 32; a++) {
    let o = ((a * 0.618 + 0.21) % 1) * t,
      s = n + ((a * 0.34513 + 0.42) % 1) * (342 - n),
      c = Math.max(0, Math.sin(a * 17.9 + r * (1.1 + (a % 7) * 0.14)))
    e.globalAlpha = i * (0.25 + 0.75 * c * c)
    let l = 1.1 + c * (a % 4 ? 1 : 4.9)
    l < 2.4
      ? e.fillRect(o - 0.55 * l, s - 0.55 * l, 1.1 * l, 1.1 * l)
      : (e.beginPath(),
        e.moveTo(o, s - l),
        e.quadraticCurveTo(o, s, o + l * 0.8, s),
        e.quadraticCurveTo(o, s, o, s + l),
        e.quadraticCurveTo(o, s, o - l * 0.8, s),
        e.quadraticCurveTo(o, s, o, s - l),
        e.fill())
  }
  e.restore()
}
var stateSu
var stateCu
var statewu
function Tu(e, t) {
  let n = (stateSu ??= _u(216, 216, !0))
  if (t !== stateCu || e !== statewu) {
    stateCu = t
    statewu = e
    n.clearRect(0, 0, 216, 216)
    n.save()
    n.translate(108, 108)
    n.scale(3, 3)
    let r = n.createLinearGradient(0, -e, 0, e)
    r.addColorStop(0, `#fffffa`)
    r.addColorStop(0.6, `#fffddd`)
    r.addColorStop(1, `rgba(255,243,167,` + (0.66 + 0.34 * t) + `)`)
    n.fillStyle = r
    n.beginPath()
    n.arc(0, 0, e, 0, du)
    n.fill()
    n.lineWidth = 1.8
    n.strokeStyle = `rgba(254,190,91,` + (0.08 + t * 0.5) + `)`
    n.stroke()
    n.clip()
    n.globalAlpha = (1 - t) * 0.18
    n.fillStyle = `#ffd182`
    n.beginPath()
    n.moveTo(-e, e * 0.1)
    n.bezierCurveTo(-e * 0.7, -e * 0.1, e * 0.4, 0.13 * e, e, 0.02 * e)
    n.lineTo(e, 0.23 * e)
    n.lineTo(-e, 0.28 * e)
    n.fill()
    n.restore()
  }
  return n.canvas
}
function paintSky(e, t, n, r, i) {
  let { progress: a, moon: o, day: s, night: c } = i,
    l = Math.sin(a * Math.PI),
    u = hu(0.025, 0.21, l) * (o ? hu(0.05, 0.69, c) : 1)
  if (u < 0.001) return
  let d = Math.max(183, r + Math.min(87, Math.max(45, n * 0.14))),
    f = Math.sin((0.04 / 0.55) * Math.PI),
    p = (374 - d * f) / (1 - f),
    m = 0.083 - 0.22 * (1 - hu(430, 1050, t)),
    h = t * (o ? 0.174 + 0.666 * a + 0.061 * l : 0.84 - 0.666 * a + m * l * (1 - hu(0.55, 0.92, a))),
    g = p + (d - p) * l,
    _ = Math.min(o ? 41 : 31, t * 0.075, n * 0.087)
  e.save()
  e.translate(h, g)
  e.globalAlpha = u
  o
    ? (G(e, 0, 0, _ * 4.8, `moon`, 0.48),
      G(e, 0, 0, _ * 2.1, `noon`, 0.22),
      e.scale(_ / 36, _ / 36),
      e.rotate(-0.5),
      (e.fillStyle = `#fff7d9`),
      e.beginPath(),
      e.moveTo(3, -36),
      e.bezierCurveTo(49, -31, 49, 33, 1, 36),
      e.bezierCurveTo(-12, 36, -25, 29, -32, 16),
      e.bezierCurveTo(4, 43, 48, -8, 3, -36),
      e.fill())
    : (G(e, 0, 0, _ * 7.7, `sun`, 0.22 * (1 - s)),
      G(e, 0, 0, _ * 4.3, `noon`, 0.29 - s * 0.12),
      G(e, 0, 0, _ * 2.3, `noon`, 0.36 - s * 0.22),
      e.drawImage(Tu(_, s), -36, -36, 72, 72))
  e.restore()
}
function atmosphere(e, t, n, r, i, a, o, s, c, l, u) {
  let { night: d, day: f, dawn: p } = l,
    m = Math.max(0, 1 - f - p - d),
    h = yu(t, !1),
    g = Math.max(a - 2022, a * 0.222 - 449),
    _ = Math.max(0, s - 0.075 * o)
  e.save()
  m > 1e-5 && e.drawImage(h, g, 0)
  p > 0 &&
    (e.save(),
    e.translate(a, 0),
    e.scale(-1, 1),
    e.drawImage(h, g, 0),
    e.drawImage((stateku ??= Au()), 0, 0, a, 510),
    e.restore())
  f > 0 && ((e.globalAlpha = m + p > 1e-5 ? f : 1), e.drawImage(bu(h), g, 0))
  d > 0 &&
    ((e.globalAlpha = m + p > 1e-5 ? d : 1),
    e.drawImage(yu(i, !0), (a - 2022) / 2, _, 2022, 497 - _),
    xu(e, a, s, c, d))
  let v = 1 - d
  function y(t, n) {
    n < 0.001 || ((e.globalAlpha = n), u(t, -c * 7, 0, t.width, 0.1))
  }
  y(n, v - f)
  f > 0.001 && y(r, f)
  e.globalAlpha = 1
  paintSky(e, a, o, s, l)
  e.restore()
}
var stateOu
var stateku
function Au() {
  let e = _u(4, 510, !0),
    t = e.createLinearGradient(0, 0, 0, 490)
  t.addColorStop(0, `#8f82ffc9`)
  t.addColorStop(0.67, `#ff9eb486`)
  t.addColorStop(1, `#ffddad96`)
  e.fillStyle = t
  e.fillRect(0, 0, 4, 510)
  return e.canvas
}
function ju() {
  let e = _u(4, 778, !0),
    t = e.createLinearGradient(0, 0, 0, 778)
  t.addColorStop(0, `#0a0e410a`)
  t.addColorStop(0.23, `#0f154628`)
  t.addColorStop(0.56, `#101947a7`)
  t.addColorStop(1, `#0a2155ad`)
  e.fillStyle = t
  e.fillRect(0, 0, 4, 778)
  return e.canvas
}
function vegetation(e, t, n, r, i, a) {
  let { night: o, day: s, dawn: c } = a
  if (
    (e.save(), o > 0 && ((e.globalAlpha = o), e.drawImage((stateOu ??= ju()), 0, r, t, n), o > 0.48))
  ) {
    e.fillStyle = `#fff4ad`
    for (let n = 0; n < 17; n++) {
      let r = i * 0.71 + n * 2.4,
        a = 1 + Math.sin(r * 2.3) * 0.9,
        s = t * ((n * 0.61803 + 0.13) % 1) + 17 * Math.sin(r),
        c = 498 + n * 6 + Math.sin(r * 1.4) * 12
      e.globalAlpha = (o - 0.48) * a * 0.9
      a > 1.3 && G(e, s, c, a * 6, `lamp`, 0.45)
      e.beginPath()
      e.arc(s, c, a, 0, du)
      e.fill()
    }
  }
  s + c > 0 &&
    ((e.fillStyle = `#a0eeff`), (e.globalAlpha = s * 0.064 + c * 0.031), e.fillRect(0, r, t, n))
  e.restore()
}
export { nightFile, dayCloudFile, yu, vu, lightAt, atmosphere, G, vegetation }
