import { pictures } from './assets.js'
import { activityFiles } from './portrait.js'
import { levelFrame, depth, coverHeight } from './depth.js'
import { syncLevelCamera, previewX } from './world.js'
import { shopFloor } from './shop.js'
import { drawPlayer } from './actor.js'
var plate = (e) => `art/covers/` + (e === `full` ? `shop` : e === `back` ? `lakeside` : e) + `-lit.webp`
async function previewArt(id, priority) {
  return {
    images: await pictures([plate(id), ...activityFiles(id)], priority),
  }
}
function paintPreview(ctx, assets, width, height, scene, reducedMotion) {
  let { id: o, p: s, time: c } = scene,
    l = assets.images[plate(o)],
    u = scene.immersive && (scene.frame ?? levelFrame(o, width, height, !0, scene.shop)),
    d = height
  if ((ctx.save(), u)) {
    let t = syncLevelCamera(scene, u, width, height, reducedMotion)
    ctx.translate(-t, u.top)
    width = u.w
    height = u.h
  } else scene.tracking = !1
  let { x: f, y: p } = depth(scene, reducedMotion),
    m = reducedMotion || u ? 0 : width < 500 ? 0.034 : 0.023
  if (
    (ctx.translate(-width * m * f, -height * m * p),
    ctx.drawImage(l, -width * m, -height * m, width * (1 + 2 * m), height * (1 + 2 * m)),
    u && o === `full` && !u.wide && scene.shop && shopFloor(ctx, l, width, height, d - u.top),
    !reducedMotion)
  ) {
    ctx.save()
    ctx.translate(-f * width * 0.048, -p * height * 0.065)
    let t = o === `full`
    ctx.fillStyle = t ? `#ffd57e` : `#fff8c7`
    for (let i = 0; i < 14; i++) {
      let a = (c * (0.079 + (i % 3) * 0.018) + i * 0.391) % 1,
        o = (t ? 0.75 + 0.11 * Math.cos(i) : (i * 0.3819) % 1) + 0.018 * Math.sin(i + c),
        s = t ? 0.46 - a * 0.4 : 0.77 - a * 0.69
      ctx.globalAlpha = 0.57 * Math.sin(Math.PI * a) ** 2
      ctx.beginPath()
      ctx.arc(width * o, height * s, height * (0.002 + (i % 3) * 0.0015), 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.restore()
  }
  u
    ? drawPlayer(ctx, assets, s, width * s.x, height * 0.8, height * u.actor, height, reducedMotion)
    : drawPlayer(
        ctx,
        assets,
        s,
        width * previewX,
        height * 0.8,
        height * coverHeight(o),
        height,
        reducedMotion,
        0,
        1,
      )
  ctx.restore()
}
export { paintPreview, previewArt }
