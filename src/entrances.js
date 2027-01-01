import { gsap } from 'gsap'
var { clamp: ps } = gsap.utils
var ms = gsap.parseEase(`sine.inOut`)
function hs(e, t, n, r = 1 / 0) {
  if (n <= 0 || t <= 0) return 1
  let i = n - e,
    a = Math.min(375, n * 0.42, 93 + t * 0.66, i + r)
  return i >= a ? 1 : ms(ps(0, 1, i / a))
}
function gs(e, t, n, r = 0) {
  if (n <= 0) return 1
  let i = ps(0, 1, (Math.abs(e - n / 2) - Math.max(r, Math.min(t * 0.19, n * 0.19))) / (n * 0.43))
  return 1 - i * i * (3 - 2 * i)
}
var _s = `#worlds > .section-heading,#worlds > .story-intro,.worlds-grid .caption,.worlds-grid .game-unit,#automation,#about .section-heading,#about .about-copy,.stage.bridge,#contact .contact-main,#contact .bottom`
function vs(e) {
  let t = e.matches(`.caption`),
    n = e.matches(`.game-unit`),
    r = e.matches(`.bridge`),
    i = e.id === `automation`,
    a = t ? [...e.querySelectorAll(`h3, p, .build-steps li`)] : r ? [e] : [...e.children],
    o = gsap.timeline({
      paused: !0,
    }),
    s = [0, 0.08, 0.16, 0.22, 0.28],
    c = n ? () => ps(17, 36, innerWidth * 0.033) : t ? 20 : i ? 26 : 16
  r ||
    (t ? a : [a]).forEach((e, n) => {
      let r = s[n] || 0
      o.fromTo(
        e,
        {
          y: c,
          ...(t && {
            opacity: 0,
          }),
        },
        {
          y: 0,
          ...(t && {
            opacity: 1,
          }),
          duration: 1 - r,
          ease: `none`,
          force3D: `auto`,
        },
        r,
      )
    })
  let l = gsap.quickSetter(t ? e : a, `opacity`),
    u = n ? 0.28 : t ? 0.19 : i ? 0.18 : 0.13,
    d,
    f,
    p
  return {
    resize() {
      n && innerWidth !== p && ((p = innerWidth), (d = void 0), o.invalidate())
    },
    render(e, n) {
      d !== e && !r && o.progress(e)
      d = e
      let i = (t ? 1 : e) * (1 - u * (1 - n))
      f !== i && l(i)
      f = i
    },
    clear() {
      o.revert()
      for (let n of t ? [e] : a) n.style.removeProperty(`opacity`)
    },
  }
}
function ys(e, t) {
  let n = new Map()
  for (let r of e.querySelectorAll(_s))
    n.set(r, {
      node: r,
      parent: r.closest(`article, #automation, #about`),
      animation: t ? vs(r) : null,
    })
  function r(e) {
    for (let t of n.values()) {
      let n = t.node.getBoundingClientRect()
      t.offset = n.top + e
      t.height = n.height
      t.animation?.resize()
    }
  }
  function i(e, r, i) {
    for (let a of n.values()) {
      a.top = a.offset - e
      t && (a.value = hs(a.top, a.height, r, i))
    }
  }
  function a(e) {
    if (t) for (let t of n.values()) t.animation.render(t.value, e.get(t.parent) ?? 1)
  }
  function o() {
    for (let e of n.values()) e.animation?.clear()
  }
  return {
    tracks: n,
    layout: r,
    measure: i,
    paint: a,
    clear: o,
  }
}
function watchEntrances(root, selected) {
  let n = ys(root, selected),
    r = new Map(),
    i = document.documentElement,
    a = Array.from(
      root.querySelectorAll(`#home, .worlds-grid article, #automation, #about, .stage.bridge, #contact`),
    ).map((e) => ({
      node: e,
      caption: n.tracks.get(e.querySelector(`.caption`)),
      artwork: n.tracks.get(e.querySelector(`.game-unit`)),
      stage: e.matches(`.stage`) ? e : e.querySelector(`.stage`),
    })),
    o = null,
    s = 0,
    c = !0,
    l = 0
  function u() {
    let e = window.scrollY
    n.layout(e)
    for (let t of a) {
      if (t.artwork || n.tracks.has(t.node)) continue
      let r = t.node.getBoundingClientRect()
      t.offset = e + r.top
      t.height = r.height
    }
    l = i.scrollHeight
    c = !1
  }
  function d(e) {
    if (o === e) return
    let t = o
    o = e
    for (let n of [t, e]) {
      if (!n) continue
      let t = n === e
      n.node.toggleAttribute(`data-motion-focus`, t)
      n.artwork && n.node.toggleAttribute(`data-center`, t)
      n.stage?.dispatchEvent(new Event(`stagefocus`))
    }
  }
  function f() {
    if (((s = 0), document.hidden)) return d(null)
    let o = i.classList.contains(`in-game`) && root.querySelector(`.immersive .stage.is-active`)
    if (o) return d(a.find((e) => e.stage === o))
    c && u()
    let f = scrollY + (window.visualViewport?.offsetTop || 0),
      p = window.visualViewport?.height || innerHeight,
      m = Math.max(0, l - f - p)
    n.measure(f, p, m)
    let h = a.map(
        ({
          node: node,
          stage: stage,
          caption: caption,
          artwork: artwork,
          offset: offset,
          height: height,
        }) => {
          let s = n.tracks.get(node),
            c = artwork ? Math.min(artwork.top, caption.top) : (s?.top ?? offset - f),
            l = artwork
              ? Math.max(artwork.top + artwork.height, caption.top + caption.height) - c
              : (s?.height ?? height)
          return {
            top: c,
            height: l,
            span: artwork ? (l - Math.min(artwork.height, caption.height)) / 2 : 0,
            engaged:
              stage?.classList.contains(`is-active`) ||
              (node.id === `automation` && node.contains(document.activeElement)),
          }
        },
      ),
      g = visibleSection(h, p),
      _ = h[0]
    a[0].node.toggleAttribute(`data-in-view`, _.top < p && _.top + _.height > 0)
    a.forEach(({ node: node, artwork: artwork }, i) => {
      if (!artwork && node.id !== `automation` && node.id !== `about`) return
      let a = h[i]
      selected && r.set(node, gs(a.top + a.height / 2, a.height, p, a.span))
    })
    n.paint(r)
    let v = a[g]
    if (v?.stage && selected && (v.artwork || g === 0)) {
      let e = v.artwork || h[0],
        t = v.artwork ? (p - 2 * e.top - e.height) / p : -e.top / p,
        n = Math.max(-1, Math.min(1, t))
      v.stage.dispatchEvent(
        new CustomEvent(`stagelook`, {
          detail: n,
        }),
      )
    }
    d(v || null)
  }
  function p() {
    !s && !document.hidden && (s = requestAnimationFrame(f))
  }
  function m() {
    c = !0
    p()
  }
  function h() {
    c = !0
    i.toggleAttribute(`data-suspended`, document.hidden)
    cancelAnimationFrame(s)
    f()
  }
  let g = window.innerWidth
  function _() {
    window.innerWidth === g ? p() : ((g = window.innerWidth), m())
  }
  let v = new ResizeObserver(m)
  v.observe(document.body)
  for (let e of n.tracks.keys()) v.observe(e)
  for (let { node: e } of a) v.observe(e)
  let y = [
    [window, `scroll`, p],
    [window, `resize`, _],
    [window.visualViewport, `resize`, p],
    [window.visualViewport, `scroll`, p],
    [document, `visibilitychange`, h],
    [document, `gamevisibility`, m],
    [document, `focusin`, p],
    [document, `focusout`, p],
    [document, `pointerdown`, p],
  ]
  for (let [e, t, n] of y)
    e?.addEventListener(t, n, {
      passive: !0,
      capture: t === `pointerdown`,
    })
  h()
  root.setAttribute(`data-entrances-ready`, ``)
  return () => {
    root.removeAttribute(`data-entrances-ready`)
    for (let [e, t, n] of y) e?.removeEventListener(t, n, t === `pointerdown`)
    n.clear()
    v.disconnect()
    cancelAnimationFrame(s)
    d(null)
    i.removeAttribute(`data-suspended`)
  }
}
function visibleSection(e, t) {
  let n = -1,
    r = 1 / 0
  if (t <= 0) return n
  for (let [i, { top: a, height: o, engaged: s }] of e.entries()) {
    let e = Math.min(t, a + o) - Math.max(0, a)
    if (e <= 0 || o <= 0) continue
    if (s && e >= Math.min(t, o) * 0.5) return i
    if (e < Math.min(t, o) * 0.12) continue
    let c = Math.abs(a + o / 2 - t / 2)
    c < r && ((n = i), (r = c))
  }
  return n
}
export { watchEntrances }
