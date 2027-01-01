import { nextPickup } from './quests.js'
import { clamp } from './physics.js'
function trail(e, t, n, r, i, a, o) {
  if (
    !t.active ||
    t.id === `full` ||
    t.completed ||
    n.air > 0.35 ||
    (t.id === `back` && t.count === 2 && !t.sending)
  )
    return
  let s = t.id === `ux` || t.id === `front`
  if (!s && !t.started) return
  let c = s ? nextPickup(t, n) : t.count
  if (c < 0) return
  let l = n.x * r,
    u = t.goals[c][0] * r,
    d = u - l,
    f = Math.abs(d) < r * (t.id === `ux` ? 0.075 : 0.042),
    p = t.reduce ? 0 : t.time,
    m = clamp(i * 0.0054, 1.9, 3.5),
    h = Math.sign(d),
    g = (p * 1.4) % 1
  if ((e.save(), (e.globalAlpha = clamp((t.appear || 0) * 6, 0, 1)), !f)) {
    let t = clamp(u, a + m * 7, a + o - m * 7),
      n = i * 0.785,
      r = Math.floor((Math.abs(t - l) - i * 0.055) / (m * 6))
    for (let t = 0; t < r; t++) {
      let a = l + h * (i * 0.055 + (t + 0.5) * m * 6)
      e.fillStyle = `#253323`
      e.fillRect(a - m * 1.6, n - m * 1.6, 3.2 * m, 3.2 * m)
      e.fillStyle = g > 0.96 || Math.abs(t / r - g) < 0.19 ? `#ffffff` : `#ffd35d`
      e.fillRect(a - m, n - m, m * 2, m * 2)
    }
  }
  if ((s && Math.abs(d) > i * 0.037) || !f) {
    let n = clamp(u, a + m * 7, a + o - m * 7),
      r = n !== u,
      c = i * (s && !r ? (t.id === `front` ? 0.52 : 0.575) : 0.694) + Math.sin(p * 4.2) * m
    e.translate(n, c)
    ;(r || !s) && e.rotate((h * Math.PI) / 2)
    e.scale(m, m)
    e.fillStyle = `#192f26`
    e.fillRect(-2, -5, 4, 2)
    e.fillRect(-4, -3, 8, 2)
    e.fillRect(-6, -1, 12, 3)
    e.fillRect(-3, 2, 6, 4)
    e.fillStyle = `#fffbe1`
    e.fillRect(-1, -4, 2, 2)
    e.fillRect(-3, -2, 6, 2)
    e.fillRect(-5, 0, 10, 1)
    e.fillStyle = `#ffc340`
    e.fillRect(-2, 0, 4, 5)
  }
  e.restore()
}
export { trail }
