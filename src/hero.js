import { atlas, wl, sprite } from './items.js'
import { drawNotebook } from './pocket.js'
import { drawSeated } from './seated.js'
var heroFiles = [
  `far`,
  `mid`,
  `mobile`,
  `near`,
  `poster`,
  `mini-ux`,
  `mini-front`,
  `mini-back`,
  `mini-full`,
].map((e) => `art/hero/` + e + `.webp`)
heroFiles.push(atlas)
function Xl(e, t) {
  let n = document.createElement(`canvas`)
  n.width = e
  n.height = t
  return n.getContext(`2d`, {
    willReadFrequently: !0,
  })
}
var stateZl
function Ql(e) {
  if (stateZl) return stateZl
  let t = Xl(512, 96)
  function n(n, r, i, a, o) {
    t.setTransform(i, 0, 0, a, n + 256 - e.w / 2, r + 64 - e.foot)
    let s = t.createRadialGradient(0, 0, 0, 0, 0, 1)
    s.addColorStop(0, `rgba(24, 43, 20, ` + o + `)`)
    s.addColorStop(1, `rgba(24, 43, 20, 0)`)
    t.fillStyle = s
    t.fillRect(-1, -1, 2, 2)
  }
  n(225, 463, 244, 46, 0.44)
  for (let [e, t, r] of [
    [64, 452, 24],
    [122, 468, 26],
    [161, 455, 46],
    [214, 447, 44],
    [215, 465, 22],
    [271, 446, 20],
    [296, 476, 25],
    [317, 449, 19],
    [373, 463, 25],
  ])
    n(e, t, r, 6, 0.56)
  return (stateZl = t.canvas)
}
var $l = {
  pt: `Seu site`,
  en: `Your site`,
  es: `Tu web`,
}
function eu(e, t, n) {
  let r = `#ff9879`,
    i = `#79e7e8`,
    a = `#ffe698`
  e.fillStyle = `#152936`
  e.fillRect(-8, -8, 180, 130)
  e.fillStyle = `#37505a`
  e.fillRect(0, 0, 166, 15)
  for (let [t, n] of [r, a, `#87d9a1`].entries()) {
    e.fillStyle = n
    e.fillRect(7 + 11 * t, 5, 6, 6)
  }
  let o = 39 + (t < 4 ? 0 : t < 13 ? 1 : 2) * 27
  e.fillStyle = `#224052`
  e.fillRect(0, o - 21, 166, 25)
  e.fillStyle = `#80dca9`
  e.fillRect(1, o - 21, 3, 25)
  e.font = `bold 24px Consolas, monospace`
  e.textAlign = `left`
  e.textBaseline = `alphabetic`
  let s = t,
    c = 9
  function l(t, n, r) {
    if (!s) return
    e.fillStyle = r
    let i = t.slice(0, s)
    e.fillText(i, c, n)
    c += e.measureText(i).width
    s -= i.length
  }
  l(`<`, 39, i)
  l(`h1`, 39, r)
  l(`>`, 39, i)
  t >= 4 && ((c = 15), l(n, 66, a))
  t >= 13 && ((c = 9), l(`</`, 93, i), l(`h1`, 93, r), l(`>`, 93, i))
  return {
    x: c,
    y: o,
  }
}
var statetu
var statenu
var stateru
var stateiu
function au(e, { typed: typed, t: n, strike: strike }, i) {
  statetu || ((statetu = Xl(180, 130)), statetu.translate(8, 8))
  ;(typed !== statenu || i !== stateru) &&
    ((stateiu = eu(statetu, typed, i)), (stateru = i), (statenu = typed))
  e.drawImage(statetu.canvas, -8, -8)
  let { x: a, y: o } = stateiu
  e.fillStyle = `rgba(249,255,241,` + Math.max(strike, 0.67 + 0.31 * Math.cos(n * 6.9)) + `)`
  e.fillRect(a + 2, o - 20, 4 + 2 * strike, 22)
}
function ou(e, t, n, r, i, a, o, s, c) {
  let [l, u, , d] = t.screen,
    f = t.screen
  e.save()
  e.beginPath()
  f.forEach(([t, n], r) => (r ? e.lineTo(t, n) : e.moveTo(t, n)))
  e.closePath()
  e.clip()
  e.transform((u[0] - l[0]) / 160, (u[1] - l[1]) / 160, (d[0] - l[0]) / 108, (d[1] - l[1]) / 108, ...l)
  let p = (t, n, r, i, a) => {
      e.fillStyle = a
      e.fillRect(t, n, r, i)
    },
    m = `#163123`,
    h = `#fffcf2`,
    g = a ? i : 12
  if (s && s.preview < 1) {
    if ((au(e, s, c), !s.preview)) {
      e.restore()
      return
    }
    e.beginPath()
    e.rect(-4, 108 * (1 - s.preview), 170, 115)
    e.clip()
  }
  if ((p(-8, -8, 180, 130, h), o)) {
    e.drawImage(o, 0, 0, 170, 96, -2, -1, 166, 111)
    e.restore()
  } else {
    if (
      (g === 0 && p(9, 11, 3, 15, m),
      g >= 1 &&
        (p(0, 0, 165, 18, m),
        (e.font = `bold 13px Georgia, serif`),
        (e.fillStyle = h),
        e.fillText(`B`, 6, 14),
        p(17, 5, 3, 3, `#ed9141`)),
      g >= 2)
    )
      for (let e = 0; e < 3; e++) p(86 + 23 * e, 8, 16, 3, h)
    g >= 3 && p(0, 18, 164, 57, `#b2dff4`)
    g >= 4 && e.drawImage(n, 0, 18, 162, 57)
    g >= 5 &&
      ((e.fillStyle = m),
      (e.font = `bold 14px Georgia, serif`),
      (e.textAlign = `center`),
      e.fillText(c, 81, 42))
    g >= 6 && p(64, 48, 30, 7, m)
    for (let t = 0; t < 4 && g >= 7 + t; t++) {
      let n = 4 + t * 39
      e.drawImage(r[t], n, 78, 35, 18)
      g >= 11 && p(n, 98, 25, 3, m)
    }
    g >= 12 && p(0, 103, 166, 11, m)
    e.restore()
  }
}
function drawMeadow(ctx, assets, width, height, scene, a, o, now, active, l) {
  let { meta: u, texture: d, images: f } = assets,
    [p, m, h, g, _, ...v] = heroFiles.map((e) => f[e]),
    y = width / height <= (l ? 1 : 1.08),
    b = !y && height <= 510,
    x = (e) => (1 - Math.max(0, (scene.intro - e) / (1 - e))) ** 3,
    S = x(0),
    C = scene.reduce ? 0 : active,
    w = scene.reduce || l ? 0 : Math.max(0, scene.scrollLook || 0),
    T = Math.sin(C * 0.9) * 0.55 + Math.sin(C * 1.7) * 0.31 + Math.sin(C * 0.31) * 0.38,
    E = Math.max(width, height * 1.42) * 1.045,
    D = 1 + 0.13 * a + 0.042 * S,
    O = [
      (width - E * D) / 2 - o * 3 + Math.sin(C * 0.16) * E * 0.014,
      -0.012 * height - a * height * 0.104 - now * 2 - S * height * 0.016,
      E * D,
      height * 1.024 * D,
    ]
  if ((ctx.drawImage(p, ...O), !scene.reduce))
    for (let t = 0; t < 6; t++) {
      let i = (C * 0.083 + t * 0.168) % 1,
        a = width * (0.94 - i * 0.42 + 0.04 * Math.sin(C * 0.94 + t * 3)),
        o = height * (0.06 + 0.86 * i) + Math.cos(t + C * 2.2) * height * 0.027,
        s = l
          ? 1
          : Math.min(
              1,
              Math.max(
                0,
                (a / width - (y ? 0.89 : 0.7)) * 12,
                (0.22 - o / height) * 14,
                (o / height - 0.54) * 12,
              ),
            )
      s &&
        (ctx.save(),
        (ctx.globalAlpha = Math.sin(Math.PI * i) * 0.74 * s),
        (ctx.fillStyle = t % 2 ? `#778935` : `#bac345`),
        ctx.beginPath(),
        ctx.ellipse(
          a,
          o,
          height * 0.008,
          height * 0.0035 * (0.7 + 0.3 * Math.sin(C * 4 + t)),
          C * 1.46 + t * 2,
          0,
          Math.PI * 2,
        ),
        ctx.fill(),
        ctx.restore())
    }
  let k = l ? drawNotebook(scene, C, scene.lang) : null
  if (k) {
    let t = y ? Math.min(0.872 * width, 0.477 * height) : Math.min(0.378 * width, 0.608 * height),
      a = (t * k.height) / k.width,
      c = width * (y ? 0.5 : 0.294) - t * 0.5 - o * 5,
      l = height * (y ? 0.546 : 0.597) - a,
      u = y ? scene.lift * (1 + 0.64 * (1 - scene.lift)) : scene.lift,
      d = 0.658 * height + (l - 0.658 * height) * u - now * 4 + Math.sin(C * 1.65) * height * 0.004
    ctx.save()
    wl(ctx, ...O)
    ctx.imageSmoothingEnabled = !1
    ctx.drawImage(k, c, d, t, a)
    ctx.restore()
  }
  let A = (y ? width * 1.05 : Math.max(width * 1.024, height * 1.33)) * (1 + a * 0.38 + S * 0.083),
    j = height * (1.018 + a * 0.32 + S * 0.047 + (b ? 0.095 * (1 - a) : 0))
  ctx.save()
  ctx.transform(1, 0, T * 0.007, 1, -T * 0.007 * height * 0.78, 0)
  let ee = (y ? 0.146 : 0.032) * a * width
  ctx.drawImage(y ? h : m, (width - A) / 2 - o * 8 - ee, height - j + 3 - now * 3, A, j)
  ctx.restore()
  scene.reduce ||
    (a < 0.2 &&
      sprite(
        ctx,
        f,
        7,
        width * (0.24 + 0.064 * Math.sin(C * 0.54) + 0.009 * Math.sin(C * 2)),
        height * (0.796 + 0.031 * Math.sin(C * 1.35) + 0.01 * Math.cos(C * 3.3)),
        Math.max(16, height * 0.036),
        T * 0.4,
        0.64 + 0.35 * Math.sin(C * 11),
      ))
  let te = (y ? 0.6 : 0.751) - a * (y ? 0.095 : 0.044),
    M = y
      ? Math.min(height * 0.335, width * 0.62)
      : Math.min(height * (b ? 0.358 : 0.396), width * 0.265),
    ne =
      (M +
        ((y
          ? Math.min(height * 0.355, width * 0.86)
          : Math.min(height * (scene.immersive ? 0.727 : 0.665), width * 0.433)) -
          M) *
          a) /
      (u.foot - u.top),
    re = width * te - o * 7 + width * 0.052 * x(0.1),
    ie =
      height *
        ((y ? 0.866 : 0.882) - (b ? 0.041 * (1 - a) : 0) + (y ? 0.061 : 0.042) * a + 0.058 * x(0.13)) -
      now * 3
  if (
    (ctx.save(),
    (ctx.globalAlpha = 1 - x(0.095) ** 3),
    ctx.globalAlpha && ctx.drawImage(Ql(u), re - 256 * ne, ie - 64 * ne, 512 * ne, 96 * ne),
    ctx.save(),
    ctx.translate(re - (u.w * ne) / 2, ie - u.foot * ne),
    ctx.scale(ne, ne),
    drawSeated(ctx, d, u, scene, active, l, (t) =>
      ou(ctx, u, _, v, scene.count, l, k, t, $l[scene.lang] ?? $l.pt),
    ),
    !scene.reduce && ctx.globalAlpha)
  ) {
    ctx.lineCap = `round`
    for (let t = 0; t < 3; t++) {
      let n = (C * 0.55 + t / 3) % 1,
        r = u.mug[0] + 5 * Math.sin(C * 2 + t),
        i = u.mug[1] - 46 * n
      ctx.strokeStyle = `rgba(255,255,252,` + 0.66 * Math.sin(n * Math.PI) + `)`
      ctx.lineWidth = 2.4 + 2.3 * n
      ctx.beginPath()
      ctx.moveTo(r, i)
      ctx.bezierCurveTo(r - 7, i - 6, r + 8, i - 9, r + Math.sin(C * 2) * 4, i - 18)
      ctx.stroke()
    }
  }
  ctx.restore()
  ctx.restore()
  let ae = Math.max(width * 1.06, height * 0.86) * (1 + a * 0.48 + x(0.16) * 0.12),
    oe = y ? height * 0.45 : height * 0.76
  ctx.drawImage(
    g,
    (width - ae) * 0.5 - o * 18 + T * width * 0.004,
    height - oe * 0.875 + a * height * 0.117 - now * 6 + height * 0.07 * x(0.155) - w * height * 0.054,
    ae,
    oe,
  )
}
export { heroFiles, drawMeadow }
