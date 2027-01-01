import { visitX } from './meeting.js'
import { jump } from './physics.js'
var missions = {
  ux: {
    start: [0.583, 1],
    goals: [
      [0.19, 0.35, 0],
      [0.5, 0.28, 1],
      [0.81, 0.35, 2],
    ],
  },
  front: {
    start: [0.275, 1],
    goals: [
      [0.475, 0.36],
      [0.61, 0.335],
      [0.748, 0.36],
    ],
  },
  back: {
    start: [0.29, 1],
    goals: [[0.69], [0.69], [0.29]],
  },
  full: {
    start: [0.21, 1],
    goals: [[visitX], [visitX], [visitX]],
  },
  bridge: {
    start: [0, 1],
    goals: [],
  },
}
function quest(id) {
  let { goals: t } = missions[id]
  return {
    id: id,
    goals: t,
    count: 0,
    hits: t.map(() => !1),
    ages: t.map(() => 0),
    first: 0,
    firstIndex: -1,
    completed: !1,
    started: !1,
    met: !1,
    walking: !1,
    playhead: 0,
    night: !1,
    twilight: 0,
    elapsed: 0,
    time: 0,
    appear: 0,
    reduce: !1,
    active: !1,
    distance: 0,
    lastPosition: 0,
  }
}
var timing = {
  front: [0.63, 1.74, 2.8],
  back: [1.1, 2.4, 3.2],
  full: [1.25, 3.1, 5.3],
}
function notify(e) {
  return e.id !== `full` || !e.started || e.count !== 2 || e.notify
    ? !1
    : ((e.notify = !0), (e.notifyTime = 0), !0)
}
function begin(e) {
  return !timing[e.id] || e.started || e.completed || (e.id === `full` && !e.met)
    ? !1
    : (e.id === `full` && ((e.notify = !1), (e.notifyTime = 0)), (e.pickup = null), (e.started = !0), !0)
}
function nextPickup(e, t) {
  if (e.pickup != null && !e.hits[e.pickup]) return e.pickup
  if (e.started && e.id === `front`) return e.hits.indexOf(!1)
  let n = -1,
    r = 1 / 0
  e.goals.forEach(([i], a) => {
    let o = Math.abs(i - t.x)
    !e.hits[a] && o < r && ((r = o), (n = a))
  })
  return n
}
function pickup(e, t, n) {
  if (!e.active || e.completed || e.started || ![`ux`, `front`].includes(e.id)) return
  let r = nextPickup(e, t)
  if (Number.isFinite(n)) {
    let i = e.goals.findIndex(([t], r) => !e.hits[r] && Math.abs(n - t) < 0.079)
    if (i !== -1) r = i
    else if (n <= t.x - 0.06 || n >= t.x + 0.06) {
      let i = Math.sign(n - t.x),
        a = 1 / 0
      e.goals.forEach(([n], o) => {
        let s = i * (n - t.x)
        !e.hits[o] && s > 0 && s < a && ((r = o), (a = s))
      })
    }
  }
  r >= 0 && (e.pickup = r)
}
function guide(e, player) {
  if (
    !e.active ||
    e.completed ||
    e.reduce ||
    player.crouching ||
    (!e.started && !e.walking && e.pickup == null) ||
    (e.id === `full` && e.met) ||
    (e.id === `back` && e.count === 2 && !e.sending)
  )
    return 0
  let n
  if (e.id === `front` || e.id === `ux`) {
    if (e.lastPiece != null && e.ages[e.lastPiece] < 0.64) return 0
    n = e.goals[nextPickup(e, player)][0]
    let r = n - player.x
    player.jumpTime < 0 && Math.abs(r) <= 0.12 && player.speed * r >= 0 && jump(player)
  } else {
    player.walkOnly = !1
    n = e.goals[e.count][0]
  }
  let r = n - player.x,
    i = (player.speed * player.speed) / 9.8,
    a = e.id === `back` ? 0.017 : 0.0065
  return Math.abs(r) < a + i ? 0 : Math.sign(r)
}
function sendReply(e) {
  return e.id !== `back` || e.count !== 2 || e.sending || !e.result
    ? !1
    : ((e.sending = !0), (e.handoff = 0), !0)
}
function advanceLibrary(e, t, n, r) {
  if (e.count === 2 && !e.sending) return !1
  let i = e.goals[e.count][0]
  if (r) t.x = i
  else if (Math.abs(t.x - i) > 0.018 || t.phase !== `idle` || t.crouching) return !1
  let a = e.count
  e.count ||= ((e.firstIndex = 0), (e.hits[0] = !0), 1)
  e.count === 1 && e.result && (r || e.ages[0] >= 1.3) && ((e.count = 2), (e.hits[1] = !0))
  e.sending &&
    ((e.handoff = r ? 1 : Math.min(1, e.handoff + n / 0.8)),
    e.handoff === 1 && ((e.count = 3), (e.hits[2] = e.completed = !0)))
  e.playhead = timing.back[e.count - 1]
  return a !== e.count
}
function pieceY(e, index) {
  let n = e.wide ? 0.05 : e.mobile ? 0.015 : -0.106
  return e.goals[index][1] + n + (e.reduce ? 0 : 0.014 * Math.sin(e.time * 3 + index))
}
function complete(e, t) {
  if (e.reduce && e.started) {
    e.count || (e.firstIndex = 0)
    e.hits.fill(!0)
    e.count = e.hits.length
  } else {
    if ((t.air || (e.pickedInJump = !1), e.pickedInJump || t.air < 0.43)) return !1
    let { actor: n, lift: r } = e.frame ?? {
        actor: 0.38,
        lift: 0.255,
      },
      i = 0.8 - n - r * t.air,
      a = e.goals.findIndex(
        ([n], r) => !e.hits[r] && Math.abs(n - t.x) <= 0.042 && i <= pieceY(e, r) + 0.036,
      )
    if (a < 0) return !1
    e.count || (e.firstIndex = a)
    e.lastPiece = a
    e.hits[a] = !0
    e.pickedInJump = !0
    e.count++
  }
  e.playhead = timing.front[e.count - 1]
  e.completed = e.count === e.hits.length
  return !0
}
function advance(e, player, delta, reducedMotion) {
  if (
    ((e.time += delta),
    (e.appear += delta),
    (e.reduce = reducedMotion),
    e.completed && (e.elapsed += delta),
    e.count && (e.first += delta),
    e.hits.forEach((t, r) => {
      t && (e.ages[r] += delta)
    }),
    e.id === `bridge`)
  ) {
    e.distance += Math.abs(player.x - e.lastPosition)
    e.lastPosition = player.x
    return
  }
  let i = e.id
  if (i === `front`) {
    let t = Number(e.night)
    e.twilight = reducedMotion ? t : e.twilight + (t - e.twilight) * (1 - Math.exp(-delta * 4.8))
  }
  if (!e.completed) {
    if (e.pickup != null && reducedMotion) {
      let n = e.pickup
      player.x = e.goals[n][0]
      e.count || (e.firstIndex = n)
      e.hits[n] = !0
      e.lastPiece = n
      e.completed = ++e.count === e.goals.length
      e.pickup = null
      return !0
    }
    if (i === `front`) {
      let n = complete(e, player)
      n && e.hits[e.pickup] && (e.pickup = null)
      return n
    }
    if (timing[i]) {
      if (!e.started) return
      if (i === `back`) return advanceLibrary(e, player, delta, reducedMotion)
      let a = timing[i],
        o = i === `full` && !e.notify ? a[1] : a.at(-1)
      e.playhead = reducedMotion ? o : Math.min(o, e.playhead + delta)
      let s = e.count
      for (; e.count < a.length && e.playhead >= a[e.count];) {
        e.count || (e.firstIndex = 0)
        e.hits[e.count] = !0
        e.count++
      }
      i === `full` && e.notify && (e.notifyTime = e.playhead - a[1])
      e.completed = e.count === a.length
      return s !== e.count
    }
    for (let n = 0; n < e.goals.length; n++) {
      if (e.hits[n]) continue
      let [r] = e.goals[n]
      if (Math.abs(player.x - r) < 0.084 && player.air > 0.43)
        return (
          e.count || (e.firstIndex = n),
          (e.hits[n] = !0),
          e.pickup === n && (e.pickup = null),
          e.count++,
          (e.completed = e.count === e.goals.length),
          !0
        )
    }
  }
}
export { nextPickup, pieceY, quest, missions, guide, advance, pickup, notify, sendReply, begin }
