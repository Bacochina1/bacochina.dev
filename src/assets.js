var assetVariants = {
  covers: [`ux-lit`, `front-lit`, `lakeside-lit`, `shop-lit`],
  worlds: [
    `ux-far`,
    `ux-mid`,
    `ux-near`,
    `front-far`,
    `front-mid`,
    `front-near`,
    `lakeside-far`,
    `shop-far`,
  ],
  street: [`twilight`],
  items: [`sketch`],
  hero: [`far`, `mid`, `near`, `mobile`],
}
var mobileArt = Object.create(null)
var mobileThumbs = Object.create(null)
for (let [e, t] of Object.entries(assetVariants))
  for (let n of t) {
    let t = e === `hero` ? `hero-` + n : n,
      r = `art/` + e + `/` + n + `.webp`
    mobileArt[r] = `art/mobile/` + t + `.webp`
    e === `worlds` && n.endsWith(`-far`) && (mobileThumbs[r] = `art/mobile/thumb-` + t + `.webp`)
  }
var mobileQuery = `(max-width:690px), (any-pointer:coarse), (max-width:950px) and (max-height:510px)`
var renderBudgets = {
  card: [1.6, 28e4],
  game: [1.35, 6e5],
  bridge: [1.25, 52e4],
  hero: [1.5, 7e5],
}
function renderBudget(width, height, pixelRatio, mode, limit) {
  let a = Math.min(pixelRatio || 1, 2, (mode === `card` ? 1280 : mode === `hero` ? 2048 : 2640) / width)
  if (!limit) return a
  let [o, s] = renderBudgets[mode]
  return Math.min(a, o, Math.max(1, Math.sqrt(s / (width * height))))
}
var resourceCache = new Map()
var url = (path) => {
  let t = globalThis.window?.__BAC_ASSETS__?.[path]
  if (t) return t
  let n = path.startsWith(`art/sprites/`) || path.startsWith(`rigs/`)
  return `./` + path + (n ? `?v=matheus-passada-06` : ``)
}
var stateb
function x(e, t = mobileArt) {
  return window.__BAC_ASSETS__ || !t[e]
    ? e
    : ((stateb ??= window.matchMedia?.(mobileQuery)), stateb?.matches ? t[e] : e)
}
var mobileUrl = (path, thumb = !1) => url(x(path, thumb ? mobileThumbs : mobileArt))
var stateC
function w() {
  return (stateC ??= new Promise((e) => {
    let t = () => {
      document.hidden || (document.removeEventListener(`visibilitychange`, t), (stateC = null), e())
    }
    document.addEventListener(`visibilitychange`, t)
  }))
}
function T(e, t, n = url(e)) {
  return new Promise((r, i) => {
    let a = new Image()
    a.decoding = `async`
    a.fetchPriority = t
    a.onload = async () => {
      try {
        document.hidden && (await w())
        a.decode && (await a.decode())
        r(a)
      } catch (e) {
        i(e)
      }
    }
    a.onerror = () => i(Error(e))
    a.src = n
  })
}
var E =
  /^(?:art\/(?:hero\/(?:far|mid|near|mobile)|items\/(?:objects|sketch)|(?:mobile|worlds|street|bridge|covers|sprites)\/[^/]+)|rigs\/hero)\.webp$/
async function D(e, t, n) {
  document.hidden && (await w())
  try {
    return await createImageBitmap(e)
  } catch {
    let r = URL.createObjectURL(e)
    try {
      return await T(t, n, r)
    } finally {
      URL.revokeObjectURL(r)
    }
  }
}
async function O(e, t) {
  if (window.__BAC_ASSETS__ || typeof createImageBitmap != `function` || !E.test(e)) return T(e, t)
  let n = await fetch(url(e), {
    priority: t,
  })
  if (!n.ok) throw Error(e)
  return D(await n.blob(), e, t)
}
async function k(e, t) {
  if ((document.hidden && (await w()), e.endsWith(`.json`))) {
    let n = await fetch(url(e), {
      priority: t,
    })
    if (!n.ok) throw Error(e)
    return n.json()
  }
  let n = x(e)
  return n === e ? O(e, t) : O(n, t).catch(() => O(e, t))
}
function A(e, t = `auto`) {
  if (!resourceCache.has(e)) {
    let n = k(e, t)
    resourceCache.set(e, n)
    n.catch(() => {
      resourceCache.get(e) === n && resourceCache.delete(e)
    })
  }
  return resourceCache.get(e)
}
var j = /^art\/(?:worlds\/|street\/|items\/sketch\.webp$)/
function releaseWorld(e) {
  for (let t of e) {
    if (!j.test(t)) continue
    let e = resourceCache.get(t)
    e &&
      (resourceCache.delete(t),
      e.then(
        (e) => e.close?.(),
        () => {},
      ))
  }
}
var meadowLayer = (e) => A(e, `high`)
function M(e, t) {
  if (e === `art/hero/poster.webp`) {
    let n = `art/hero/poster-sm.webp`
    if (!window.__BAC_ASSETS__ || window.__BAC_ASSETS__[n]) return A(n, t).catch(() => A(e, t))
  }
  return A(e, t)
}
async function pictures(e, t) {
  return Object.fromEntries(await Promise.all(e.map(async (e) => [e, await M(e, t)])))
}
async function textures(e, t, n = `auto`) {
  let r = pictures(e, n)
  if (t !== `hero`) {
    let [e, t] = await Promise.all([r, A(`art/sprites/runner.webp`, n)])
    return {
      images: e,
      texture: t,
    }
  }
  let i = A(`art/sprites/sprites.json`, n).then(async (e) => {
      let r = e[t],
        i = `art/sprites/` + r.file
      return {
        meta: r,
        texture: window.__BAC_ASSETS__?.[i]
          ? await A(i, n)
          : await A(`rigs/` + r.file, n).catch(() => A(i, n)),
      }
    }),
    [a, o] = await Promise.all([r, i])
  return {
    images: a,
    ...o,
  }
}
export {
  url,
  renderBudgets,
  pictures,
  mobileQuery,
  textures,
  releaseWorld,
  meadowLayer,
  renderBudget,
  mobileUrl,
  stateb,
  mobileArt,
  mobileThumbs,
}

export const characterVersion = 'matheus-passada-06'
