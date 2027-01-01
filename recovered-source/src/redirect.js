import { pivotFrame } from './turn.js'

// Walk the atlas in world space. Cels -7 through 7 form a continuous
// half-turn. The four activities branch off between angles 2 and 3 on
// each side, with one row of four props per stage of putting them away.
function nextCel(from, to) {
  const a = Math.abs(from)
  const b = Math.abs(to)
  const sameSide = from * to > 0
  if (a >= 8) {
    if (b >= 8 && sameSide) return from + 4 * Math.sign(to - from)
    const outward = sameSide && b >= 3
    if (a < (outward ? 24 : 20)) return from + 4 * Math.sign(from)
    return Math.sign(from) * (a >= 24 ? 3 : 2)
  }
  if (b >= 8) {
    const outward = sameSide && a >= 3
    const entry = Math.sign(to) * (outward ? 3 : 2)
    if (from === entry) return Math.sign(to) * ((outward ? 24 : 20) + (b % 4))
    to = entry
  }
  return from + Math.sign(to - from)
}

export function stepRedirect(p, dt, reduce) {
  const { facing, turnProgress: t } = p
  const changed = p.lastTurnFacing && p.lastTurnFacing !== facing
  const active = p.redirectCel !== undefined
  p.redirectCel = p.redirectLean = p.redirectToe = undefined
  if (reduce || !t || p.crouching || p.squat || p.jumpTime >= 0 || p.settle) {
    p.lastTurnFacing = undefined
    return
  }
  // A regular departure, even backwards, already has its own authored
  // timing. Only bridge a change of facing once the turn has started.
  const target = t === 1 ? 7 * facing : pivotFrame(p.activity, t, p.turnOrigin !== facing) * facing
  p.lastTurnFacing = facing
  if (!active && !changed) {
    p.lastTurnCel = target
    return
  }

  // Match the 250 ms turnaround at any refresh rate. Keep the frontal
  // drawing visible for at least one paint even on a slow display.
  const beats = (active ? p.turnRemainder : 0.5) + dt * 56
  let cel = p.lastTurnCel
  for (let i = 1; i <= beats && cel !== target; i++) {
    cel = nextCel(cel, target)
    if (!cel) break
  }
  p.turnRemainder = beats % 1
  p.lastTurnCel = cel
  if (cel === target) return
  // The renderer already mirrors the canvas for the live direction.
  const relative = cel * facing || 0
  const angle = Math.abs(relative) >= 8 ? Math.sign(relative) * 3 : relative
  p.redirectCel = relative
  p.redirectLean = angle / 7
  p.redirectToe = Math.max(-1, Math.min(1, angle / 3))
}
