var { sin: cf, cos: lf, PI: uf } = Math
function df(e, t, n, r, i) {
  let a = t / (n ? 10 : 17)
  for (let o = 0; o < 4; o++) {
    let s = (a + 1.24 - 0.051 * o) % 1,
      c = n ? 671 + 538 * s : 1140 - 663 * s
    if (c + 34 < r || c - 34 > i) continue
    let l = (n ? 358 : 471) - o * 19 + 25 * cf(6.28 * s + o * 0.6) + 9 * cf(t * 1.64 - o),
      u = cf(t * 10 + o * 2) * Math.max(0, cf(t * 1.72 - o)),
      d = 18 + 6 * lf(o * 4) - 5 * u * u
    e.save()
    e.globalAlpha = 0.87 * Math.min(1, 6 * s, 6 * (1 - s))
    e.translate(c, l)
    e.rotate(0.22 * cf(t * 1.32 - o))
    e.fillStyle = n ? `#244054` : `#614341`
    for (let t of [-1, 1]) {
      e.save()
      e.scale(t, 1)
      e.beginPath()
      e.moveTo(0, 4)
      e.quadraticCurveTo(d * 0.49, -6 + u * 10, d, -5 + u * 15)
      e.quadraticCurveTo(d * 0.32, -12 + u * 10, 0, -1)
      e.fill()
      e.restore()
    }
    e.restore()
  }
}
function ff(e, t, n, r, i) {
  let a = t.width / 1672,
    o = t.height / 941
  function s(s, c, l, u, d) {
    if (!(s + l + 16 < r || s - 16 > i))
      for (let r = 0; r < u; r += 5) {
        let i = r / u,
          f = n * 2.78 - d - i * 1.45,
          p = i * i * (10 * cf(f) + 5 * cf(f * 1.96)),
          m = c + r
        e.drawImage(t, s * a, m * o, l * a, 6.5 * o, s + p, m, l, 6.5)
      }
  }
  s(674, 105, 248, 120, 0)
  s(937, 116, 106, 104, 0.68)
  s(1059, 98, 105, 93, 1.13)
}
function pf(e, t, n, r, i) {
  let a = n.time
  if ((n.count || ff(e, t[`art/worlds/front-far.webp`], a, r, i), !n.completed)) {
    e.fillStyle = `#fffbe2`
    for (let t = 0; t < 52 && r < 1150 && i > 930; t++) {
      let n = 942 + 180 * ((t * 0.618) % 1) + 7 * cf(a + t)
      if (n + 20 < r || n - 1 > i) continue
      let o = 519 + ((t * 37) % 69) - Math.max(0, 995 - n) * 0.47,
        s = Math.max(0, cf(a * 3.8 + t * 12.3)) ** 3
      o < 513 ||
        s < 0.08 ||
        ((e.globalAlpha = s * 0.96),
        e.fillRect(n, o, 7 + s * 12, 2.8),
        t % 4 == 0 && e.fillRect(n + 8, o - 5 * s, 2, 11 * s))
    }
    e.globalAlpha = 1
    df(e, a, !0, r, i)
  }
  for (let t = 0; t < 9; t++) {
    let o = (a / (5.5 + (t % 4) * 0.39) + t * 0.624) % 1,
      s = 95 + ((t * 237) % 480) + 324 * o + 55 * cf(o * 11 + t * 3)
    if (s + 25 < r || s - 25 > i) continue
    let c = 122 + 614 * o + 20 * cf(t * 4 + o * 19)
    e.save()
    e.translate(s, c)
    e.rotate(6 * o + t + cf(a * 2 + t))
    e.scale(0.24 + 0.76 * Math.abs(cf(t + a * 3)), 1)
    e.globalAlpha = Math.min(1, 7 * o, 8 * (1 - o)) * (n.completed ? 0.6 : 0.94)
    e.fillStyle = t % 2 ? `#c52567` : `#ef5692`
    e.beginPath()
    e.moveTo(0, 13)
    e.bezierCurveTo(-18, -12, -1, -16, 8, -6)
    e.quadraticCurveTo(10, 3, 0, 13)
    e.fill()
    e.restore()
  }
}
function drawBreeze(e, t, n, r, i, a) {
  e.save()
  e.scale(n / 1672, r / 941)
  pf(e, t, i, (a?.left ?? 0) * 1672, (a?.right ?? 1) * 1672)
  e.restore()
}
export { drawBreeze }
