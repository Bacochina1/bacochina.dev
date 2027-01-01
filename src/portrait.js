import { activityPose } from './actionFrames.js'
var parts = {
  ux: {
    bounds: [26, 372, 20, 173],
    floor: 1009,
    feet: [116, 213],
    neck: [174, 147],
    shoulder: [89, 227],
    elbow: [115, 345],
    wrist: [211, 257],
    layers: {
      base: [4, 4, 222, 271, 63.26154, 126.66667, 295.43077, 361.33333],
      upper: [4, 284, 81, 147, 37.97692, 198.27586, 107.79231, 195.15517],
      head: [94, 284, 93, 120, 137.78462, 15.94406, 123.76154, 159.44056],
      lower: [94, 412, 113, 101, 101.85385, 239.33333, 150.37692, 134.66667],
      legs: [234, 4, 174, 424, 64.59231, 448, 231.55385, 565.33333],
      prop: [234, 436, 43, 29, 161.73846, 214.17391, 57.22308, 38.45652],
    },
  },
  front: {
    bounds: [414, 723, 22, 552],
    floor: 1009,
    feet: [480, 612],
    neck: [556, 147],
    shoulder: [470, 227],
    elbow: [503, 332],
    wrist: [651, 230],
    layers: {
      legs: [4, 4, 197, 424, 432.64655, 448, 262.38362, 565.33333],
      base: [4, 436, 194, 271, 448.62931, 126.66667, 258.38793, 361.33333],
      head: [4, 716, 92, 118, 519.21983, 17.27273, 122.53448, 156.78322],
      upper: [104, 716, 81, 139, 427.31897, 198.27586, 107.88362, 184.53448],
      lower: [4, 864, 121, 120, 488.58621, 195.33333, 161.15948, 160],
      prop: [134, 864, 45, 36, 619.11207, 203.56522, 59.93534, 47.73913],
    },
  },
  back: {
    bounds: [785, 1127, 25, 921],
    floor: 1007,
    feet: [862, 963],
    neck: [936, 149],
    shoulder: [839, 230],
    elbow: [856, 336],
    wrist: [915, 258],
    layers: {
      legs: [4, 4, 180, 423, 792.98444, 448, 239.53307, 564],
      base: [192, 4, 217, 269, 819.59922, 129.33333, 288.77043, 358.66667],
      head: [192, 282, 93, 117, 900.77432, 21.25874, 123.75875, 155.45455],
      upper: [294, 282, 75, 143, 795.64591, 198.27586, 99.80545, 189.84483],
      lower: [378, 282, 92, 115, 840.89105, 211.33333, 122.42802, 153.33333],
    },
  },
  full: {
    bounds: [1166, 1498, 18, 1320],
    floor: 1009,
    feet: [1244, 1395],
    neck: [1322, 139],
    shoulder: [1228, 234],
    elbow: [1247, 364],
    wrist: [1341, 277],
    layers: {
      legs: [4, 4, 210, 425, 1198, 448, 280, 566.66667],
      base: [4, 438, 203, 277, 1210, 118.66667, 270.66667, 369.33333],
      head: [4, 724, 102, 111, 1250, 13.28671, 136, 147.48252],
      lower: [4, 844, 113, 97, 1228.66667, 259.33333, 150.66667, 129.33333],
      upper: [126, 724, 70, 154, 1183.33333, 200.93103, 93.33333, 204.44828],
      prop: [126, 886, 32, 23, 1306, 242.02174, 42.66667, 30.5],
    },
  },
}
var portraitFile = (e) => `art/sprites/idle-` + e + `.webp`
var activityFiles = (e) => [portraitFile(e)]
var hd = 1.145
var gd = 1.18
var _d = {
  ux: [219, 271],
  front: [606, 231],
  back: [917, 246],
  full: [1344, 292],
}
for (let [e, t] of Object.entries(parts)) {
  t.palm = _d[e]
  let [, , n, r] = t.bounds
  t.offsets = Object.freeze(t.feet.map((e) => ((e - r) * 299) / (t.floor - n)))
}
function footOffsets(e) {
  return parts[e].offsets
}
function yd(e, t, n) {
  let [r, i] = t
  e.translate(r, i)
  e.rotate(n)
  e.translate(-r, -i)
}
function bd(e, t) {
  if (t <= 0 || t >= 1) return
  let n = Math.sin(Math.PI * t),
    r = 1019 - 77 * Math.cos(Math.PI * t),
    i = 233 - 38 * n
  e.save()
  e.globalAlpha *= Math.min(1, n * 5)
  e.strokeStyle = `#b78a58`
  e.lineWidth = 1.6
  e.fillStyle = `#ffefd0`
  e.beginPath()
  e.moveTo(1020, 268)
  e.quadraticCurveTo((r + 1020) / 2 - 11 * n, 232 - 27 * n, r, i)
  e.lineTo(r - 6 * n, i + 11)
  e.quadraticCurveTo((r + 1020) / 2, 248 - 18 * n, 1020, 268)
  e.fill()
  e.stroke()
  e.restore()
}
function portrait(e, t, n, r = !1) {
  let i = n.activity,
    a = parts[i],
    [, , o, s] = a.bounds,
    c = activityPose(n, r),
    l = 299 / (a.floor - o)
  e.save()
  e.scale(l, l)
  e.translate(-s, -a.floor)
  e.drawImage(t, ...a.layers.legs)
  e.translate(0, c.lift + 23)
  yd(e, [s, 441], c.lean)
  e.translate(s, 0)
  e.scale(hd, 1)
  e.translate(-s, 0)
  e.drawImage(t, ...a.layers.base)
  e.save()
  let [u, d] = a.neck
  e.translate(u, d)
  e.scale(1 / hd, 1)
  e.rotate(c.nod)
  e.scale(gd, gd)
  e.translate(-u, -d)
  e.drawImage(t, ...a.layers.head)
  e.restore()
  Sd(e, t, a, c, i)
  Cd(e, t, a, i, c.upper, c.elbow, c.tool)
  e.restore()
}
function Sd(e, t, n, r, i) {
  i === `back` && bd(e, r.page)
  i === `front` && (e.save(), yd(e, n.wrist, r.tool), e.drawImage(t, ...n.layers.prop), e.restore())
}
function Cd(e, t, n, r, i, a, o) {
  let { upper: s, lower: c, prop: l } = n.layers
  yd(e, n.shoulder, i)
  e.drawImage(t, ...s)
  yd(e, n.elbow, a)
  l && r !== `front` && (e.save(), yd(e, n.wrist, o), e.drawImage(t, ...l), e.restore())
  e.drawImage(t, ...c)
}
export { footOffsets, portraitFile, portrait, activityFiles }
