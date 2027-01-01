import { clamp } from './physics.js'
var Sl = `M0 594 L17 595 23 598 51 599 53 601 68 603 74 606 86 606 102 603 112 603 117 601 127 602 131 600 167 597 198 604 211 603 232 608 248 608 269 603 285 603 298 605 306 608 317 608 343 602 353 605 391 607 398 604 402 604 407 601 418 599 431 599 440 596 465 592 492 584 511 583 514 585 551 589 558 592 571 594 575 597 580 597 594 602 610 605 635 604 645 608 651 605 674 605 680 608 708 615 715 615 730 621 737 622 767 619 788 613 797 608 802 607 825 606 837 608 854 608 902 590 940 582 963 583 970 586 997 592 1006 596 1011 596 1029 601 1044 598 1055 598 1079 602 1086 602 1103 596 1111 595 1114 593 1164 582 1180 582 1183 584 1235 597 1262 600 1271 603 1295 603 1304 606 1360 616 1399 613 1402 611 1434 604 1451 604 1456 606 1504 606 1580 587 1643 587 1659 583 1672 582 V0 H0 Z`
var stateCl
function wl(e, t, n, r, i) {
  stateCl ??= new Path2D(Sl)
  let a = e.getTransform()
  e.transform(r / 1672, 0, 0, i / 941, t, n)
  e.clip(stateCl)
  e.setTransform(a)
}
var atlas = `art/items/objects.webp`
var sketch = `art/items/sketch.webp`
var pigments = [`#f53d54`, `#1a9cf8`, `#ffc231`]
function sprite(e, t, n, r, i, a, o = 0, s = 1) {
  e.save()
  e.translate(r, i)
  e.rotate(o)
  e.scale(s, 1)
  e.drawImage(t[atlas], (n % 3) * 240, Math.floor(n / 3) * 240, 240, 240, -a / 2, -a / 2, a, a)
  e.restore()
}
function bloom(e, t, n, r, i) {
  let a = e.createRadialGradient(t, n, 0, t, n, r)
  a.addColorStop(0, `rgba(255,248,171,` + i + `)`)
  a.addColorStop(1, `rgba(255,194,79,0)`)
  e.fillStyle = a
  e.fillRect(t - r, n - r, r * 2, r * 2)
}
function glitter(e, t, n, r, i) {
  e.beginPath()
  for (let i = 0; i < 8; i++) {
    let a = (i * Math.PI) / 4,
      o = r * (i % 2 == 0 ? 1 : 0.3)
    e.lineTo(t + Math.cos(a) * o * 0.74, n + Math.sin(a) * o)
  }
  e.closePath()
  e.fillStyle = i
  e.fill()
}
function markers(e, t, n, r, i, a = 0, o = n) {
  if (!i.active) return
  let s = i.reduce ? 0 : i.time,
    c = a + o,
    l = clamp(r * (i.mobile ? 0.19 : 0.165), 40, 80)
  for (let u = 0; u < i.goals.length; u++) {
    let [d, f, p] = i.goals[u]
    if (i.hits[u] && (i.reduce || i.ages[u] >= 0.65)) continue
    let m = d * n,
      h = i.hits[u] ? r * 0.22 + 1 : i.mobile ? 96 : 196
    if (m + h < a || m - h > c) continue
    let g =
      ((i.wide
        ? Math.max(f, 0.37)
        : i.mobile
          ? u === 1
            ? clamp(0.055 + 195 / r, f, 0.395)
            : f
          : u === 1
            ? Math.max(0.29, 0.1 + (o < 645 ? 70 : 89) / r)
            : 0.23) +
        Math.sin(s * 3 + u * 2) * (i.mobile ? 0.018 : 0.01)) *
      r
    if (i.hits[u]) {
      let t = i.ages[u]
      e.save()
      let n = t / 0.65,
        a = 1 - (1 - n) ** 2
      e.globalAlpha = 1 - n * n
      for (let t = 0; t < 12; t++) {
        let i = t * 2.4,
          o = r * (0.036 + 0.143 * a) * (0.72 + (t % 4) * 0.11),
          s = m + Math.cos(i) * o,
          c = g + Math.sin(i) * o + r * (0.16 * n * n - 0.12 * n)
        if (t % 3 == 0) glitter(e, s, c, r * 0.026 * (1 - n), `#fff6c5`)
        else {
          e.beginPath()
          let a = r * (1 - 0.8 * n) * 0.008
          e.ellipse(s, c, a * 1.65, a, i, 0, Math.PI * 2)
          e.fillStyle = t % 2 ? pigments[u] : `#fff7dd`
          e.fill()
        }
      }
      e.restore()
      continue
    }
    let _ = i.labels?.[u]
    if (_) {
      e.save()
      let t = !i.mobile && o < 520
      e.font = `600 ` + clamp(n * 0.029, 12, t ? 12 : 16) + `px Hanken,sans-serif`
      e.textAlign = `center`
      e.textBaseline = `middle`
      let r = e.measureText(_).width + (t ? 11 : 16),
        s = !i.mobile && u === 1,
        d = s ? m - l * 0.45 - r / 2 : m
      i.wide && m >= a && m <= c && (d = clamp(d, a + r / 2 + 4, c - r / 2 - 4))
      !i.mobile && u === 2 && (d = Math.min(d, c - r / 2 - (t ? 54 : 63)))
      let f = s ? g : g + (i.mobile ? 1 : -1) * (l * 0.41 + 12)
      e.fillStyle = `#172e24ee`
      e.beginPath()
      e.roundRect(d - r / 2, f - 11, r, 22, 11)
      e.fill()
      e.fillStyle = `#fffaf0`
      e.fillText(_, d, f + 0.5)
      e.restore()
    }
    bloom(e, m, g, l * 0.78, 0.93)
    sprite(e, t, p, m, g, l, p === 4 ? s * 0.22 : Math.sin(s * 2) * 0.08)
    glitter(e, m + l * 0.32, g - l * 0.29, l * (0.086 + 0.03 * Math.cos(s * 4 + u)), `#fff9db`)
  }
}
var Ml = [0.316, 0.652].map((e, t) =>
  Array.from(
    {
      length: 49,
    },
    (n, r) =>
      e + 0.012 * Math.sin(r * 0.41 + t) + 0.006 * Math.cos(r * 0.93) + 0.003 * Math.sin(r * 2.9),
  ),
)
function Nl(e, t, n, r, i, a) {
  let o = 1 - (1 - a) ** 3,
    s = new Path2D()
  for (let c = 0; c < 2; c++) {
    let l = Ml[n + c - 1]
    for (let n = 0; n <= 48; n++) {
      let u = c ? 48 - n : n,
        d = l ? l[u] : c ? 1.02 : -0.02,
        f = (u / 48) * 1.04 - 0.02,
        p = o * (1 - (1 - a) * Math.abs(f - i) ** 2 * 0.92),
        m = e * (r + (d - r) * p),
        h = t * (i + (f - i) * o)
      c === 0 && !n ? s.moveTo(m, h) : s.lineTo(m, h)
    }
  }
  s.closePath()
  return s
}
var cachePl = new WeakMap()
function Fl(e, t, n, r, i) {
  if (!i.active || (i.completed && (i.reduce || i.elapsed >= 0.8))) return
  if (!i.count) {
    e.drawImage(t[sketch], 0, 0, n, r)
    return
  }
  let a = cachePl.get(i),
    o = Number(i.hits[0]) + 2 * Number(i.hits[1]) + 4 * Number(i.hits[2])
  if (!a || a.w !== n || a.h !== r || a.hits !== o) {
    let e = new Path2D()
    e.rect(0, 0, n, r)
    let t = []
    for (let a = 0; a < 3; a++) {
      if (!i.hits[a]) continue
      let o = i.reduce ? 1 : clamp(i.ages[a] / 0.8, 0, 1),
        [s, c] = i.goals[a],
        l = Nl(n, r, a, s, c, o)
      e.addPath(l)
      o < 1 &&
        t.push({
          brush: l,
          k: o,
          i: a,
        })
    }
    a = {
      page: e,
      fresh: t,
      hits: o,
      w: n,
      h: r,
    }
    t.length || cachePl.set(i, a)
  }
  e.save()
  e.clip(a.page, `evenodd`)
  e.drawImage(t[sketch], 0, 0, n, r)
  e.restore()
  for (let { brush: t, k: n, i } of a.fresh) {
    e.save()
    e.lineJoin = `round`
    e.fillStyle = pigments[i]
    e.globalAlpha = 0.31 * (1 - n) ** 2
    e.fill(t)
    e.globalAlpha = 0.74 * (1 - n) ** 2
    e.strokeStyle = pigments[i]
    e.lineWidth = r * 0.023
    e.stroke(t)
    e.lineWidth = r * 0.006
    e.strokeStyle = `#fff9d3`
    e.stroke(t)
    e.restore()
  }
}
var Il = [
  [1296, 383],
  [1320, 389],
  [1349, 377],
  [1377, 385],
]
function Ll(e, t, n, r, i, a) {
  let o = r.time,
    s = (e) => (r.hits[e] ? clamp((r.ages[e] - 0.24) / 0.55, 0, 1) : 0),
    c = s(0),
    l = s(1),
    u = s(2)
  e.save()
  e.scale(t / 1536, n / 864)
  for (let t = 0; t < 19 && i < 900 && a > 590; t++) {
    let n = Math.sin(2.5 * o + t * 3.6)
    if (n <= 0) continue
    let r = 613 + ((t * 43) % 259) + 6 * Math.sin(o * 0.97 + t)
    if (Math.abs(r - 675) < 14 || Math.abs(r - 760) < 18) continue
    let i = 518 + ((t * 31) % 37) + 1.6 * Math.sin(2 * o - t),
      a = 4 + 8 * n
    e.globalAlpha = 0.55 * n
    e.fillStyle = l ? `#277e88` : `#87532c`
    e.fillRect(r - a, i + 2, a * 1.9, 1.4)
    e.globalAlpha = n * (0.61 + 0.38 * l)
    e.fillStyle = `#fffee1`
    e.fillRect(r - a, i, a * 2, 2.4)
    t % 3 == 0 && glitter(e, r, i, n * (3 + 4 * l), `#fffad7`)
  }
  if (c && i < 560 && a > 310)
    for (let t = 0; t < 3; t++) {
      let n = r.ages[0] - 0.32 - t * 1.54
      if (n <= 0) continue
      let i = (n / (4.6 + 0.34 * t)) % 1,
        a = i * 13 + t * 2.3
      e.save()
      e.translate(378 + i * 118 + Math.sin(a) * 42, 339 + i * 312 + Math.sin(3 * a) * 5)
      e.rotate(0.58 * Math.sin(a) + i * 4)
      e.scale(1, 0.26 + 0.74 * Math.abs(Math.cos(1.3 * a)))
      e.globalAlpha = c * Math.min(1, i * 9, (1 - i) * 8)
      e.fillStyle = `#d9524e`
      e.beginPath()
      e.moveTo(-11, 1)
      e.bezierCurveTo(-4, -12, 10, -9, 13, -3)
      e.quadraticCurveTo(7, 10, -11, 1)
      e.fill()
      e.fillStyle = `#ffb69a`
      e.beginPath()
      e.moveTo(-11, 1)
      e.quadraticCurveTo(-4, -11, 13, -3)
      e.quadraticCurveTo(-1, -5, -11, 1)
      e.fill()
      e.restore()
    }
  if (u && i < 1390 && a > 1280)
    for (let t = 0; t < Il.length; t++) {
      let [n, r] = Il[t],
        i = Math.max(0, Math.cos(o * 1.38 - t * 0.43)) ** 8
      i < 0.01 || ((e.globalAlpha = u * i), glitter(e, n, r, 10, `#fffad3`))
    }
  e.restore()
}
function atelier(e, t, n, r, i, a, o) {
  let s = o?.left ?? 0,
    c = o?.right ?? 1
  if (!i.reduce && (!i.active || i.count)) {
    for (let t = 0; t < 24; t++) {
      let a = (i.time * 0.054 + t * 0.387) % 1,
        o = n * (0.43 + 0.43 * Math.sin(t * 8.2) + 0.026 * Math.cos(t + i.time * 1.1))
      if (o + 4 < n * s || o - 4 > n * c) continue
      let l = r * (0.76 - 0.73 * a)
      e.beginPath()
      e.fillStyle = `rgba(255,255,204,` + 0.8 * Math.sin(a * Math.PI) + `)`
      e.arc(o, l, 1.7 + 0.9 * Math.sin(i.time + t), 0, Math.PI * 2)
      e.fill()
    }
    if (!i.active && !i.completed)
      for (let a = 0; a < 3; a++) {
        let o = i.time * (0.72 + a * 0.063) + a * 3.8
        sprite(
          e,
          t,
          7,
          n * (0.49 + Math.sin(o * 0.7) * 0.33),
          r * (0.37 + 0.22 * Math.sin(o * 1.3) + 0.04 * Math.cos(3 * o)),
          r * (0.106 - 0.02 * a),
          Math.cos(o * 2) * 0.3,
          0.64 + 0.34 * Math.cos(o * 14),
        )
      }
  }
  if ((Fl(e, t, n, r, i), i.active && !i.reduce && Ll(e, n, r, i, s * 1536, c * 1536), i.completed))
    for (let a = 0; a < 9; a++) {
      let o = i.reduce ? 1.5 : i.elapsed,
        l = a * 2.4 + o * 0.8,
        u = Math.min(1, o * 0.8),
        d = n * (0.225 + u * (0.26 + 0.4 * Math.cos(l)))
      d + r * 0.1 < n * s ||
        d - r * 0.1 > n * c ||
        sprite(
          e,
          t,
          7,
          d,
          r * (0.35 + u * (0.21 * Math.sin(l * 2.6) + 0.07 * Math.sin(l * 4))),
          r * (0.068 + (a % 3) * 0.026),
          0.2 * Math.sin(l),
          0.68 + 0.28 * Math.sin(o * 10 + a),
        )
    }
}
export { atlas, wl, sprite, glitter, bloom, sketch, atelier, markers }
