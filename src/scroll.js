import Lenis from 'lenis'
var wheelEvents = {
  addEventListener(e, t, n) {
    e === `wheel` && window.addEventListener(e, t, n)
  },
  removeEventListener(e, t, n) {
    e === `wheel` && window.removeEventListener(e, t, n)
  },
}
function watchScroll() {
  let e = matchMedia(`(any-pointer: fine) and (prefers-reduced-motion: no-preference)`),
    t
  function n() {
    t?.isSmooth && t.reset()
  }
  function r() {
    n()
    !e.matches ||
    document.hidden ||
    document.fullscreenElement ||
    document.documentElement.classList.contains(`in-game`)
      ? (t?.destroy(), (t = null))
      : (t ??= new Lenis({
          eventsTarget: wheelEvents,
          autoRaf: !0,
          smoothWheel: !0,
          syncTouch: !1,
          anchors: !1,
          stopInertiaOnNavigate: !0,
          prevent(e) {
            return e.matches(`.chat-log, .reply, dialog, input, select, textarea, [contenteditable]`)
              ? (n(), !0)
              : !1
          },
          virtualScroll({ event: event, deltaX: deltaX, deltaY: deltaY }) {
            if (
              !event.cancelable ||
              event.defaultPrevented ||
              event.ctrlKey ||
              event.metaKey ||
              event.altKey ||
              event.shiftKey ||
              Math.abs(deltaX) > Math.abs(deltaY)
            )
              return (n(), !1)
            let a = event.deltaMode === 0 ? Math.max(0, 1 - Math.abs(deltaY) / 64) : 0
            t.options.lerp = 0.13 + 0.155 * a
          },
        }))
  }
  let i = new AbortController(),
    a = {
      capture: !0,
      passive: !0,
      signal: i.signal,
    }
  for (let e of [`pointerdown`, `keydown`, `focusin`, `click`, `hashchange`, `popstate`, `pagehide`])
    window.addEventListener(e, n, a)
  window.addEventListener(`blur`, n, {
    signal: i.signal,
  })
  for (let e of [`visibilitychange`, `fullscreenchange`, `gamevisibility`])
    document.addEventListener(e, r, a)
  e.addEventListener(`change`, r)
  r()
  return () => {
    i.abort()
    e.removeEventListener(`change`, r)
    t?.destroy()
  }
}
export { watchScroll }
