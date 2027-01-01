import { sketch, atlas, atelier, markers, sprite } from './items.js'
import { streetFiles, drawStreet, streetLight, streetActorLight } from './street.js'
import { drawLibrary, drawBook, libraryPetals } from './library.js'
import { drawShop, shopFloor, shopLight, shopPetals } from './shop.js'
import { activityFiles } from './portrait.js'
import { clamp } from './physics.js'
import { stationX, visitX } from './meeting.js'
import { cameraTarget, levelFrame, depth } from './depth.js'
import { streetReady, drawStreetLayer, sitePieces } from './canvasSite.js'
import { drawBreeze } from './breeze.js'
import { trail } from './trail.js'
import { drawPlayer } from './actor.js'
import { drawCourier } from './courier.js'
var previewX = 0.2
var sets = {
  ux: [`ux-far`, `ux-mid`, `ux-near`],
  front: [`front-far`, `front-mid`, `front-near`],
  back: [`lakeside-far`],
  full: [`shop-far`],
}
var extras = {
  ux: [sketch, atlas],
  front: streetFiles,
}
var effects = {
  ux: atelier,
  front: drawStreet,
  back: drawLibrary,
  full: drawShop,
}
var worldFiles = (e) => [
  ...sets[e].map((e) => `art/worlds/` + e + `.webp`),
  ...(extras[e] || []),
  ...activityFiles(e),
]
function syncLevelCamera(scene, frame, screenWidth, screenHeight, reducedMotion) {
  let { p: a, id: o, q: s, immersive: c } = scene,
    { w: l, wide: u } = frame,
    d = c && !u,
    f = d && o === `full`,
    p = clamp((a.x - 0.31) / 0.23, 0, 1) * clamp((0.83 - a.x) / 0.12, 0, 1),
    m =
      u && (o === `full` || o === `ux`)
        ? -screenWidth * 0.092
        : f
          ? clamp(
              (stationX - visitX) * l - screenWidth * (s.notify ? 0.135 : 0.235),
              0,
              screenWidth * 0.31,
            ) * p
          : d && o === `back`
            ? Math.min(screenWidth * 0.18, l * 0.05) * (2 * clamp((a.x - 0.32) / 0.3, 0, 1) - 1)
            : 0,
    h = cameraTarget(frame, screenWidth, a.x, c, m, reducedMotion),
    g =
      !reducedMotion && scene.lastW === screenWidth && scene.lastH === screenHeight && scene.tracking
        ? scene.camera + (h - scene.camera) * (1 - Math.exp(-14 * scene.dt))
        : h
  scene.lastW = screenWidth
  scene.lastH = screenHeight
  scene.tracking = s.active
  scene.camera = g
  scene.levelWidth = l
  return g
}
function drawWorld(ctx, assets, screenWidth, screenHeight, scene, reducedMotion) {
  let { p: o, id: s, q: c } = scene,
    l = scene.immersive,
    u = scene.frame ?? levelFrame(s, screenWidth, screenHeight, l, scene.shop),
    { w: d, h: f, top: p, actor: m, lift: h } = u
  c.wide = u.wide
  let g = s === `full` && l && !c.wide && scene.shop,
    _ = depth(scene, reducedMotion),
    v = syncLevelCamera(scene, u, screenWidth, screenHeight, reducedMotion)
  ctx.save()
  ctx.translate(-v, p)
  let [y, b, x] = scene.files,
    S = assets.images[y],
    C = reducedMotion ? 0 : v - (d - screenWidth) / 2,
    w = reducedMotion ? 0 : (o.x - 0.5) * 2
  _.travel = w
  let T = s === `full` || s === `back`,
    E = T ? 0 : d * 0.014,
    D = d + 2 * E,
    O = T ? 0 : -E + 0.19 * C - _.x * E
  _.track = C
  c.center = (v + screenWidth / 2 - O) / D
  c.view = screenWidth / D
  _.left = c.center - c.view / 2
  _.right = c.center + c.view / 2
  ctx.save()
  ctx.translate(O, 0)
  let k = s === `front` && streetReady(c)
  s === `front`
    ? drawStreetLayer(ctx, S, D, f, c, _, k)
    : s !== `back` && (s !== `ux` || !c.active || c.count) && ctx.drawImage(S, 0, 0, D, f)
  g && shopFloor(ctx, S, d, f, screenHeight - p)
  effects[s](ctx, assets.images, D, f, c, scene.lang, _)
  k && !reducedMotion && drawBreeze(ctx, assets.images, D, f, c, _)
  ctx.restore()
  T || ctx.drawImage(assets.images[b], 0, 0, d, f)
  s === `front` && streetLight(ctx, d, f, c, v / d, (v + screenWidth) / d)
  trail(ctx, c, o, d, f, v, screenWidth)
  s === `ux` && markers(ctx, assets.images, d, f, c, v, screenWidth)
  s === `front` && sitePieces(ctx, d, f, c, v, screenWidth)
  let A = f * m,
    j =
      s === `full`
        ? shopLight(o.x, A, d)
        : s === `front`
          ? streetActorLight(o.x, A, d, c.twilight)
          : null
  if (
    (drawPlayer(ctx, assets, o, d * o.x, f * 0.8, A, f, reducedMotion, 0, 0, j, f * h), s === `full`)
  ) {
    scene.poster || drawCourier(ctx, d, f, c, o, d * o.x, A, reducedMotion, scene.time, v, screenWidth)
    !scene.poster && !reducedMotion && shopPetals(ctx, d, f, scene.time, _, w)
  } else if (s === `back`) {
    scene.poster || drawBook(ctx, d, f, c, o, v, screenWidth)
    !scene.poster && !reducedMotion && libraryPetals(ctx, d, f, scene.time, _)
  } else {
    let n = d * 0.12
    ctx.drawImage(assets.images[x], -n - C * 0.2 - _.x * d * 0.024, -_.y * f * 0.021, d + 2 * n, f)
  }
  if ((ctx.restore(), l && !c.completed && s === `ux`))
    for (let i of [-1, 1]) {
      let a = c.goals.findIndex(([e], t) => {
        if (c.hits[t]) return !1
        let r = e * d - v
        return i === -1 ? r < 0 : r > screenWidth
      })
      if (a < 0) continue
      let o = i === -1 ? 26 : screenWidth - 26,
        s = screenHeight * 0.43
      ctx.save()
      ctx.translate(o, s)
      ctx.fillStyle = `#12281ee3`
      ctx.beginPath()
      ctx.arc(0, 0, 19, 0, Math.PI * 2)
      ctx.fill()
      let l = c.goals[a][2]
      sprite(ctx, assets.images, l, 0, 0, 31)
      ctx.beginPath()
      ctx.moveTo(i * 16, -7)
      ctx.lineTo(i * 24, 0)
      ctx.lineTo(i * 16, 7)
      ctx.fill()
      ctx.restore()
    }
}
export { syncLevelCamera, previewX, worldFiles, drawWorld }
