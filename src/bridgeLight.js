var stateZu
var stateQu
var stateu
var stateK
var stateed
function q(e, t) {
  let n = document.createElement(`canvas`)
  n.width = e
  n.height = t
  return n.getContext(`2d`, {
    willReadFrequently: !0,
  })
}
function J() {
  let e = q(256, 256),
    t = e.createRadialGradient(128, 128, 0, 128, 128, 128)
  t.addColorStop(0, `#fff4b8`)
  t.addColorStop(0.54, `#ffa34092`)
  t.addColorStop(1, `#ff8e3500`)
  e.fillStyle = t
  e.fillRect(0, 0, 256, 256)
  return e.canvas
}
function td(e, t) {
  let n = (stateu ??= q(110, 130))
  if (e !== stateK || t !== stateed) {
    stateK = e
    stateed = t
    let r = n.createLinearGradient(110 * (0.5 + e * 0.22), 14, 110 * (0.5 - e * 0.12), 114)
    r.addColorStop(
      0,
      `rgb(${Math.round(255 - 64 * t)} ${Math.round(245 - 22 * t)} ${Math.round(178 + 77 * t)})`,
    )
    r.addColorStop(1, `#ffe6aa00`)
    n.clearRect(0, 0, 110, 130)
    n.fillStyle = r
    n.fillRect(0, 0, 110, 130)
  }
  return n.canvas
}
function nd(e, t) {
  let { day: n, night: r, dawn: i, progress: a, moon: o } = e,
    s = Math.max(0, 1 - n - r - i),
    c = (1 - n) * Math.exp(-((t / 106) ** 2))
  return {
    cool: r * (0.49 - c * 0.29),
    peach: 0.23 * i,
    honey: 0.17 * s,
    sun: 0.095 * n,
    lamp: c,
    side: o ? 2 * a - 1 : 1 - 2 * a,
  }
}
function litSilhouette(e, t, n, r) {
  let { daylight: i, lampDx: a } = n,
    o = nd(i, a),
    s = Math.min(560, Math.max(1, Math.ceil(Math.abs(e.getTransform().a) * 299))),
    c = Math.ceil(s * 0.55) * 2,
    l = Math.ceil(s * 1.3),
    u = (stateZu ??= document.createElement(`canvas`).getContext(`2d`))
  u.canvas.width !== c || u.canvas.height !== l
    ? ((u.canvas.width = c), (u.canvas.height = l))
    : u.clearRect(0, 0, c, l)
  let d = Math.round(l - s * 0.16),
    f = s / 299
  u.save()
  u.translate(c / 2, d)
  u.scale(f, f)
  r(u)
  u.restore()
  u.save()
  u.globalCompositeOperation = `source-atop`
  let p = n.interior ? 0.54 : 1
  function m(e, t) {
    t < 0.001 || ((u.globalAlpha = t * p), (u.fillStyle = e), u.fillRect(0, 0, c, l))
  }
  if (
    (m(`#152353`, o.cool),
    m(`#fa9b7c`, o.peach),
    m(`#ff9b42`, o.honey),
    m(`#fffad3`, o.sun),
    o.lamp * 0.29 >= 0.001)
  ) {
    let e = c / 2 + a * f,
      t = s * 0.93
    u.globalAlpha = o.lamp * 0.29 * p
    u.drawImage((stateQu ??= J()), e - t, d - s * 0.87 - t, 2 * t, 2 * t)
  }
  let h = i.night * o.side + i.dawn - o.honey * 6
  u.globalAlpha = (0.07 + i.night * 0.036) * p
  u.drawImage(td(h, i.night), 0, 0, c, l)
  u.restore()
  e.save()
  e.scale(1 / f, 1 / f)
  e.drawImage(u.canvas, -c / 2, -d)
  e.restore()
}
export { litSilhouette }
