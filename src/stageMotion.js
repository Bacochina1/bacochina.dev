var reducedMotion = globalThis.window?.matchMedia(`(prefers-reduced-motion: reduce)`)
function snapshot(e) {
  let t = document.createElement(`canvas`)
  t.width = e.width
  t.height = e.height
  let n = t.getContext(`2d`, {
    alpha: !1,
  })
  return n ? (n.drawImage(e, 0, 0), t) : null
}
function tapMotion(e) {
  if (reducedMotion.matches || document.hidden || !e.animate) return
  let t = snapshot(e)
  if (!t) return
  t.setAttribute(`aria-hidden`, `true`)
  e.after(t)
  let n = t.animate(
    [
      {
        opacity: 1,
      },
      {
        opacity: 0,
      },
    ],
    {
      duration: 170,
      easing: `ease-out`,
    },
  )
  n.onfinish = n.oncancel = () => t.remove()
}
function scrollMotion(e) {
  if (reducedMotion.matches || document.hidden || !Element.prototype.animate) return
  let t = snapshot(e)
  if (t)
    return {
      image: t,
      box: e.getBoundingClientRect(),
    }
}
function zoomStage(e, t, n, r) {
  let i = e.parentElement,
    a = n ? e.getBoundingClientRect() : t.box,
    o = n ? t.box : e.getBoundingClientRect()
  if (!o.width || !o.height || !a.width || !a.height) return
  let s = document.createElement(`div`)
  s.className = `stage-zoom`
  s.setAttribute(`aria-hidden`, `true`)
  s.append(t.image)
  let c = n ? 430 : 355,
    l = n ? `cubic-bezier(.25,.65,.25,1)` : `cubic-bezier(.32,0,.25,1)`,
    u = n ? `normal` : `reverse`,
    d = []
  function f(e, t, n = {}) {
    let r = e.animate(t, {
      duration: c,
      direction: u,
      easing: l,
      fill: `both`,
      ...n,
    })
    d.push(r)
    return r
  }
  let { width: p, height: m } = a,
    h = m - o.bottom,
    g = p - o.right,
    _ = i.classList.contains(`level`) ? (p < 820 ? 14 : 18) : 0,
    v = Math.max(p / o.width, m / o.height),
    y = Math.min(0, Math.max(p - o.width * v, p / 2 - o.width * v * r)),
    b = (m - o.height * v) * 0.68,
    x
  function S(e) {
    e.style.width = o.width + `px`
    e.style.height = o.height + `px`
    f(e, [
      {
        transform: `translate(${o.left}px, ${o.top}px) scale(1)`,
      },
      {
        transform: `translate(${y}px, ${b}px) scale(${v})`,
      },
    ])
  }
  if (n) {
    e.after(s)
    S(t.image)
    f(
      t.image,
      [
        {
          opacity: 1,
          offset: 0.42,
        },
        {
          opacity: 0,
          offset: 0.58,
        },
        {
          opacity: 0,
        },
      ],
      {
        easing: `linear`,
      },
    )
    for (let e of i.querySelectorAll(`:scope > :is(.goal,.mini-site,.joystick,.audio-button,.leave)`))
      f(
        e,
        [
          {
            opacity: 0,
            translate: `0 6px`,
          },
          {
            opacity: 1,
            translate: `0 0`,
          },
        ],
        {
          delay: 122,
          duration: 235,
        },
      )
  } else {
    document.body.append(s)
    x = new ResizeObserver(() => {
      x.disconnect()
      let n = snapshot(e)
      n && (s.prepend(n), S(n))
      f(
        t.image,
        [
          {
            opacity: 0,
          },
          {
            opacity: 0,
            offset: 0.56,
          },
          {
            opacity: 1,
            offset: 0.76,
          },
        ],
        {
          easing: `linear`,
        },
      )
    })
    x.observe(e)
  }
  function C() {
    x?.disconnect()
    s.remove()
    for (let e of d) e.cancel()
    d.length = 0
    document.removeEventListener(`visibilitychange`, C)
    reducedMotion.removeEventListener(`change`, C)
    window.removeEventListener(`scroll`, C)
  }
  let w = [
    {
      clipPath: `inset(${o.top}px ${g}px ${h}px ${o.left}px round ${_}px)`,
    },
    {
      clipPath: `inset(0px 0px 0px 0px round 0px)`,
    },
  ]
  n && f(e, w)
  let T = f(s, w)
  T.onfinish = C
  document.addEventListener(`visibilitychange`, C)
  reducedMotion.addEventListener(`change`, C)
  n ||
    window.addEventListener(`scroll`, C, {
      passive: !0,
    })
  return C
}
export { tapMotion, scrollMotion, zoomStage }
