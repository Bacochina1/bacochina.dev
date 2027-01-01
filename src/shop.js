var Ap = [1229, 1496]
var jp = {
  day: 0.42,
  night: 0.04,
  dawn: 0.04,
  progress: 0.25,
  moon: !1,
}
var cacheMp = new Map()
var stateNp
function Pp(e, t, n) {
  let r = document.createElement(`canvas`)
  r.width = e
  r.height = t
  let i = r.getContext(`2d`, {
    willReadFrequently: !0,
  })
  i.fillStyle = n(i)
  i.fillRect(0, 0, e, t)
  return r
}
function shopLight(e, t, n) {
  return {
    daylight: jp,
    lampDx: (((e < 0.32 ? 171 : e < 0.815 ? Ap[0] : Ap[1]) / 1672 - e) * n * 299) / t,
    interior: !0,
  }
}
function shopFloor(e, t, n, r, i) {
  let a = 0.8
  if (i <= r) return
  let o = r * a
  e.drawImage(t, 0, t.height * a, t.width, t.height * 0.19999999999999996, 0, o, n, i - o + 1)
  stateNp ??= Pp(4, 512, (e) => {
    let t = e.createLinearGradient(0, 0, 0, 512)
    t.addColorStop(0, `#26172500`)
    t.addColorStop(1, `#2716288f`)
    return t
  })
  e.drawImage(stateNp, 0, o, n, i - o + 1)
}
function Lp(e, t, n, r, i, a = !1) {
  let o = cacheMp.get(a)
  o ||
    ((o = Pp(256, 256, (e) => {
      let t = e.createRadialGradient(128, 128, 0, 128, 128, 128)
      t.addColorStop(0, a ? `#7ffff9` : `#ffe178`)
      t.addColorStop(1, a ? `#42fffb00` : `#ff9b3400`)
      return t
    })),
    cacheMp.set(a, o))
  e.globalAlpha = i
  e.drawImage(o, t - r, n - r, r * 2, r * 2)
}
function Rp(e, t, n) {
  e.save()
  e.beginPath()
  e.rect(269, 223, 153, 147)
  e.rect(431, 223, 144, 147)
  e.clip()
  e.translate(n.x * 8 + n.travel * 48, n.y * 3)
  e.strokeStyle = `#663e56`
  e.lineWidth = 2.6
  e.lineCap = `round`
  for (let n = 0; n < 3; n++) {
    let r = ((t + 3.2 - n * 0.7) % 18) / 11
    if (r > 1) continue
    let i = 236 + r * 397,
      a = 323 - r * 35 + n * 19 + 8 * Math.sin(1.3 * t + n),
      o = 1.7 + 6 * Math.sin(4.6 * t - n) * Math.cos(0.72 * t + n)
    e.globalAlpha = 0.68 * Math.sin(r * Math.PI)
    e.beginPath()
    e.moveTo(i - 11, a - o)
    e.quadraticCurveTo(i - 4, a - 5, i, a)
    e.quadraticCurveTo(i + 3, a - 6, i + 10, a - o)
    e.stroke()
  }
  e.restore()
}
function drawShop(ctx, images, width, height, quest, language, view) {
  if (quest.reduce) return
  let s = quest.time || 0,
    c = (view.left ?? 0) * 1672,
    l = (view.right ?? 1) * 1672
  ctx.save()
  ctx.scale(width / 1672, height / 941)
  let u = quest.started && !quest.completed
  c < 575 && l > 269 && Rp(ctx, s, view)
  c < 356 && Lp(ctx, 171, 424, 185, 0.12 + 0.04 * Math.sin(1.27 * s))
  for (let t = 0; t < Ap.length; t++) {
    let n = Ap[t]
    n + 102 < c || n - 102 > l || Lp(ctx, n, 194, 102, 0.19 + 0.07 * Math.sin(1.86 * s + t))
  }
  if (
    (c < 1060 && l > 904 && Lp(ctx, 982, 461, 78, (u ? 0.32 : 0.11) + 0.06 * Math.sin(2.17 * s), !0),
    u && c < 995 && l > 970)
  )
    for (let t = 0; t < 3; t++) {
      ctx.globalAlpha = 0.58 + 0.41 * Math.cos(s * 5 - t * 1.4)
      ctx.fillStyle = `#ecfff4`
      ctx.fillRect(970 + 10 * t, 455, 5, 5)
    }
  if (c < 215 && l > 134) {
    ctx.fillStyle = `#fff3b0`
    for (let t = 0; t < 11; t++) {
      let n = Math.sin(s * 1.57 + t * 7.4) ** 2
      ctx.globalAlpha = n * 0.86
      ctx.fillRect(164 + Math.sin(s * 0.72 + t * 2) * 23 + view.x * 7, 454 + 6 * t, 3 + n * 18, 2)
    }
  }
  for (let t = 0; t < 31; t++) {
    let n = 108 + ((t * 127) % 1433) - 15 * view.x
    if (n + 16 < c || n - 16 > l) continue
    let r = (s * (0.05 + (t % 3) * 0.013) + t * 0.754) % 1,
      i = n + 13 * Math.sin(s * 0.84 + t),
      a = 630 - 470 * r - 9 * view.y
    ctx.globalAlpha = Math.sin(Math.PI * r) ** 2 * 0.69
    ctx.fillStyle = t % 2 ? `#fff7c9` : `#ffe296`
    ctx.fillRect(i - 1, a - 3, 2, 6)
    ctx.fillRect(i - 3, a - 1, 6, 2)
  }
  ctx.restore()
}
function shopPetals(e, t, n, r, i, a) {
  let o = i.left ?? 0,
    s = i.right ?? 1,
    c = -0.04 * i.x - a * 0.046
  if (!(o > 0.31 + c))
    for (let a = 0; a < 6; a++) {
      let l = (r / (8 + a * 0.7) + a * 0.372) % 1,
        u = r * 1.35 + a * 2.7,
        d = 0.026 + a * 0.031 + l * 0.093 + Math.sin(u) * 0.021 + c
      if (d + 0.012 < o || d - 0.012 > s) continue
      e.save()
      e.translate(t * d, n * (0.056 + 0.74 * l - i.y * 0.034))
      e.rotate(0.7 + Math.sin(u) * 1.35)
      let f = n * (0.008 + (a % 3) * 0.0018)
      e.scale(f, f * (0.35 + Math.sin(u * 1.4) * 0.22))
      e.globalAlpha = Math.min(0.87, 4 * l, (1 - l) * 5)
      e.fillStyle = a % 2 ? `#eba7e7` : `#ffcee8`
      e.beginPath()
      e.moveTo(-1, 0)
      e.bezierCurveTo(0, -1.6, 1, -1, 1, 0)
      e.bezierCurveTo(1, 1, 0, 1, -1, 0)
      e.fill()
      e.restore()
    }
}
export { drawShop, shopFloor, shopLight, shopPetals }
