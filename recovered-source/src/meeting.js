// World coordinates. Leave space for the parcel between the two silhouettes
// and on the right for the delivery animation in a portrait viewport.
export const stationX = 0.68
export const visitX = 0.57

// The automatic route and the joystick share one arrival trigger. A landing
// by the counter counts too, even if the player jumped over the threshold.
export function approach(q, p, dt, reduce) {
  if (q.id !== 'full' || !q.active || q.met || !dt) return false
  if (reduce && q.walking) p.x = visitX
  if (p.air || Math.abs(p.x - visitX) > 0.026) return false
  q.walking = false
  q.met = true
  return true
}
