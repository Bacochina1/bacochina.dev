import { heroFiles, drawMeadow } from './hero.js'
import { bridgeFiles, drawBridge, bridgeWarmup, Ku } from './bridge.js'
import { worldFiles, drawWorld } from './world.js'
import { mobileQuery, textures, releaseWorld, meadowLayer, renderBudget } from './assets.js'
import { player, clamp, update, stickInput, jump } from './physics.js'
import { quest, missions, guide, advance, pickup, notify, sendReply, begin } from './quests.js'
import { drawPlayer, cutouts, stepActivity, prepareStride } from './actor.js'
import { paintPreview, previewArt } from './preview.js'
import { ml } from './pocket.js'
import { soundEnabled, playCue, cancelSceneCue } from './sound.js'
import { visit } from './meeting.js'
import { tapMotion } from './stageMotion.js'
import { shopFrame, levelFrame } from './depth.js'
import { checkAvailability } from './catalog.js'
var previewInterval = 1e3 / 60
function idleWork(e) {
  if (window.requestIdleCallback && window.cancelIdleCallback) {
    let t = window.requestIdleCallback(e, {
      timeout: 150,
    })
    return () => window.cancelIdleCallback(t)
  }
  let t = setTimeout(e, 50)
  return () => clearTimeout(t)
}
async function waitForImage(e) {
  await new Promise((t) => {
    let n = setTimeout(t, 350)
    Promise.allSettled([e.decode?.(), document.fonts?.ready]).then(() => {
      clearTimeout(n)
      t()
    })
  })
  await new Promise((e) => requestAnimationFrame(() => requestAnimationFrame(e)))
}
function engine(canvas, id, language, onUpdate, host) {
  let a = id === `hero`,
    o = id === `bridge`,
    s = !a && !o,
    c = a ? heroFiles : o ? bridgeFiles : worldFiles(id),
    l,
    u = !0,
    d = window.matchMedia(`(prefers-reduced-motion: reduce)`),
    f = window.matchMedia(mobileQuery),
    p = new Map(),
    m = 0,
    g = 0,
    v,
    y = !1,
    b = !1,
    x = !1,
    S = !0,
    C = !1,
    w = 0,
    T = 0,
    E = 0,
    D = 0,
    O = 0,
    k = 0,
    A = 0,
    j = 0,
    M = {
      id: id,
      files: c,
      lift: 0,
      intro: 0,
      lang: `pt`,
      p: player(o),
      count: 0,
      typing: 0,
      time: 0,
    },
    ne = [],
    ie = 0,
    ae = !1,
    oe = !1,
    se = 0,
    ce,
    le,
    ue,
    de,
    fe = !1,
    pe = a && !!document.querySelector(`body > picture.hero`),
    me = !1,
    N = 0,
    P = -1 / 0,
    F = 0
  function he() {
    P = performance.now()
  }
  pe &&
    window.addEventListener(`scroll`, he, {
      passive: !0,
    })
  function ge() {
    !s ||
      !ce ||
      v ||
      le ||
      y ||
      document.hidden ||
      (le = textures(c, `worlds`, C ? `high` : `low`)
        .then((e) => {
          y ||
            (!C && (f.matches || !b)
              ? releaseWorld(c)
              : (Object.assign(e.images, ce.images), (v = e), C && ((S = !0), Ae())))
        })
        .catch((e) => {
          C && !y && (console.error(`Scene:`, id, e), language(`error`))
        })
        .finally(() => {
          le = null
        }))
  }
  function _e() {
    clearTimeout(ue)
    C
      ? ge()
      : L && !f.matches && fe && s && x && !v && ce
        ? (ue = setTimeout(ge, 650))
        : s && !C && v && (!b || f.matches) && ((v = void 0), releaseWorld(c))
  }
  let ve = !1,
    ye = !1,
    I,
    L = !navigator.connection?.saveData,
    [, be, xe] = heroFiles,
    Se = () => (m / g <= (C ? 1 : 1.08) ? xe : be),
    Ce,
    we = !1
  function Te() {
    if (!a || !v || y || !b || document.hidden || we) return
    let e = Se()
    e !== Ce &&
      v.images[xe] === v.images[be] &&
      ((we = !0),
      meadowLayer(e)
        .then((t) => {
          y || ((v.images[e] = t), (S = !0), Ae())
        })
        .catch(() => {})
        .finally(() => {
          we = !1
        }))
  }
  function Ee() {
    de?.abort()
    M.p = player(o)
    M.q = quest(id)
    M.q.labels = ne
    M.q.active = C
    let [e, n] = missions[id].start
    Object.assign(M.p, {
      x: e,
      facing: n,
      activity: id,
    })
  }
  a || Ee()
  function De(e) {
    drawBridge(
      l,
      v.images,
      m,
      g,
      M.p.x,
      M.time,
      e,
      (t, n, r, i, a) => drawPlayer(l, v, M.p, t, n, r, g, e, i, 0, a),
      M.q,
    )
  }
  function Oe() {
    y ||
      document.hidden ||
      b ||
      !m ||
      !g ||
      C ||
      !S ||
      (u && Ne(), o ? De(d.matches) : paintPreview(l, ce, m, g, M, d.matches), (S = !1))
  }
  function ke() {
    let e = o ? [() => cutouts(v), ...bridgeWarmup(v.images)] : []
    e.push(Oe)
    function t() {
      if (
        ((I = null),
        !(
          y ||
          document.hidden ||
          b ||
          C ||
          !S ||
          document.documentElement.classList.contains(`in-game`)
        ) && (e.shift()(), e.length))
      ) {
        let e = requestAnimationFrame(() => {
          I = idleWork(t)
        })
        I = () => cancelAnimationFrame(e)
      }
    }
    I = idleWork(t)
  }
  function Ae() {
    ;(x || S || u) && !y && b && (v || ce) && !w && !document.hidden && (w = requestAnimationFrame(Me))
  }
  function je() {
    cancelAnimationFrame(w)
    T = se = w = 0
    p.clear()
    M.p.speed = M.p.held = 0
    ie = 0
    o && canvas.removeAttribute(`data-moving`)
    M.p.crouching = M.p.walkOnly = ae = !1
  }
  function Me(n) {
    if (((w = 0), y || !b || document.hidden || (!v && !ce) || !m || !g)) return
    if (pe) {
      if (!x && !C) return
      if (!C) {
        let e = n - F
        if (((F = n), (N = e > 0 && e < 34 ? N + 1 : 0), n - P < 135 || (N < 3 && n < 1600))) {
          Ae()
          return
        }
      }
      pe = !1
      window.removeEventListener(`scroll`, he)
    }
    if (x && T && n + 0.4 < se) {
      Ae()
      return
    }
    se = (T && n - se < previewInterval ? se : n) + previewInterval
    u && Ne()
    S = !1
    let c = T ? clamp((n - T) / 1e3, 0, 0.125) : 1 / 60,
      f = x ? Math.min(0.05, c) : 0
    T = n
    M.dt = f
    M.time += f
    let h = d.matches
    M.reduce = h
    M.immersive = C && oe
    let _ = (e, t, n) => (h || Math.abs(e - t) < 0.001 ? t : e + (t - e) * (1 - Math.exp(-n * f)))
    if (
      (o || (M.scrollLook = _(M.scrollLook || 0, h || oe ? 0 : k, 7)),
      s && ((M.lookX = _(M.lookX || 0, h ? 0 : D, 5)), (M.lookY = _(M.lookY || 0, h ? 0 : O, 5))),
      a)
    ) {
      A = _(A, h ? 0 : D, 6)
      j = _(j, h ? 0 : O, 6)
      E = _(E, +!!C, 8)
      M.intro = h || C ? 1 : Math.min(1, M.intro + f / 1.65)
      ;(!M.displayCount || h || M.lift < 0.055 || ml(M.displayCount) === ml(M.count)) &&
        (M.displayCount = M.count)
      let t = M.displayCount !== M.count,
        n = C && M.count && !t ? 0.95 + ((M.count - 1) % 3) * 0.025 : 0
      if (
        ((M.lift = _(M.lift, n, t ? 17 : 8)),
        (M.typing = Math.max(0, M.typing - f)),
        drawMeadow(l, v, m, g, M, E, A, j, M.time, C),
        (me ||= (canvas.setAttribute(`data-painted`, ``), !0)),
        x && M.seated?.keyDown && soundEnabled() && document.hasFocus())
      ) {
        let t = canvas.getBoundingClientRect(),
          n = Math.min(innerHeight, t.bottom) - Math.max(0, t.top),
          r = t.top + t.height * 0.69
        n > 0.6 * Math.min(innerHeight, t.height) && r > 0 && r < innerHeight && playCue(`desk`)
      }
    } else if (s && (!C || !v)) {
      x && ((M.p.clock += f), stepActivity(M.p, f, !0, h, id))
      M.onCard = !M.immersive
      paintPreview(l, ce, m, g, M, h)
    } else {
      let n = 0
      for (let e of p.values()) n += e
      M.q.reduce = h
      M.q.mobile = M.immersive
      M.p.pace = M.pace
      s && ((M.q.frame = M.frame), (M.q.wide = M.frame.wide))
      let a = Math.sign(n)
      ;(a || M.p.crouching) && ((M.q.pickup = null), (M.q.walking = !1))
      let c = x && !a ? guide(M.q, M.p) : 0
      if (x) {
        let e = M.p.crouching ? 0 : a || c
        if (
          (ie > 0
            ? (!h && !e && (e = 1), (M.p.walkOnly = !h), (ie = h ? 0 : Math.max(0, ie - f)))
            : o && !p.has(`stick`) && (M.p.walkOnly = !1),
          id === `full` && !M.q.completed)
        ) {
          let t = Math.max(0, M.p.speed) ** 2 / 9.8
          ;(M.q.met || (e > 0 && M.p.x >= 0.57 - t)) && (e = 0)
        }
        prepareStride(M.p, e)
        update(M.p, f, e)
      }
      x && C && id === `full` && visit(M.q, M.p, f, h) && (p.clear(), (M.p.crouching = !1), host?.())
      o && !C && !h && (M.q.time += f)
      x &&
        C &&
        advance(M.q, M.p, f, h) &&
        (onUpdate(M.q.count, [...M.q.hits], M.q.lastPiece, M.q.result),
        h && M.q.started && M.q.completed && (M.p.x = M.q.goals.at(-1)[0]))
      let u = C && M.q.started && !M.q.completed
      if (x) {
        let e =
          !u ||
          (id === `full` && M.q.count === 2 && !M.q.notify) ||
          (id === `back` && M.q.count === 2 && !M.q.sending)
        stepActivity(M.p, f, e, h, id)
      }
      o
        ? (!!M.p.speed !== canvas.hasAttribute(`data-moving`) &&
            canvas.toggleAttribute(`data-moving`, !!M.p.speed),
          De(h))
        : (M.onCard && x && !oe && !h && tapMotion(canvas), (M.onCard = !1), drawWorld(l, v, m, g, M, h))
    }
    x
      ? !h || (C && (p.size || M.p.jumpTime >= 0 || M.p.speed || M.q?.pickup != null))
        ? Ae()
        : (T = se = 0)
      : (T = 0)
  }
  function Ne() {
    u = !1
    let n = renderBudget(
        m,
        g,
        devicePixelRatio,
        a ? `hero` : o ? `bridge` : C ? `game` : `card`,
        f.matches,
      ),
      r = Math.round(m * n),
      i = Math.round(g * n)
    if (
      ((canvas.width !== r || canvas.height !== i) && ((canvas.width = r), (canvas.height = i)),
      (l ??= canvas.getContext(`2d`, {
        alpha: !1,
      })),
      l.setTransform(r / m, 0, 0, i / g, 0, 0),
      (l.imageSmoothingQuality = f.matches ? `low` : `medium`),
      id === `full`)
    ) {
      let t = oe && C && m <= g && canvas.parentElement.querySelector(`.order-chat`),
        n = t && getComputedStyle(t)
      M.shop = n && shopFrame(g, parseFloat(n.bottom), parseFloat(n.getPropertyValue(`--order-reserve`)))
    }
    s
      ? ((M.frame = levelFrame(id, m, g, C && oe, M.shop)), (M.pace = M.frame.pace))
      : o && (M.pace = 390 / Ku(m, g).playerHeight)
  }
  let Fe = new ResizeObserver(([e]) => {
    m = Math.round(e.contentRect.width)
    g = Math.round(e.contentRect.height)
    u = !0
    b && m && g && (v || Ie(), Te(), Ae())
  })
  Fe.observe(canvas)
  async function Ie() {
    if (!((s && ce) || v || ve || y || document.hidden || (a && (!m || !g)))) {
      ve = !0
      Be()
      language(`loading`)
      try {
        if (a && !C && !window.__BAC_ASSETS__) {
          let e = document.querySelector(`body > picture.hero img`)
          if ((e && (await waitForImage(e)), y || document.hidden || (!b && !C))) return
        }
        let e = a ? `hero` : o ? `bridge` : `worlds`,
          r = C ? `high` : b && !a ? `auto` : `low`
        Ce = a ? Se() : null
        let i = Ce === xe ? be : xe,
          l = a ? c.filter((e) => e !== i) : c
        s ? ((ce = await previewArt(id, r)), _e()) : (v = await textures(l, e, r))
        y || (a ? ((v.images[i] = v.images[Ce]), Te()) : b || ke(), Ae(), language(`loaded`))
      } catch (e) {
        y || (console.error(`Scene:`, id, e), language(`error`))
      } finally {
        ve = !1
      }
    }
  }
  let Le = new IntersectionObserver(
    ([e]) => {
      ye = e.isIntersecting
      Re()
    },
    {
      rootMargin: `180px 0px 540px`,
    },
  )
  function Re() {
    I?.()
    I = null
    !ye ||
      document.hidden ||
      document.documentElement.classList.contains(`in-game`) ||
      (I = idleWork(() => {
        I = null
        ye && !document.documentElement.classList.contains(`in-game`) && Ie()
      }))
  }
  function ze() {
    ;(id !== `ux` && scrollY < 24) ||
      (window.removeEventListener(`scroll`, ze), y || v || ve || Le.observe(canvas))
  }
  function Be() {
    I?.()
    I = null
    Le.disconnect()
    window.removeEventListener(`scroll`, ze)
  }
  L &&
    !a &&
    (window.addEventListener(`scroll`, ze, {
      passive: !0,
    }),
    ze())
  function Ve() {
    u = !0
    _e()
    Ae()
  }
  f.addEventListener(`change`, Ve)
  d.addEventListener(`change`, Ae)
  return {
    load() {
      ce && C ? (language(`loaded`), ge()) : Ie()
    },
    anticipate(e) {
      s && !C && fe !== e && ((fe = e), _e())
    },
    immerse(e) {
      oe !== e && (u = !0)
      oe = e
      Ae()
    },
    stick(e, n) {
      if (!C || a || (id === `full` && M.q.met && !M.q.completed)) return
      ie = 0
      let { crouch: r, dir: i, walkOnly: o, jump: s } = stickInput(e, n)
      M.p.walkOnly = o
      M.p.crouching = r
      i ? p.set(`stick`, i) : p.delete(`stick`)
      s && !ae && (this.press(`stick-up`, 0), (ae = !0))
      n > -0.2 && (ae = !1)
      Ae()
    },
    rename(e, t) {
      S = !0
      M.lang = t
      ne = e
      M.q && (M.q.labels = e)
      Ae()
    },
    pickup(e) {
      if (!C || !s) return
      let t = e == null ? null : ((M.camera || 0) + e * m) / (M.levelWidth || m)
      pickup(M.q, M.p, t)
      Ae()
    },
    walk() {
      return !C || id !== `full` || M.q.met || M.q.walking ? !1 : ((M.q.walking = !0), Ae(), !0)
    },
    notifyDelivery() {
      return !C || !M.q || !notify(M.q) ? !1 : (Ae(), !0)
    },
    reply() {
      return !C || !M.q || !sendReply(M.q) ? !1 : (Ae(), !0)
    },
    submit() {
      if (C && M.q) {
        if (!begin(M.q)) return !1
        if (id === `back`) {
          let e = M.q,
            t = (de = new AbortController()),
            n = setTimeout(() => t.abort(), 1650)
          checkAvailability(t.signal)
            .then((t) => {
              y || e !== M.q || ((e.result = t), Ae())
            })
            .finally(() => clearTimeout(n))
        }
        Ae()
        return !0
      }
    },
    theme(e) {
      id === `front` && ((M.q.night = e), Ae())
    },
    visibility(e, n, r = !1) {
      let i = e && n
      ;(b !== e || x !== i) &&
        ((b = e),
        x && !i && ((fe = !1), (D = O = 0), je(), r || cancelSceneCue(id)),
        (x = i),
        s && _e(),
        b && (v || Ie(), Te(), Ae()))
    },
    activate(e, n) {
      e && !C && !a && n && (Ee(), onUpdate(0))
      C !== e && (o && e && !d.matches && (ie = 1.35), (S = !0), s && (u = !0))
      C = e
      s && _e()
      C && !v && Ie()
      Te()
      a || (M.q.active = e)
      e ||
        (je(),
        (M.p = Object.assign(player(o), {
          x: M.p.x,
          facing: M.p.facing,
          activity: id,
          ...(s && {
            clock: M.p.clock,
            activityTime: M.p.activityTime,
          }),
        })),
        (D = O = M.typing = 0),
        a
          ? (x || (E = A = j = 0), (M.count = M.lift = M.displayCount = 0), onUpdate(0))
          : M.q.completed &&
            ((M.q.elapsed = Math.max(5, M.q.elapsed)), M.q.ages.fill(5), (M.q.first = 5)))
      Ae()
    },
    scrollLook(e) {
      k = e
    },
    pointer(e, t) {
      x && !d.matches && ((D = e), (O = t), Ae())
    },
    type(e) {
      C && ((M.typing = 0.49), M.count < 12 && onUpdate(++M.count, [], e), Ae())
    },
    reset() {
      a || (p.clear(), Ee())
      M.count = M.lift = M.displayCount = 0
      M.typing = 0
      onUpdate(0)
      Ae()
    },
    press(e, n) {
      !C ||
        (id === `full` && M.q.met && !M.q.completed) ||
        ((ie = 0), n === 0 ? (M.p.jumpTime < 0 && playCue(`jump`), jump(M.p)) : p.set(e, n), Ae())
    },
    release(e) {
      p.delete(e)
      Ae()
    },
    dispose() {
      y = !0
      de?.abort()
      je()
      pe && window.removeEventListener(`scroll`, he)
      clearTimeout(ue)
      Fe.disconnect()
      Be()
      f.removeEventListener(`change`, Ve)
      d.removeEventListener(`change`, Ae)
    },
  }
}
export { engine }
