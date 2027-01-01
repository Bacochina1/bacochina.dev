import { glitter, bloom } from './items.js'
import { clamp } from './physics.js'
import { pieceY } from './quests.js'
var mosaics = new WeakMap()
function Hp(e, t) {
  let n = mosaics.get(e)
  if ((n || ((n = new Map()), mosaics.set(e, n)), n.has(t))) return n.get(t)
  let r = document.createElement(`canvas`)
  r.width = t
  r.height = (t * 9) / 16
  let i = document.createElement(`canvas`)
  i.width = r.width * 2
  i.height = r.height * 2
  let a = i.getContext(`2d`, {
    willReadFrequently: !0,
  })
  a.imageSmoothingEnabled = !1
  a.drawImage(e, 0, 0, i.width, i.height)
  r.getContext(`2d`, {
    willReadFrequently: !0,
  }).drawImage(i, 0, 0, r.width, r.height)
  let o = [r, i]
  for (let e of o) {
    let t = e.getContext(`2d`),
      n = t.createLinearGradient(0, e.height * 0.57, 0, e.height * 0.76)
    n.addColorStop(0, `#000`)
    n.addColorStop(1, `#0000`)
    t.globalCompositeOperation = `destination-in`
    t.fillStyle = n
    t.fillRect(0, 0, e.width, e.height)
  }
  n.set(t, o)
  return o
}
var Up = Array.from(
  {
    length: 18,
  },
  (e, t) =>
    Array.from(
      {
        length: 32,
      },
      (e, n) =>
        (Math.hypot(n + 0.5 - 15.2, t + 0.5 - 6.48) +
          (((37 * n + 131 * t + 29 * n * t) % 71) / 71) * 1.8) /
        22,
    ),
)
function streetReady(e) {
  return !e.active || (e.hits[0] && (e.reduce || e.ages[0] >= 1.03))
}
function drawStreetLayer(e, t, n, r, i, a, o = streetReady(i)) {
  if ((e.drawImage(t, 0, 0, n, r), o)) return
  let s = i.hits[0] ? i.ages[0] : 0,
    c = Hp(t, i.mobile && !i.wide ? 320 : 224)
  if ((e.save(), (e.imageSmoothingEnabled = !1), !s)) {
    e.drawImage(c[0], 0, 0, n, r)
    e.restore()
    return
  }
  let l = n / 32,
    u = r / 18,
    d = s * 1.28,
    f = Math.max(0, Math.floor((a?.left ?? 0) * 32) - 1),
    p = Math.min(32, Math.ceil((a?.right ?? 1) * 32) + 1),
    m = [],
    h = []
  for (let e = 0; e < 14; e++) {
    let t = f,
      n = -1
    for (let r = f; r <= p; r++) {
      let i = r < p ? d - Up[e][r] : 0,
        a = r === p ? -1 : i < 0 ? 0 : i < 0.21 ? 1 : -1
      a !== n && (n >= 0 && (m[n] ??= new Path2D()).rect(t * l, e * u, (r - t) * l, u), (t = r), (n = a))
      i > 0 && i < 0.17 && h.push(r, e, Math.sin((i * Math.PI) / 0.17))
    }
  }
  for (let t = 0; t < m.length; t++)
    m[t] && (e.save(), e.clip(m[t]), e.drawImage(c[t], 0, 0, n, r), e.restore())
  e.fillStyle = `#fff2af`
  for (let t = 0; t < h.length; t += 3) {
    let n = h[t],
      i = h[t + 1],
      a = h[t + 2]
    e.globalAlpha = 0.3 * a
    e.fillRect(n * l, i * u, l, u)
    ;(n * 43 + i * 3) % 9 == 0 &&
      ((e.globalAlpha = 0.98 * a), glitter(e, (n + 0.5) * l, (i + 0.5) * u, r * 0.023 * a, `#ffffec`))
  }
  e.restore()
}
var stateKp
function qp(e) {
  stateKp ||
    ((stateKp = document.createElement(`canvas`)),
    (stateKp.width = stateKp.height = 192),
    bloom(
      stateKp.getContext(`2d`, {
        willReadFrequently: !0,
      }),
      96,
      96,
      96,
      0.68,
    ))
  e.drawImage(stateKp, -48, -48, 96, 96)
}
function Jp(e, t) {
  if (
    ((e.fillStyle = `#fffbec`),
    (e.strokeStyle = `#744521`),
    (e.lineWidth = 1.7),
    e.beginPath(),
    e.roundRect(-22, -22, 44, 44, 9),
    e.fill(),
    e.stroke(),
    (e.lineWidth = 2),
    (e.strokeStyle = `#f6c763`),
    e.beginPath(),
    e.roundRect(-19, -19, 38, 38, 6),
    e.stroke(),
    (e.fillStyle = `#254336`),
    t === 0)
  ) {
    e.fillStyle = `#9ed8e6`
    e.fillRect(-14, -12, 28, 24)
    e.fillStyle = `#fff2ab`
    e.beginPath()
    e.arc(7, -6, 4, 0, Math.PI * 2)
    e.fill()
    e.fillStyle = `#4b8562`
    e.beginPath()
    e.moveTo(-14, 12)
    e.lineTo(-14, 6)
    e.lineTo(-6, -5)
    e.lineTo(2, 5)
    e.lineTo(8, 0)
    e.lineTo(14, 6)
    e.lineTo(14, 12)
    e.fill()
  } else if (t === 1) {
    e.font = `bold 21px Georgia,serif`
    e.textAlign = `center`
    e.fillText(`Aa`, 0, 7)
  } else {
    e.save()
    e.rotate(-Math.PI / 4)
    e.strokeStyle = `#254336`
    e.lineCap = `round`
    e.lineWidth = 3.4
    for (let t of [-1, 1]) {
      e.beginPath()
      e.moveTo(2 * t, -6)
      e.lineTo(9 * t, -6)
      e.bezierCurveTo(17 * t, -6, 17 * t, 6, 9 * t, 6)
      e.lineTo(2 * t, 6)
      e.stroke()
    }
    e.beginPath()
    e.moveTo(-7, 0)
    e.lineTo(7, 0)
    e.stroke()
    e.restore()
  }
}
function sitePieces(e, t, n, r, i, a) {
  if (!r.active) return
  let o = r.reduce ? 0 : r.time,
    s = i + a,
    c = Math.min(n / 315, 1.34),
    l,
    u
  if (
    (r.goals.forEach(([a], d) => {
      let f = r.hits[d] ? r.ages[d] : 0
      if (r.hits[d] && (f > 0.4 || r.reduce)) return
      r.mobile && !r.hits[d] && a * t < i - c * 14 && (l = d)
      r.mobile && !r.hits[d] && a * t > s + c * 14 && u == null && (u = d)
      let p = (r.hits[d] ? 84 : 52) * c
      if (a * t + p < i || a * t - p > s) return
      e.save()
      let m = f / 0.4,
        h = r.reduce ? 1 : clamp((r.appear - d * 0.08) * 5, 0, 1)
      e.globalAlpha = (1 - m * m) * h
      e.translate(t * a, n * (pieceY(r, d) - 0.15 * m * m))
      let g = c * (1 + 0.25 * Math.sin(m * 3.14)) * (0.83 + 0.17 * h)
      e.scale(g, g)
      e.rotate(Math.sin(o * 1.86 + d * 3) * 0.085)
      qp(e)
      Jp(e, d)
      for (let t = 0; t < 4; t++) {
        let n = (t * Math.PI) / 2 - 0.46 + o * 0.3
        glitter(
          e,
          Math.cos(n) * (30 + m * 27),
          Math.sin(n) * (31 + m * 23),
          4 + Math.sin(n + o * 5) * 2,
          `#ffec92`,
        )
      }
      e.restore()
    }),
    r.mobile)
  )
    for (let t of [-1, 1]) {
      let r = t < 0 ? l : u
      r != null &&
        (e.save(),
        e.translate((t < 0 ? i : s) - t * 37, n * 0.46),
        e.scale(0.77, 0.77),
        Jp(e, r),
        (e.fillStyle = `#fffbec`),
        (e.strokeStyle = `#744521`),
        e.beginPath(),
        e.moveTo(26 * t, -8),
        e.lineTo(38 * t, 0),
        e.lineTo(26 * t, 8),
        e.closePath(),
        e.fill(),
        e.stroke(),
        e.restore())
    }
}
export { streetReady, drawStreetLayer, sitePieces }
