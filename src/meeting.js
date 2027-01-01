var stationX = 0.68
var visitX = 0.57
function visit(e, t, n, r) {
  return e.id !== `full` ||
    !e.active ||
    e.met ||
    !n ||
    (r && e.walking && (t.x = visitX), t.air || Math.abs(t.x - 0.57) > 0.026)
    ? !1
    : ((e.walking = !1), (e.met = !0), !0)
}
export { visitX, stationX, visit }
