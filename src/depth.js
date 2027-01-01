import { clamp } from './physics.js'
function depth(e, t) {
  if (t || e.poster)
    return {
      x: 0,
      y: 0,
    }
  let n = e.time || 0
  return {
    x: clamp((e.lookX || 0) * 0.76 + 0.24 * Math.sin(0.65 * n), -1, 1),
    y: clamp((e.lookY || 0) * 0.42 + (e.scrollLook || 0) * 0.45 + 0.13 * Math.sin(0.81 * n), -1, 1),
  }
}
function shopFrame(e, t, n) {
  let r = clamp(e - t - n, e * 0.32, e * 0.685),
    i = Math.min(e * 1.055, r / 0.575)
  return {
    height: i,
    top: r - i * 0.8,
  }
}
var heights = {
  ux: 0.404,
  front: 0.38,
  back: 0.382,
  full: 0.412,
}
var coverHeight = (e) => heights[e] * 1.16
function levelFrame(e, t, n, r, i) {
  let a = r && t > n,
    o = e === `full` && r && !a && i,
    s = o ? o.height : r ? n * (a ? 1.17 : 1.055) : n,
    c = o ? o.top : n - s,
    l = r ? Math.max(t * 1.28, s * 1.65) : t * 1.1,
    u = r ? Math.min(heights[e], (t / s) * (e === `full` ? 0.66 : 0.79)) : coverHeight(e),
    d = (e === `full` ? 0.047 : e === `ux` ? 0.222 : 0.17) * n
  return {
    w: l,
    h: s,
    top: c,
    actor: u,
    lift: Math.min(0.255, 0.8 - u - (d - c) / s),
    wide: a,
    pace: (0.49 * l) / (s * u),
  }
}
function cameraTarget(e, t, n, r, i, a) {
  let o = e.w - t
  return r ? clamp(n * e.w + i - t / 2, 0, o) : o * (a ? 0.5 : clamp((n - 0.06) / 0.88, 0, 1))
}
export { cameraTarget, levelFrame, depth, coverHeight, shopFrame }
