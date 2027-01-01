import { GameIcon } from './GameIcon.jsx'
import React from 'react'
var labels = {
  pt: `Você conseguiu!`,
  en: `You did it!`,
  es: `¡Lo lograste!`,
}
var colors = [`#ffca41`, `#ff7256`, `#78f2cd`, `#fff2ad`, `#8ed8ff`, `#ff9ab6`]
var duration = 1680
function drawConfetti(e) {
  let t = e.getContext(`2d`)
  if (!t) return
  let n = Math.min(1, 720 / Math.max(e.clientWidth, e.clientHeight)),
    r = (e.width = Math.round(n * e.clientWidth)),
    i = (e.height = Math.round(n * e.clientHeight)),
    a = Math.max(1, Math.min(r, i) / 208),
    o = Array.from(
      {
        length: Math.min(32, 12 + Math.floor(r / 32)),
      },
      (e, t) => ({
        left: t % 2 == 0,
        delay: Math.random() * 0.16,
        height: 0.29 + 0.45 * Math.random(),
        range: 0.09 + 0.49 * Math.random(),
        apex: 0.32 + 0.16 * Math.random(),
        spin: 6 + 7 * Math.random(),
        size: Math.round(a * (0.7 + Math.random() * 0.65)),
        color: colors[Math.floor(Math.random() * colors.length)],
        star: t % 6 == 0,
      }),
    ),
    s = performance.now(),
    c
  function l(e) {
    t.clearRect(0, 0, r, i)
    let n = !1
    for (let a of o) {
      let o = (e - s) / 1e3 - a.delay
      if (o <= 0) {
        n = !0
        continue
      }
      let c = Math.max(0, o - a.apex)
      if (c >= 0.92) continue
      let l = Math.max(0, 1 - o / a.apex),
        u = Math.sin(a.spin * o),
        d = Math.round(r * (a.range * (1 - Math.exp(-o * 2.5)) + 0.017 * u)),
        f = Math.round(i * (0.84 - a.height * (1 - l * l) + 0.76 * c ** 1.55))
      if (f > i) continue
      n = !0
      t.globalAlpha = Math.min(0.93, (0.92 - c) * 2.3)
      let p = a.left ? d : r - d,
        m = a.size
      if (a.star) {
        let e = Math.round(m * (2.5 + u))
        t.fillStyle = `#ffca41`
        t.fillRect(p - e, f - m, 2 * e, 2 * m)
        t.fillRect(p - m, f - e, 2 * m, 2 * e)
        t.fillStyle = `#fffde6`
        t.fillRect(p - m, f - m, 2 * m, 2 * m)
      } else {
        let e = Math.round(m * (1 + 2 * Math.abs(u)))
        t.fillStyle = a.color
        t.fillRect(p, f, e, 4 * m)
      }
    }
    n && e - s < duration && (c = requestAnimationFrame(l))
  }
  c = requestAnimationFrame(l)
  return () => cancelAnimationFrame(c)
}
function Reward({ id: id, lang: lang }) {
  let n = (0, React.useRef)(null),
    [r, i] = (0, React.useState)(!1)
  ;(0, React.useEffect)(() => {
    if (r) return
    let e = n.current.closest(`.stage`),
      t = matchMedia(`(prefers-reduced-motion: reduce)`),
      a = () => i(!0),
      o = () => {
        e?.closest(`[data-motion-focus]`) || a()
      },
      s = !t.matches && !document.hidden && drawConfetti(n.current),
      c = setTimeout(a, duration)
    e?.addEventListener(`stagefocus`, o)
    t.addEventListener(`change`, a)
    document.addEventListener(`visibilitychange`, a)
    return () => {
      s && s()
      clearTimeout(c)
      e?.removeEventListener(`stagefocus`, o)
      t.removeEventListener(`change`, a)
      document.removeEventListener(`visibilitychange`, a)
    }
  }, [r])
  return r ? null : (
    <div className={`reward reward-` + id} aria-hidden={`true`}>
      <canvas ref={n} />
      {id !== `hero` && (
        <div className={`reward-ribbon`}>
          <GameIcon name={`star`} size={32} />
          {labels[lang]}
        </div>
      )}
    </div>
  )
}
export { Reward }
