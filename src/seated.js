function zl(e, t, n, r, i = 0, a = 0) {
  let [o, s, c, l, u, d, f, p] = n
  !i && !a
    ? e.drawImage(t, o, s + r, c, l, u, d, c, l)
    : (e.save(),
      e.translate(f, p - a),
      e.rotate(i),
      e.drawImage(t, o, s + r, c, l, u - f, d - p, c, l),
      e.restore())
}
var Bl = (e, t, n, r) => t + (e - t) * Math.exp(-n * r)
var Vl = (e, t, n, r, i) => {
  let a = 1 - i
  return a * a * a * e + 3 * a * a * i * t + 3 * a * i * i * n + i * i * i * r
}
var Hl = (e) => (e <= 0 ? 0 : e >= 1 ? 1 : Vl(0, 0, 1, 1, e))
function Ul(e) {
  let t = ((e % 4.4) + 4.4) % 4.4
  return t < 1.7 ? Hl(t / 1.7) : t < 2.02 ? 1 : 1 - Hl((t - 2.02) / 2.38)
}
var Wl = [
  0.32, 0.59, 0.81, 1.06, 1.55, 1.78, 1.96, 2.18, 2.37, 2.56, 2.73, 2.93, 3.19, 3.65, 3.83, 4.08, 4.3,
  4.56, 5.1,
]
function Gl(e) {
  let t = (e + 1.76) % 6.9,
    n = 0,
    r = 0,
    i = 0,
    a = 0
  for (let [e, o] of Wl.entries()) {
    let s = o - t
    if (s <= 0) {
      n++
      a = Hl(1 + s / 0.13)
      continue
    }
    let c = e === 18 ? 0.36 : 0.275 + 0.037 * Math.sin(e * 4)
    if (s > c) break
    let l = 1 - s / c,
      u = Hl(l < 0.62 ? l / 0.62 : (1 - l) / 0.38) * (0.91 + 0.12 * Math.sin(e * 2))
    e % 2 ? (i = u) : (r = u)
  }
  let o = Hl((t - 5.12) / 0.34) * Hl((6.9 - t) / 0.32)
  return {
    t,
    typed: n,
    left: r,
    right: i,
    strike: a,
    preview: o,
  }
}
function Kl(e, t, n) {
  let r = (e.seated ??= {
      last: t,
      target: 0,
      gaze: 0,
      busy: 0,
      phase: 0,
    }),
    i = Math.min(0.06, Math.max(0, t - r.last))
  r.last = t
  let a = e.reduce ? 0 : t,
    o = a % 10.6,
    s = Hl((o - 2.2) / 1.75) * Hl((6.9 - o) / 2.15),
    c = e.reduce ? null : Gl(a)
  r.keyDown = !n && !!c && r.previousKey + 1 === c.typed
  r.work = n ? null : c
  r.previousKey = r.work?.typed
  let l = n ? Hl((e.typing || 0) / 0.26) : 0,
    u = n || !c ? l : Hl((5.2 - c.t) / 0.33)
  r.auto = e.reduce ? 0 : Bl(r.auto ?? +!n, +!n, i, 16)
  r.busy = e.reduce ? 0 : Bl(r.busy, u, i, u > r.busy ? 15 : 10)
  let d = c ? r.auto * c.preview : 0,
    f = (1 - r.busy) * Math.max(s, d) * 0.092 - r.busy * 0.036
  r.target = e.reduce ? 0 : Bl(r.target, f, i, 6)
  r.gaze = e.reduce ? 0 : Bl(r.gaze, r.target, i, 5)
  r.phase += i * (20 + 1.4 * Math.sin(a * 4.5))
  let p = a + 0.076 * Math.sin(a * 0.78),
    m = Ul(p),
    h = e.reduce ? 0 : Ul(p - 0.13)
  r.exertion = e.reduce ? 0 : Bl(r.exertion ?? 0, r.busy, i, 3.2)
  let g = 2.95 - r.exertion * 0.45,
    _ = g * m + Math.max(r.gaze, 0) * 5 + 0.7 * r.exertion,
    v = r.gaze + 0.015 * h + 0.004 * r.busy * Math.sin(r.phase * 0.5),
    y = 0.49 - (e.typing || 0),
    b = n && !e.reduce ? Hl(y / 0.095) * Hl((0.33 - y) / 0.235) : 0,
    x = (e.count || 0) % 2
  r.manualLeft = e.reduce ? 0 : Bl(r.manualLeft ?? 0, b * (x ? 1 : 0.27), i, 32)
  r.manualRight = e.reduce ? 0 : Bl(r.manualRight ?? 0, b * (x ? 0.27 : 1), i, 32)
  return {
    lift: _,
    pitch: v,
    headLift: _ + g * (h - m),
    right: 0.31 * r.manualRight + 0.32 * r.auto * (c?.right ?? 0),
    left: 0.22 * r.manualLeft + 0.23 * r.auto * (c?.left ?? 0),
  }
}
function ql(e, t, n, r, i, a) {
  let { body: o, head: s, shoulders: c, left: l, right: u } = n.layers,
    d = t.height === n.rigHeight ? 0 : n.rigOffset
  zl(e, t, o, d)
  zl(e, t, s, d, r.pitch, r.headLift)
  let [f, p, m, h, g, _] = c
  e.drawImage(t, f, p + d, m, h, g, _ - r.lift, m, h + r.lift)
  i(a)
  zl(e, t, u, d, r.right * 0.68)
  zl(e, t, l, d, r.left * 0.68)
}
function drawSeated(e, t, n, r, i, a, o) {
  let s = Kl(r, i, a)
  e.globalAlpha !== 0 && ql(e, t, n, s, o, r.seated.work)
}
export { drawSeated }
