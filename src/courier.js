import { stationX } from './meeting.js'
var cacheQf = new Map()
var Z = `#142938`
var $f = `#774a37`
var ep = `#b56837`
var tp = `#f3a445`
var Q = `#ffe593`
var np = `#fff4d6`
var $ = `#fffff1`
var rp = `#d5a974`
var ip = `#baffa6`
var ap = `#67f5e3`
var op = Math.PI * 2
var sp = (e, t, n) => {
  let r = Math.min(1, Math.max(0, (e - t) / (n - t)))
  return r * r * (3 - 2 * r)
}
function cp(e, t, n, r) {
  if (cacheQf.has(e)) return cacheQf.get(e)
  let i = document.createElement(`canvas`)
  i.width = t
  i.height = n
  let a = i.getContext(`2d`, {
      willReadFrequently: !0,
    }),
    o = (e, t, n, r = 1, i = 1) => {
      a.fillStyle = e
      a.fillRect(t, n, r, i)
    }
  r(o, (e, t, n, r, i, a = 1) => {
    o(e, t + a, n, r - 2 * a, i)
    o(e, t, n + a, r, i - 2 * a)
    a > 1 && o(e, t + 1, n + 1, r - 2, i - 2)
  })
  a.globalCompositeOperation = `source-atop`
  let s = a.createLinearGradient(0, 0, t * 0.42, n)
  s.addColorStop(0, `#ffdf8c28`)
  s.addColorStop(0.48, `#ffbc5406`)
  s.addColorStop(1, `#83351e21`)
  a.fillStyle = s
  a.fillRect(0, 0, t, n)
  cacheQf.set(e, i)
  return i
}
function lp(e, t) {
  return cp(`robot-` + e + t, 32, 32, (n, r) => {
    n(Z, 15, 4, 2, 6)
    n(Z, 8, 1 + t, 6, 4)
    n(Z, 10, 3 + t, 6, 4)
    n(`#5aae62`, 9, 2 + t, 4, 2)
    n(`#7fc665`, 11, 3 + t, 4, 3)
    n(`#d9f980`, 9, 2 + t, 3)
    n(`#d9f980`, 12, 3 + t, 2)
    n(Z, 19, 0, 6, 5)
    n(Z, 17, 2, 6, 4)
    n(Z, 16, 4, 5, 3)
    n(`#4e9c52`, 18, 3, 5, 2)
    n(`#93cf57`, 20, 1, 4, 3)
    n(`#90ce5b`, 17, 5, 3)
    n(`#ebff96`, 21, 1, 3)
    n(`#ebff96`, 19, 2, 2)
    n(Z, 12, 7, 8, 3)
    n(tp, 13, 8, 6)
    n(Q, 14, 8, 2)
    r(Z, 8, 21, 16, 10, 2)
    n(Z, 12, 30, 8, 2)
    n(`#296365`, 12, 29, 8, 2)
    n(ap, 13, 30, 6)
    n($, 14, 30, 2)
    r(ep, 9, 22, 14, 8, 2)
    n(tp, 10, 25, 12, 4)
    n(Q, 11, 26, 10)
    n($f, 11, 27, 10)
    n(Z, 14, 26, 4, 3)
    n(Q, 15, 26, 2, 2)
    for (let e of [0, 1]) {
      let t = e ? 25 : 0
      r(Z, t, 13, 7, 9, 2)
      r(ep, t + 1, 14, 5, 7)
      n(tp, t + 1, 15, 5, 4)
      n(Q, t + 2, 14, 3, 2)
      n($, t + 2, 15, 2)
      n($f, t + 2, 20, 3)
      n(Z, t + 2, 17, 3)
    }
    r(Z, 3, 9, 26, 17, 3)
    r(rp, 4, 10, 24, 15, 3)
    r(np, 4, 10, 23, 14, 3)
    n($, 7, 10, 15)
    n($, 6, 11, 5)
    n(`#ffcf7f`, 24, 23, 2)
    n($f, 7, 24, 18)
    n(`#ffe0a4`, 8, 24, 14)
    r(`#874f32`, 6, 12, 20, 11, 2)
    r(`#163342`, 6, 12, 20, 10, 2)
    r(`#0d2938`, 7, 13, 18, 8, 2)
    n(`#2f6066`, 8, 13, 9)
    n(`#5f9e96`, 8, 14, 3)
    n(`#2f6066`, 7, 15)
    n(`#215451`, 17, 20, 6)
    n(`#f78b6a`, 8, 18, 2)
    n(`#f78b6a`, 22, 18, 2)
    n(`#ffd598`, 9, 18)
    n(`#ffd598`, 22, 18)
    for (let t of [11, 18])
      if (e === `blink`) n(ap, t, 17, 3)
      else if (e === `done`) {
        n(ip, t, 16, 3)
        n(ip, t - 1, 17, 2)
        n(ip, t + 2, 17, 2)
        n($, t + 1, 16)
      } else {
        let r = t + (e === `send` ? 1 : e === `idle` ? -1 : 0),
          i = e === `think` ? 14 : e === `read` ? 16 : 15
        n(`#49bcae`, r, i, 3, 4)
        n(ap, r, i, 2, 4)
        n(ip, r, i, 3, 2)
        n($, r, i, 2)
      }
    e === `think`
      ? n(Q, 15, 18, 2, 2)
      : e !== `blink` && (n(`#6bdab2`, 15, 19, 2), n(`#6bdab2`, 14, 18), n(`#6bdab2`, 17, 18))
  })
}
function up(e, t, n, r, i) {
  let a = (i * t.height) / t.width
  e.drawImage(t, n - i / 2, r - a / 2, i, a)
}
function dp(e, t, n, r, i = 0, a = `idle`, o = !1) {
  let s = o ? 0 : i,
    c = s % 3.87 > 3.745 ? `blink` : [`read`, `think`, `send`, `done`].includes(a) ? a : `idle`
  e.save()
  e.imageSmoothingEnabled = !1
  up(e, lp(c, Number(Math.sin(s * 4.7) < -0.2)), t, n, r)
  e.restore()
}
function fp() {
  return cp(`parcel`, 24, 22, (e, t) => {
    t(Z, 0, 4, 24, 18, 2)
    e(Z, 1, 2, 22, 4)
    e(Z, 3, 0, 18, 4)
    e(`#f7b34d`, 2, 3, 20, 3)
    e(`#ffdb79`, 4, 1, 16, 3)
    e(Q, 4, 1, 16)
    e(`#9c5324`, 1, 6, 22, 14)
    e(`#da7727`, 2, 7, 20, 13)
    e(`#ffb339`, 2, 7, 17, 12)
    e(`#ffc858`, 2, 7, 16, 5)
    e(Q, 2, 7, 16)
    e(`#ffdc69`, 2, 8, 1, 9)
    e(`#e28628`, 18, 7, 1, 12)
    e(`#93411d`, 19, 6, 1, 14)
    e(`#fff2b3`, 10, 1, 4, 4)
    e(`#ffde84`, 9, 3, 4, 3)
    e(`#b26628`, 8, 6, 6, 6)
    e(np, 8, 6, 5, 5)
    e($, 8, 5, 5, 2)
    e(`#a6561d`, 4, 13, 9, 5)
    e(np, 4, 13, 8, 4)
    for (let t of [5, 8, 10]) e($f, t, 14, t === 5 ? 2 : 1, 2)
    e(`#ba672a`, 14, 16, 3)
  })
}
function pp() {
  return cp(`question`, 24, 23, (e, t) => {
    t(Z, 0, 0, 24, 19, 3)
    e(Z, 4, 17, 8, 3)
    e(Z, 4, 20, 6)
    e(Z, 4, 21, 4)
    e(Z, 4, 22, 2)
    t(`#77c7ba`, 1, 1, 22, 17, 3)
    t(np, 1, 1, 21, 15, 3)
    e($, 4, 1, 15, 2)
    e(np, 5, 15, 5, 3)
    e(np, 5, 18, 3)
    e(`#77c7ba`, 5, 19, 2)
    let n = `#146355`
    e(n, 9, 4, 6, 2)
    e(n, 7, 6, 3, 2)
    e(n, 14, 6, 3, 3)
    e(n, 12, 8, 3, 2)
    e(n, 10, 9, 3, 2)
    e(n, 10, 12, 3, 2)
  })
}
function mp() {
  return cp(`lens`, 20, 20, (e, t) => {
    for (let e = 0; e < 7; e++) t(Z, 10 + e, 10 + e, 4, 4)
    for (let t = 0; t < 5; t++) e(tp, 13 + t, 13 + t, 2, 2)
    t(Z, 0, 0, 15, 15, 4)
    t(tp, 1, 1, 13, 13, 3)
    t(Z, 2, 2, 11, 11, 3)
    t(`#42a7b9`, 3, 3, 9, 9, 2)
    e(`#91eeea`, 4, 4, 7, 5)
    e($, 6, 4, 3)
    e($, 5, 5, 2, 2)
    e($, 4, 7)
  })
}
function hp() {
  return cp(`clock`, 15, 15, (e, t) => {
    t(Z, 0, 0, 15, 15, 4)
    t(`#2ba292`, 1, 1, 13, 13, 4)
    t(np, 2, 2, 11, 11, 3)
    e(Z, 7, 3, 1, 5)
    e(Z, 7, 7, 4)
    e(`#d55136`, 7, 7)
  })
}
function gp(e) {
  return cp(`cottage-` + e, 32, 29, (t, n) => {
    t(Z, 22, 2, 5, 10)
    t(ep, 23, 3, 3, 8)
    t(Z, 21, 1, 7, 3)
    t(`#ffbc76`, 22, 2, 5)
    t(Z, 3, 12, 26, 16)
    t(`#cd844d`, 4, 13, 24, 13)
    t(np, 5, 13, 21, 11)
    for (let e = 0; e < 8; e++) t(Z, 14 - e * 2, e * 2, 4 + 4 * e, 3)
    for (let e = 0; e < 8; e++) {
      let n = 15 - e * 2
      t(`#bb4933`, n, e * 2 + 1, 2 + 4 * e, e === 7 ? 1 : 2)
      t(`#ff9760`, n, e * 2 + 1, 2)
      e > 1 && t(`#913e30`, 14 + e * 2, e * 2 + 1, 3)
      e > 3 && t(`#ef6442`, n + 3, e * 2 + 1, 7)
    }
    n(Z, 13, 6, 6, 6)
    t(e ? Q : `#4e9d9c`, 14, 7, 4, 4)
    t($, 14, 7, 2)
    t($f, 7, 17, 7, 6)
    t(e ? `#ffcd51` : `#76d9dc`, 8, 18, 5, 4)
    t($, 8, 18, 2, 2)
    t($f, 10, 18, 1, 4)
    n(Z, 17, 16, 8, 11)
    t(`#1a7869`, 18, 17, 6, 9)
    t(`#31af90`, 18, 17, 4, 7)
    t(Q, 22, 21)
    n(Z, 0, 25, 32, 4)
    t(`#78b84c`, 1, 26, 29, 2)
    t(`#ffd18a`, 15, 26, 11)
    t(`#186142`, 2, 23, 4, 4)
    t(ip, 2, 23, 2)
  })
}
function _p() {
  return cp(`check`, 15, 15, (e, t) => {
    t(Z, 0, 0, 15, 15, 3)
    t(`#146548`, 1, 1, 13, 13, 3)
    t(`#2ead66`, 1, 1, 12, 11, 3)
    e(ip, 4, 1, 7)
    e(ip, 2, 3, 2)
    for (let t = 0; t < 4; t++) e($, 3 + t, 7 + t, 2, 2)
    for (let t = 1; t < 7; t++) e($, 5 + t, 10 - t, 2, 2)
  })
}
function vp(e, t, n, r, i) {
  e.fillStyle = i
  e.fillRect(t - r * 0.5, n - r * 1.5, r, 3 * r)
  e.fillRect(t - r * 1.5, n - r * 0.5, 3 * r, r)
  e.fillStyle = $
  e.fillRect(t - r * 0.5, n - r * 0.5, r, r)
}
var stateyp
var statebp
var statexp
function Sp(e, t, n) {
  let r = e.createRadialGradient(0, 0, 0, 0, 0, 1)
  r.addColorStop(0, t)
  r.addColorStop(1, n)
  return r
}
function Cp(e, t, n, r, i, a = 1, o = 1) {
  e.save()
  e.translate(n, r)
  e.scale(i, i * o)
  e.globalAlpha *= a
  e.fillStyle = t
  e.fillRect(-1, -1, 2, 2)
  e.restore()
}
function wp(e, t, n, r, i) {
  stateyp ??= Sp(e, `#2b130a`, `#37180400`)
  Cp(e, stateyp, t, n, r, i, 0.18)
}
function Tp(e, t, n, r, i, a, o) {
  let s = sp(a, 0, 0.48),
    c = sp(a, 0.18, 1.51),
    l = sp(a, 1.28, 1.63),
    u = Math.sin(Math.PI * sp(a, 1.58, 1.86)),
    d = sp(a, 1.66, 1.95),
    f = Math.sin(Math.PI * sp(a, 1.68, 2.2)),
    p = r * (i ? 0.34 : 0.75),
    m = t + p,
    h = r * 0.98 * s,
    g = o - (h * 29) / 64
  s > 0 &&
    (wp(e, m, o, h * 0.76, 0.66),
    l > 0.5 && ((statebp ??= Sp(e, `#ffe98dba`, `#ffb83b00`)), Cp(e, statebp, m, g, r * 0.91)),
    up(e, gp(l > 0.9), m, g, h))
  let _ = (e) => t + p * (e + 0.15 * Math.sin(Math.PI * e)) - 0.14 * r * e,
    v = (e) => n + (o - r * 0.35 - n) * e - r * 0.32 * Math.sin(Math.PI * e)
  if (c > 0 && c < 1)
    for (let t = 1; t < 4; t++) {
      let n = c - t * 0.11
      n > 0 && vp(e, _(n), v(n), r * (0.068 - 0.014 * t), t === 2 ? ip : Q)
    }
  let y = v(c) + r * (0.084 * l - 0.052 * u)
  if ((up(e, fp(), _(c), y, r * (0.62 - 0.24 * c)), d <= 0)) return
  let b = m + r * 0.18,
    x = g - r * 0.39
  if ((up(e, _p(), b, x, r * (0.46 + 0.065 * f) * d), f > 0.001))
    for (let t = 0; t < 5; t++) {
      let n = (op * t) / 5 - 0.56,
        i = r * (0.26 + 0.18 * sp(a, 1.68, 2.2))
      vp(e, b + Math.cos(n) * i, x + Math.sin(n) * i, r * 0.056 * f, t % 2 ? ip : Q)
    }
}
function Ep(e, t, n, r, i, a, o, s, c, l) {
  let u = n + r * 0.824,
    d = Math.sin(o * 3.45) * r * 0.036
  if (a === `send` || a === `done`) {
    let n = s || a === `done` ? 2.2 : i.notifyTime || 0
    Tp(e, t, u + d * (1 - sp(n, 0, 0.2)), r, c, n, l)
  } else if ((up(e, fp(), t, u + d, r * 0.62), a !== `idle`)) {
    if (a === `read`) {
      let a = i.playhead ?? 0,
        o = s ? 1 : sp(a, 0, 0.27) * (1 - sp(a, 1.02, 1.25)),
        c = r * (0.34 + 0.12 * o) + d
      o > 0 && up(e, pp(), t + r * 0.4, n - c, r * 0.56 * o)
    } else if (a === `think`) {
      let n = i.ages?.[0] ?? (i.playhead ?? 1.25) - 1.25,
        a = s ? 1 : sp(n, 0, 0.27) * (1 - sp(n, 1.62, 1.85)),
        o = s ? 0 : Math.sin((n - 0.5) * 4.2),
        c = t + r * (0.21 + o * 0.16),
        l = u + r * (0.043 + 0.06 * o) + d
      a > 0 && up(e, mp(), c, l, r * 0.55 * a)
    } else {
      let n = s ? 1 : sp(i.ages?.[1] ?? 1, 0, 0.29)
      n > 0 && up(e, hp(), t + r * 0.249, u + d + r * 0.147, r * 0.42 * n)
    }
  }
}
function Dp() {
  return cp(`arrow`, 17, 17, (e, t) => {
    t(Z, 4, 0, 9, 11)
    t(Z, 0, 6, 17, 4)
    for (let t = 1; t <= 4; t++) e(Z, t * 2 - 1, 7 + t * 2, 19 - t * 4, 2)
    e(tp, 5, 1, 7, 10)
    e(Q, 5, 1, 6, 9)
    e($, 6, 1, 5)
    e($, 5, 2, 1, 5)
    e(Q, 1, 7, 15, 2)
    e($, 2, 7, 4)
    e($, 11, 7, 4)
    for (let t = 0; t < 4; t++) {
      e(tp, 2 + t * 2, 9 + t * 2, 13 - t * 4, 1)
      t < 3 && e(`#ffce41`, 3 + t * 2, 10 + t * 2, 11 - t * 4, 1)
    }
    e(`#c96519`, 8, 15)
  })
}
function Op(e, t, n, r, i, a, o, s, c) {
  let l = Math.sign(r - t) || 1,
    u = s + c,
    d = Math.min(48, Math.max(29, a * 0.54)),
    f = Math.cos(o * 4.6),
    p = d * 0.62
  for (let i = 0; i < 40; i++) {
    let c = r - l * (a * 0.53 + i * p)
    if ((c - t) * l < a * 0.72) break
    if (c < s + 4 || c > u - 4) continue
    let f = Math.sin(o * 5.8 + i * 0.66),
      m = d * (0.088 + 0.018 * f),
      h = n - a * 0.085
    e.fillStyle = Z
    e.fillRect(c - m, h - m, m * 2, m * 2)
    e.fillStyle = f > 0.53 ? $ : `#ffca43`
    e.fillRect(c - m * 0.62, h - m * 0.62, m * 1.24, m * 1.24)
  }
  let m = sp(Math.min(r - s, u - r), a * 0.46, a * 0.86)
  if (
    (m < 1 &&
      (e.save(),
      (e.globalAlpha *= 1 - m),
      e.translate((l > 0 ? u : s) - l * d * (0.89 + f * 0.115), n - a * 0.8),
      e.rotate((-l * Math.PI) / 2),
      up(e, Dp(), 0, 0, d),
      e.restore()),
    m > 0)
  ) {
    e.save()
    e.globalAlpha *= m
    let t = i - a * 0.53 - d * (0.79 + f * 0.115)
    up(e, Dp(), r, t, d)
    vp(e, r - d * 0.6, t - d * 0.23, d * (0.055 + 0.03 * f), Q)
    vp(e, r + d * 0.56, t + d * 0.26, d * (0.055 - 0.03 * f), Q)
    e.restore()
  }
}
function drawCourier(
  ctx,
  width,
  height,
  quest,
  player,
  a,
  body,
  reducedMotion = !1,
  time = 0,
  camera = 0,
  viewport = width,
) {
  let d = reducedMotion ? 0 : time,
    f = !quest.started,
    p = !f && (quest.completed || quest.count >= 3),
    m = `idle`
  p
    ? (m = `done`)
    : !f && quest.count < 2
      ? (m = quest.count === 1 ? `think` : `read`)
      : f || (m = quest.notify ? `send` : `ready`)
  let h = reducedMotion ? 2.2 : quest.notifyTime || 0,
    g = quest.mobile && !quest.wide,
    _ = body * (g ? 0.39 : 0.44),
    v = reducedMotion ? 0 : 0.04 * Math.sin(d * 3.45) + 0.013 * Math.cos(d * 5.9),
    y = height * 0.8,
    b = stationX * width,
    x = y - body * 0.8 + _ * v
  if (
    (ctx.save(),
    (ctx.imageSmoothingEnabled = !1),
    !quest.met && f && Op(ctx, a, y, b, x, _, d, camera, viewport),
    b - _ > camera + viewport || b + _ * 1.4 < camera)
  )
    ctx.restore()
  else {
    if (!reducedMotion) {
      if (quest.met && f && player.phase === `idle` && player.facing === 1 && Math.abs(b - a) < body) {
        let t = a + body * 0.172,
          r = 0.8 * height - body * 0.775
        for (let n = 0; n < 3; n++) {
          let i = (d * 0.85 + n / 3) % 1,
            a = _ * 0.053 * Math.sin(i * Math.PI)
          vp(ctx, t + (b - t) * i, r + (x + _ * 0.39 - r) * i, a, n === 1 ? Q : ap)
        }
      } else if (m !== `read`)
        for (let t = 0; t < 3; t++) {
          let n = (d * 1.55 + t / 3) % 1,
            r = _ * (0.04 - 0.027 * n)
          ctx.fillStyle = t === 1 ? Q : ap
          ctx.fillRect(b + (t - 1) * _ * 0.091, x + _ * (0.54 + 0.21 * n), r, r * 1.6)
        }
    }
    wp(ctx, b, y, _ * 0.51, 0.32 - v * 0.6)
    statexp ??= Sp(ctx, `#ffe99a88`, `#ffc06400`)
    Cp(ctx, statexp, b, x, _ * 0.9)
    dp(ctx, b, x, _, d, m === `send` && h >= 1.66 ? `done` : m, reducedMotion)
    Ep(ctx, b, x, _, quest, m, d, reducedMotion, g, y)
    ctx.restore()
  }
}
export { drawCourier }
