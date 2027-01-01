var cycles = {
  ux: 288,
  front: 288,
  back: 348,
  full: 192,
}
var startFrames = {
  ux: 26,
  front: 52,
  back: 53,
  full: 20,
}
var od = 2 * Math.PI
var { sin: Y, cos: sd } = Math
function frameAt(e, t) {
  return (Math.round(t * 60) + startFrames[e]) % cycles[e]
}
function ld(e, t, n) {
  let r = Math.max(0, Math.min(1, (n - e) / (t - e)))
  return r * r * (3 - 2 * r)
}
function framePose(e, t) {
  let n = frameAt(e, t) / cycles[e],
    r = n * od,
    i = Y(r - 0.35),
    a = {
      lean: 0.013 * Y(r),
      lift: 3.4 * i,
      nod: 0.033 * Y(r + 0.33),
      upper: 0,
      elbow: 0,
      tool: 0,
      page: 0,
      phase: n,
    }
  if (e === `ux`) {
    let e = ld(0, 0.29, n) - ld(0.48, 0.84, n),
      t = 1 - ld(0.68, 0.92, n) + ld(0.91, 1, n)
    a.lean += 0.02 * (e - 0.5)
    a.nod += 0.075 * e - 0.05 * Y(r)
    a.upper = -0.044 * Y(r) + 0.014 * Y(3 * r)
    a.elbow = -0.018 + 0.074 * e + t * (0.047 * Y(4 * r) + 0.023 * Y(7 * r))
    a.tool = -0.08 * Y(4 * r + 0.45) * t
  } else if (e === `front`) {
    let e = (2 * n) % 1,
      t = ld(0.08, 0.41, e) - ld(0.56, 0.98, e)
    a.upper = -0.023 * Y(2 * r)
    a.elbow = 0.053 * t - 0.027 * Y(2 * r - 0.25)
    a.tool = 0.136 * (ld(0.15, 0.43, e) - ld(0.52, 0.89, e)) - 0.043
    a.nod = 0.04 * sd(r - 0.6) + 0.036 * sd(2 * r + 0.22)
  } else if (e === `back`) {
    let e = ld(0.22, 0.43, n) - ld(0.58, 0.82, n)
    a.lean = 0.011 * Y(r - 0.8)
    a.nod = 0.037 * Y(r - 0.55) + 0.021 * Y(r * 3)
    a.upper = -0.029 * e
    a.elbow = -0.061 * e + 0.014 * Y(r * 2)
    a.page = ld(0.285, 0.665, n)
  } else {
    let e = ld(0.06, 0.34, n) - ld(0.45, 0.76, n)
    a.nod = 0.025 * Y(r + 0.5) + 0.176 * (1 - e)
    a.upper = 0.028 * sd(r - 0.25) - 0.032 * e
    a.elbow = 0.063 * e + 0.039 * Y(4 * r) * (1 - e)
    a.tool = -0.043 * Y(4 * r + 0.6)
  }
  return a
}
function activityPose(e, t = !1) {
  return framePose(e.activity, t ? 0 : e.activityTime || 0)
}
export { activityPose }
