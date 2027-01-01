var qt = `#102f28`
var Jt = `#fffef1`
var Yt = `#ffe8b5`
var Xt = `#dc9346`
function Zt(e, t, n) {
  let r = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 16 16" shape-rendering="crispEdges">${n.map(([e, t]) => `<path fill="${e}" d="${t}"/>`).join(``)}</svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(r)}") ${e} ${t}`
}
function Qt(e) {
  return Zt(1, 1, [
    [qt, `M0 0h2v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1H7v1h1v2h1v1H7v1H6v-1H5v-2H4v-2H3v1H2v1H1v1H0z`],
    [e ? `#ffca63` : Jt, `M1 1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1H6v2h1v2H6v-1H5v-2H4V9H3v1H2v1H1z`],
    [e ? `#e37f31` : Yt, `M2 4h1v1h1v1h1v1h1v1h2v1H5v1H4V9H3v1H2z`],
    [Xt, `M3 8h5v1H3zM5 10h1v2H5zM6 12h1v1H6z`],
  ])
}
function $t(e) {
  return Zt(11, e ? 5 : 1, [
    [qt, e ? `M5 2h2v1h1v6H4V3h1z` : `M5 0h2v1h1v8H4V1h1z`],
    [qt, `M7 4h3v1h2v1h2v1h1v4h-1v1h-1v4H4v-4H3v-1H2v-1H1V9H0V7h3v1h1v1h3z`],
    [
      e ? `#ffca63` : Yt,
      `M5 7h2v2h1V5h1v4h1V6h1v3h1V7h1v1h1v3h-1v1h-1v1H5v-1H4v-1H3v-1H2V9H1V8h2v1h1v1h1z`,
    ],
    [e ? `#ffca63` : Jt, e ? `M5 3h2v5H5z` : `M5 1h2v7H5z`],
    [Jt, `M1 8h2v1H1zM8 5h1v2H8zM10 6h1v2h-1zM12 7h1v1h-1z`],
    [Xt, `M5 12h7v1H5zM12 11h1v1h-1zM13 9h1v2h-1z`],
    [`#75b68c`, `M5 14h7v1H5z`],
    [Jt, `M10 14h1v1h-1z`],
  ])
}
function en(e) {
  return Zt(16, 16, [
    [
      qt,
      `M4.5 2H7.5V2.5H8.5V2H11.5V4H9.5V4.5H9V11.5H9.5V12H11.5V14H8.5V13.5H7.5V14H4.5V12H6.5V11.5H7V4.5H6.5V4H4.5Z`,
    ],
    [
      e ? `#ffca63` : Jt,
      `M5 2.5H7V3H9V2.5H11V3.5H9V4H8.5V12H9V12.5H11V13.5H9V13H7V13.5H5V12.5H7V12H7.5V4H7V3.5H5Z`,
    ],
    [e ? `#e37f31` : Xt, `M5 12.5H7V13.5H5ZM9 12.5H11V13.5H9Z`],
  ])
}
function tn() {
  return Zt(16, 16, [
    [qt, `M2 1h12v3h-1v2h-1v1h-2v2h2v1h1v2h1v3H2v-3h1v-2h1V9h2V7H4V6H3V4H2z`],
    [Yt, `M3 2h10v1H3zM3 13h10v1H3z`],
    [Jt, `M4 4h8v1h-1v1H9v1H7V6H5V5H4zM7 8h2v2h2v1h1v1H4v-1h1v-1h2z`],
    [Xt, `M5 4h6v1H9v1H7V5H5zM7 10h2v1h2v1H5v-1h2z`],
  ])
}
function watchCursors() {
  let e = document.documentElement,
    t = matchMedia(`(hover: hover) and (pointer: fine) and (forced-colors: none)`),
    n = matchMedia(`(prefers-reduced-motion: reduce)`),
    r = document.createElement(`i`)
  r.className = `cursor-glint`
  r.setAttribute(`aria-hidden`, `true`)
  let i,
    a = () => {
      i?.cancel()
      r.remove()
    }
  function o(e) {
    if (n.matches) return a()
    e.pointerType === `mouse` &&
      e.button === 0 &&
      e.isPrimary &&
      !e.target.closest(
        `input,textarea,select,[contenteditable],[role="textbox"],:disabled,[aria-disabled="true"],p,h1,h2,h3,.reply,.instructions,.build-steps,.bottom > span,.chat-top > span`,
      ) &&
      (a(),
      (r.style.left = e.clientX + `px`),
      (r.style.top = e.clientY + `px`),
      (e.target.closest?.(`dialog[open]`) || document.fullscreenElement || document.body).append(r),
      (i = r.animate(
        [
          {
            transform: `scale(.6)`,
            opacity: 0.7,
          },
          {
            transform: `scale(1)`,
            opacity: 1,
            offset: 0.28,
          },
          {
            transform: `translateY(-5px) scale(1.32)`,
            opacity: 0,
          },
        ],
        {
          duration: 310,
          easing: `ease-out`,
        },
      )),
      (i.onfinish = a))
  }
  function s() {
    document.removeEventListener(`pointerdown`, o, !0)
    e.classList.remove(`pixel-cursors`)
    for (let t of [`arrow`, `arrow-down`, `hand`, `hand-down`, `text`, `text-down`, `wait`])
      e.style.removeProperty(`--bac-` + t)
    a()
  }
  function c() {
    if (!t.matches) return s()
    e.style.setProperty(`--bac-arrow`, Qt(!1))
    e.style.setProperty(`--bac-arrow-down`, Qt(!0))
    e.style.setProperty(`--bac-hand`, $t(!1))
    e.style.setProperty(`--bac-hand-down`, $t(!0))
    e.style.setProperty(`--bac-text`, en(!1))
    e.style.setProperty(`--bac-text-down`, en(!0))
    e.style.setProperty(`--bac-wait`, tn())
    e.classList.add(`pixel-cursors`)
    document.addEventListener(`pointerdown`, o, {
      capture: !0,
      passive: !0,
    })
  }
  c()
  t.addEventListener(`change`, c)
  n.addEventListener(`change`, a)
  return () => {
    t.removeEventListener(`change`, c)
    n.removeEventListener(`change`, a)
    s()
  }
}
export { watchCursors }
