import { url } from './assets.js'
var tracks = [`audio/vale.mp3`, `audio/ponte.mp3`]
var audioCache = new Map()
var stateoe
var statese
var statece
var soundKey = `bacochina-sound`
var ownerKey = soundKey + `-owner`
var de = Math.random().toString(36).slice(2)
var fe = !1
try {
  fe = typeof window < `u` && localStorage.getItem(soundKey) === `on`
} catch {}
var pe = `hero`
var me = 5
var stateN
var stateP
var stateF
var statehe
var statege
var state_e
var stateve
var ye = !1
var I = 0
var stateL
var statebe
var xe = !1
var cacheSe = new Map()
var Ce = () => ye && fe && !document.hidden
var we = () => pe === `night` || pe === `bridge`
var Te = () => (we() ? 0.65 : pe && ![`hero`, `day`].includes(pe) ? 0.71 : 0.88)
function Ee(e, t) {
  let n = stateN.createGain()
  n.gain.value = t
  n.connect(e)
  return n
}
function De(e, t, n) {
  let r = stateN.currentTime,
    i = e.gain,
    a = i.value
  i.cancelAndHoldAtTime ? i.cancelAndHoldAtTime(r) : i.cancelScheduledValues(r)
  i.setValueAtTime(a, r)
  i.linearRampToValueAtTime(t, r + n)
}
function Oe() {
  let e = window.AudioContext || window.webkitAudioContext
  if (!e) return !1
  stateN = new e({
    latencyHint: `interactive`,
  })
  stateP = Ee(stateN.destination, me / 100)
  stateF = Ee(stateP, 0)
  let t = stateN.createDynamicsCompressor()
  t.threshold.value = -13
  t.knee.value = 7
  t.ratio.value = 5
  t.attack.value = 0.004
  t.release.value = 0.24
  t.connect(stateF)
  statege = Ee(t, 1)
  statehe = Ee(statege, Te())
  state_e = Ee(t, 0.8)
  stateve = stateN.createBiquadFilter()
  stateve.type = `lowpass`
  stateve.frequency.value = 1400
  stateve.Q.value = -3
  stateve.connect(state_e)
  document.addEventListener(`visibilitychange`, () => {
    document.hidden ? Me() : document.hasFocus() && resumeSound()
  })
  window.addEventListener(`blur`, Me)
  window.addEventListener(`focus`, resumeSound)
  window.addEventListener(`pagehide`, Me)
  window.addEventListener(`pageshow`, () => {
    document.hasFocus() && resumeSound()
  })
  return !0
}
function ke(e) {
  let t = Math.min(Math.floor(e.sampleRate * 0.09), Math.floor(e.length / 5))
  for (let n = 0; n < e.numberOfChannels; n++) {
    let r = e.getChannelData(n)
    for (let e = 0; e < t; e++) {
      let n = 0.5 - 0.5 * Math.cos((Math.PI * e) / t),
        i = r.length - t + e
      r[i] = r[i] * (1 - n) + r[e] * n
    }
  }
  return {
    buffer: e,
    loopStart: t / e.sampleRate,
  }
}
function Ae(e, t = !1) {
  if (audioCache.has(e)) return audioCache.get(e)
  let n = (async () => {
    let n = new AbortController(),
      r = setTimeout(() => n.abort(), 12e3)
    try {
      let r = await fetch(url(e), {
        signal: n.signal,
      })
      if (!r.ok) return null
      let i = await stateN.decodeAudioData(await r.arrayBuffer())
      return t ? (i.duration >= 1 ? ke(i) : null) : i
    } catch {
      return null
    } finally {
      clearTimeout(r)
    }
  })()
  audioCache.set(e, n)
  return n
}
async function je() {
  if (!Ce() || !stateN) return
  let e = ++I,
    t = tracks[Number(we())]
  if (stateoe?.path === t) return
  let n = await Ae(t, !0)
  if (!Ce() || e !== I || !n) return
  let r = stateN.currentTime,
    i = 0.18,
    a = r
  stateoe &&
    (stateoe.at > r
      ? (stateoe.source.stop(r), (a = stateoe.at))
      : ((a = r + i), De(stateoe.level, 0, i), stateoe.source.stop(a)))
  let o = stateN.createBufferSource()
  o.buffer = n.buffer
  o.loop = !0
  o.loopStart = n.loopStart
  let s = Ee(statehe, 0)
  o.connect(s)
  s.gain.setValueAtTime(0, a)
  s.gain.linearRampToValueAtTime(0.185, a + 0.44)
  o.start(a)
  stateoe = {
    path: t,
    source: o,
    level: s,
    at: a,
  }
}
function Me() {
  if (stateN && ye) {
    ye = !1
    statece = null
    I++
    stateL && Je(stateL, 0.024)
    for (let e of cacheqe) Je(e, 0.024)
    cacheqe.clear()
    stateL = null
    De(statege, 1, 0.024)
    cacheSe.clear()
    clearTimeout(statebe)
    De(stateF, 0, 0.027)
    statebe = setTimeout(() => {
      Ce() || stateN.suspend().catch(() => {})
    }, 38)
  }
}
function resumeSound() {
  if (!stateN || !fe || document.hidden || (ye && xe && stateN.state === `running`)) return
  let e = !1
  if (!ye) {
    ye = !0
    try {
      let t = localStorage.getItem(ownerKey)
      e = t && t !== de
      localStorage.setItem(ownerKey, de)
    } catch {}
  }
  if ((clearTimeout(statebe), stateN.state !== `running` && stateN.resume().catch(() => {}), e)) {
    let e = stateN.currentTime
    stateF.gain.cancelScheduledValues(e)
    stateF.gain.setValueAtTime(0, e)
    stateF.gain.setValueAtTime(0, e + 0.055)
    stateF.gain.linearRampToValueAtTime(0.73, e + 0.255)
  } else De(stateF, 0.73, 0.2)
  xe || ((xe = !0), Ae(`audio/gestos-lyria.mp3`).then(He), Ae(`audio/teclas-red.mp3`).then(Ge))
  je()
}
function soundEnabled() {
  return fe
}
function soundVolume() {
  return me
}
function setVolume(e) {
  if (!Number.isFinite(e)) return
  let t = Math.max(0, Math.min(100, Math.round(e)))
  t !== me &&
    ((me = t),
    stateP && De(stateP, me / 100, 0.035),
    typeof window < `u` && window.dispatchEvent(new Event(`bacochina-audio`)))
}
function prepareSound() {
  if (fe && !document.hidden)
    try {
      if (!stateN && !Oe()) return
      resumeSound()
    } catch {}
}
function setSound(e) {
  fe = !!e
  try {
    localStorage.setItem(soundKey, fe ? `on` : `off`)
  } catch {}
  fe ? prepareSound() : Me()
  typeof window < `u` && window.dispatchEvent(new Event(`bacochina-audio`))
  return fe
}
typeof window < `u` &&
  window.addEventListener(`storage`, (e) => {
    if (e.key === ownerKey || e.key === soundKey || e.key === null)
      try {
        e.key === ownerKey
          ? localStorage.getItem(ownerKey) !== de && Me()
          : ((fe = localStorage.getItem(soundKey) === `on`),
            fe || Me(),
            window.dispatchEvent(new Event(`bacochina-audio`)))
      } catch {}
  })
var ze = (e) => (e === `night` || e === `day` ? `front` : e)
function setMusicScene(e) {
  if (pe === e) return
  let t = we()
  stateL && stateL.owner !== ze(e) && (stateL.name !== `close` || e) && Ye()
  statece && statece.owner !== ze(e) && (statece = null)
  pe = e
  statehe && De(statehe, Te(), 0.44)
  t !== we() && je()
}
var Ve = {
  tap: [0.03, 0.51, 0.137],
  close: [0.65, 0.63, 0.17],
  enter: [1.39, 1.135, 0.128],
  jump: [2.63, 0.475, 0.092],
  collect: [3.21, 1.19, 0.135],
  order: [4.51, 0.825, 0.138],
  search: [5.45, 0.99, 0.123],
  night: [6.55, 1.175, 0.14],
  day: [7.83, 0.97, 0.13],
  finish: [8.91, 2.5, 0.174],
}
function He(e) {
  let t = statece
  statece = null
  !e ||
    e.duration < Ve.finish[0] + Ve.finish[1] ||
    ((statese = e), t && performance.now() - t.time < 240 && playCue(t.name, void 0, t.owner))
}
var Ue = 0
var We = []
function Ge(e) {
  if (!e?.numberOfChannels || e.duration < 1.068) return
  let t = e.getChannelData(0),
    n = e.sampleRate,
    r = Math.ceil(0.108 * n)
  for (let e = 0; e < 7; e++) {
    let i = Math.round(e * 0.16 * n),
      a = stateN.createBuffer(1, r, n)
    a.getChannelData(0).set(t.subarray(i, i + r))
    We[e] = a
  }
}
function Ke({ name: name, output: output, source: source }, r, i) {
  let a = Ue++ % 7,
    o = [0, 2, 1, 3, 1, 2, 3][a]
  if (i?.startsWith(`Key`)) {
    let e = i.slice(3)
    o = `QAZ`.includes(e) ? 0 : `WSXEDC`.includes(e) ? 1 : `IKOLP`.includes(e) ? 3 : 2
  }
  i?.startsWith(`Digit`) && (o = 3)
  i === `Space` && (o = 4)
  ;(i === `Enter` || i === `NumpadEnter`) && (o = 5)
  i === `Backspace` && (o = 6)
  source.buffer = We[o]
  source.playbackRate.value = 0.91 + (a % 4) * 0.011
  output.gain.value = (name === `desk` ? 0.072 : 0.235) * (0.9 + (a % 3) * 0.06)
  source.connect(output)
  source.start(r)
  return source.buffer.duration / source.playbackRate.value
}
var cacheqe = new Set()
function Je(e, t) {
  let n = stateN.currentTime
  e.end <= n ||
    ((e.end = Math.min(e.end, n + t)), De(e.output, 0, e.end - n), e.source.stop(e.at >= n ? n : e.end))
}
function Ye() {
  let e = stateN.currentTime
  for (let t of cacheqe) t.end <= e && cacheqe.delete(t)
  stateL &&=
    (stateL.end > e &&
      (Je(stateL, stateL.name === `finish` ? 0.26 : 0.15),
      cacheqe.add(stateL),
      stateL.outputBus !== stateve && De(statege, 1, 0.42)),
    null)
}
function cancelSceneCue(e) {
  statece?.owner === e && (statece = null)
  stateL?.owner === e && stateL.name !== `close` && Ye()
}
function Ze({ name: name, output: output, source: source }, r) {
  let [i, a, o] = Ve[name]
  source.buffer = statese
  output.gain.value = o
  source.connect(output)
  source.start(r, i, a)
  return a
}
function playCue(e, t, n) {
  let r = e === `desk`,
    i = r || e === `type`
  if (!Ce() || !stateN || (!i && !Object.hasOwn(Ve, e))) return
  let a = stateN.currentTime
  if (
    i &&
    (!document.hasFocus() ||
      (pe && pe !== `hero`) ||
      (r && (pe || stateL?.end > a)) ||
      document.activeElement?.matches(`input, textarea, select, [contenteditable=true]`))
  )
    return
  let o = i || e === `tap`,
    s = i ? 0.071 : o ? 0.13 : 0.19,
    c = n ?? (i ? `hero` : ze(pe))
  if (i && !We.length) return
  if (!i && !statese) {
    statece = {
      name: e,
      owner: c,
      time: performance.now(),
    }
    return
  }
  statece = null
  let l = c + `:` + e
  if (a - (cacheSe.get(l) ?? -1) < s) return
  if (stateL && stateL.owner === c && stateL.end > a) {
    let t = a - stateL.at
    if (
      (stateL.name === `finish` && e !== `close` && t < 0.94) ||
      ((o || e === `jump`) && t < 0.36 && [`order`, `search`, `collect`].includes(stateL.name))
    )
      return
  }
  cacheSe.set(l, a)
  Ye()
  let u = stateN.currentTime + 0.005,
    d = i ? stateve : state_e
  stateL = {
    name: e,
    owner: c,
    at: u,
    outputBus: d,
    output: Ee(d, 1),
    source: stateN.createBufferSource(),
  }
  let f = i ? Ke(stateL, u, t) : Ze(stateL, u)
  if (((stateL.end = u + f), i)) return
  let p = o ? 0.7 : e === `jump` ? 0.65 : e === `finish` ? 0.42 : 0.55,
    m = u + Math.max(0.11, f * 0.52)
  De(statege, p, 0.064)
  statege.gain.setValueAtTime(p, m)
  statege.gain.linearRampToValueAtTime(1, m + (o ? 0.36 : e === `finish` ? 0.92 : 0.58))
}
export {
  soundEnabled,
  soundVolume,
  setSound,
  playCue,
  setVolume,
  cancelSceneCue,
  setMusicScene,
  prepareSound,
}
