import { clamp } from './physics.js'

const W = 1774
const H = 887
const tau = Math.PI * 2
function ease(value) {
  const u = clamp(value, 0, 1)
  return u * u * (3 - 2 * u)
}

function light(c, x, y, radius, opacity, color = '#ffe682') {
  const glow = c.createRadialGradient(x, y, 0, x, y, radius)
  glow.addColorStop(0, color)
  glow.addColorStop(1, color + '00')
  c.fillStyle = glow
  c.globalAlpha = opacity
  c.fillRect(x - radius, y - radius, radius * 2, radius * 2)
}

// Make a narrow strip of extra scenery underneath each window bar once.
// The stone sill, ivy, sleeping kitten and all of the wood stay with the floor.
const vistas = new WeakMap()
const bars = [[617, 626], [681, 697], [763, 771], [829, 857], [917, 926], [995, 1009], [1050, 1058]]
const rows = [[205, 282], [291, 375], [384, 476], [485, 543]]
function vista(art) {
  if (vistas.has(art)) return vistas.get(art)
  const layer = document.createElement('canvas')
  layer.width = 482
  layer.height = 342
  const ctx = layer.getContext('2d')
  ctx.drawImage(art, 597, 203, 482, 342, 0, 0, 482, 342)
  const panes = new Path2D()
  for (let i = 0; i < bars.length; i++) {
    const [left, right] = bars[i]
    const half = Math.floor((right - left) / 2)
    ctx.drawImage(art, left - 5, 203, 5, 342, left - 597, 0, half, 342)
    ctx.drawImage(art, right, 203, 5, 342, left + half - 597, 0, right - left - half, 342)
    if (i > 0)
      for (const [top, bottom] of rows) {
        const x = bars[i - 1][1]
        panes.rect(x, top, left - x, bottom - top)
      }
  }
  const result = { layer, panes }
  vistas.set(art, result)
  return result
}

function lake(c, art, drift, t) {
  const { layer, panes } = vista(art)
  c.save()
  c.clip(panes)
  c.translate(drift, 0)
  c.drawImage(layer, 597, 203)
  c.fillStyle = '#fffde3'
  for (let i = 0; i < 16; i++) {
    const twinkle = Math.sin(t * 1.7 + i * 4.2) ** 4
    c.globalAlpha = 0.82 * twinkle
    c.fillRect(852 + ((i * 71) % 188), 467 + ((i * 37) % 67), 2 + 8 * twinkle, 1.6)
  }
  c.globalAlpha = 0.73
  c.strokeStyle = '#715849'
  c.lineWidth = 2.4
  for (let i = 0; i < 3; i++) {
    const x = 579 + ((t * 39 + i * 27) % 790)
    const y = 237 - i * 9 + 5 * Math.cos(1.5 * t + i)
    const tip = 5 * Math.sin(5.5 * t + i)
    c.beginPath()
    c.moveTo(x - 10, y + tip)
    c.quadraticCurveTo(x - 4, y - 3, x, y + 3)
    c.quadraticCurveTo(x + 4, y - 3, x + 10, y + tip)
    c.stroke()
  }
  c.restore()
}

export function drawLibrary(c, images, w, h, q, lang, view) {
  const art = images['art/worlds/reading-far.webp']
  c.drawImage(art, 0, 0, w, h)
  const t = q.reduce ? 0 : q.time
  c.save()
  c.scale(w / W, h / H)
  if (!q.reduce && Math.abs(q.center - 0.47) < q.view / 2 + 0.14) {
    const drift = clamp((view.track * W * 0.04) / w - view.x * 4, -17, 17)
    lake(c, art, drift, t)
  }
  c.globalCompositeOperation = 'screen'
  for (const x of [355, 1156, 1694]) {
    light(c, x, 162, 98, 0.38 + 0.09 * Math.sin(t * 1.8 + x))
  }
  light(c, 407, 440, 81, 0.46 + 0.09 * Math.cos(t * 1.34))
  light(c, 337, 469, 62, q.completed ? 0.76 : 0.33 + 0.1 * Math.cos(t * 2.8), '#64f9ed')
  if (!q.reduce) {
    c.fillStyle = '#fffad0'
    for (let i = 0; i < 38; i++) {
      const u = (t * (0.064 + (i % 4) * 0.015) + i * 0.618) % 1
      const x = 167 + ((i * 239) % 1420) + 14 * Math.sin(u * 6 + i) - view.x * 8
      const y = 682 - u * 480 + 24 * Math.cos(i)
      const r = 1 + (i % 3)
      c.globalAlpha = 0.78 * Math.sin(u * Math.PI) ** 2
      c.fillRect(x - r, y - 1, r * 2, 2)
      c.fillRect(x - 1, y - r, 2, r * 2)
    }
  }
  c.restore()
}

export function libraryPetals(c, w, h, t, view) {
  c.save()
  for (let i = 0; i < 9; i++) {
    const u = (t * (0.07 + (i % 3) * 0.013) + i * 0.419) % 1
    const x = w * (0.08 + ((i * 0.38) % 0.84) + 0.055 * Math.sin(9 * u + i) - view.x * 0.012)
      - view.track * 0.13
    const y = h * (0.014 + u * 0.85 - view.y * 0.015)
    const r = h * (0.0045 + (i % 3) * 0.002)
    c.globalAlpha = Math.sin(Math.PI * u) * 0.78
    c.fillStyle = ['#ffe98e', '#cddd5a', '#ffb8a2'][i % 3]
    c.beginPath()
    c.ellipse(x, y, r, r * (0.1 + 0.45 * Math.abs(Math.cos(12 * u))), 11 * u + i, 0, tau)
    c.fill()
  }
  c.restore()
}

// Hand-drawn pixel tiles share the game's ivory paper, green ink and brass.
const inks = {
  k: '#102b26', b: '#96501e', o: '#df8729', y: '#ffcb50', l: '#fff1a3', w: '#fffde4',
  d: '#123947', t: '#106072', a: '#159392', f: '#59d9bf', r: '#ed5439', g: '#21864b',
  m: '#bfff9a', s: '#dca872',
}
const sprites = new Map()
function tile(c, rows, x, y, width) {
  if (width < 0.5) return
  let sprite = sprites.get(rows)
  if (!sprite) {
    sprite = document.createElement('canvas')
    sprite.width = rows[0].length
    sprite.height = rows.length
    const brush = sprite.getContext('2d')
    rows.forEach((line, v) => {
      for (let u = 0; u < line.length; u++) {
        if (line[u] === '.') continue
        brush.fillStyle = inks[line[u]]
        brush.fillRect(u, v, 1, 1)
      }
    })
    sprites.set(rows, sprite)
  }
  const height = width * sprite.height / sprite.width
  c.drawImage(sprite, x - width / 2, y - height / 2, width, height)
}
const volume = [
  '..kkkkkkkkkkkkkkkkkk..',
  '.kaffffffffffffffffak.',
  'kattaaaaaaaaaaaaaaatk.',
  'ktytdttyyyyyyyyyyytdk.',
  'ktytdtyyttttttttyytdk.',
  'kattdtyttttttttttytdk.',
  'kattdtytttlltttttytdk.',
  'kattdtyttllyttwttytdk.',
  'kattdtytllqttwlwtytdk.',
  'kattdtytlyttttwttytdk.',
  'kattdtytlytttttttytdk.',
  'kattdtytlyyttttttytdk.',
  'kattdtytlyyyttttlytdk.',
  'kattdtyttlyyyyyyl ytdk.',
  'kattdtytttlyyyylttytdk.',
  'kattdtyttttttttttytdk.',
  'ktytdtyyttttttttyytdk.',
  'ktytdttyyyyyyyyyyytdk.',
  'katttttttttttttttttdk.',
  'kdkkkkkkkkkkkkkkkkkkk.',
  'kkswwwwwwwwwwwwwwwwk..',
  'kkslllllllllrrrllllk..',
  '.kasssssssssrrrssssak.',
  '..kkkkkkkkkkrrrkkkkkk.',
  '............r.r.......',
]
const check = [
  '...kkkkkkkkk...', '..kmmmmmmmmmk..', '.kmggggggggggk.', 'kmggggggggggggk',
  'kmgggggggggwwgk', 'kmggggggggwwwgk', 'kmgggggggwwwggk', 'kmggwgggwwwgggk',
  'kmggwwgwwwggggk', 'kmgggwwwwgggggk', 'kmggggwwggggggk', 'kgggggggggggggk',
  '.kgggggggggggk.', '..kgggggggggk..', '...kkkkkkkkk...',
]
const lens = [
  '...kkkkkkk.......', '..kllllllok......', '.klyyyyyyyok.....', 'klykdddddkook....',
  'klydfwwwffdyk....', 'klydfwfffadyk....', 'klydffffaadyk....', 'klydffaaaadyk....',
  'koydaaaaatdyk....', 'kooykddddkyok....', '.koyyyyyyyokk....', '..koooooookyyk...',
  '...kkkkkkkkylok..', '...........kylok.', '............kyyok', '.............kook',
  '..............kk.',
]
const mail = [
  '.kkkkkkkkkkkkkkkkkk.', 'kwwwwwwwwwwwwwwwwwwk', 'kbyllllllllllllllybk',
  'kwbbyllllllllllybbwk', 'kwwwbbyllllllybbwwwk', 'kwwwwwbbrrrrbbwwwwwk',
  'kwwwwwwroyyrrwwwwwwk', 'kwwwwwbrorrorbwwwwwk', 'kwwwbbwwrrrrwwbbwwwk',
  'kwbbwwwwwwwwwwwwbbwk', 'kbyyyyyyyyyyyyyyyybk', 'kssssssssssssssssssk',
  '.kkkkkkkkkkkkkkkkkk.',
]

function glints(c, x, y, r, u) {
  if (u <= 0 || u >= 1) return
  const size = Math.sin(u * Math.PI) * r * 0.092
  for (let i = 0; i < 6; i++) {
    const a = (i * tau) / 6 + 0.52
    const dx = x + Math.cos(a) * r * (0.5 + 0.4 * u)
    const dy = y + Math.sin(a) * r * (0.59 + 0.4 * u)
    c.fillStyle = i % 2 ? '#fff5bd' : '#ffce5e'
    c.fillRect(dx - size, dy - size / 3, size * 2, size * 2 / 3)
    c.fillRect(dx - size / 3, dy - size, size * 2 / 3, size * 2)
  }
}

export function drawBook(c, w, h, q, p, camera, screenW) {
  if (!q.active) return
  const t = q.reduce ? 0 : q.time
  const size = Math.min(h * 0.152, screenW * 0.28)
  const shelfX = w * 0.775
  const laptopX = w * 0.19
  const laptopY = h * 0.53
  // Let the book settle back onto the shelf as the reply takes its place.
  const departure = !q.sending ? 0 : q.completed ? 1 : ease((q.goals[0][0] - p.x - 0.012) / 0.087)
  c.save()
  c.imageSmoothingEnabled = false
  if (shelfX > camera - size && shelfX < camera + screenW + size) {
    const found = q.count >= 2 && q.result?.copies !== 0
    const lift = q.count ? (1 - departure) * (q.reduce ? 1 : ease(q.ages[0] * 2.4)) : 0
    const seal = found ? (1 - departure) * (q.reduce ? 1 : ease(q.ages[1] * 4.2)) : 0
    const scale = size * (0.91 * lift + 0.09 * seal)
    const y = h * 0.606 - scale * 0.56 - lift * h * 0.051
    light(c, shelfX, y, Math.max(scale, size * 0.5), 0.18 + 0.3 * lift + 0.11 * Math.sin(t * 3))
    c.globalAlpha = 1
    if (q.count < 2 || found) tile(c, volume, shelfX, y, scale)
    if (q.count === 1) {
      const u = q.ages[0]
      const x = shelfX + (0.14 + 0.32 * Math.sin(u * 5)) * scale
      tile(c, lens, x, y + scale * (0.18 + 0.18 * Math.cos(u * 5)), scale * 0.66 * ease(u * 5))
    }
    if (found) {
      tile(c, check, shelfX + scale * 0.33, y - scale * 0.42, scale * 0.44 * seal)
      if (!q.reduce && !q.sending) glints(c, shelfX, y, scale, q.ages[1] * 1.4)
    }
  }
  if (!q.started) {
    tile(c, mail, laptopX, laptopY, size * 0.44)
  } else if (q.sending) {
    const u = ease(q.handoff)
    const portrait = q.mobile && !q.wide
    const fromX = p.x * w + size * (portrait ? 0.69 : 1.05)
    const fromY = h * 0.51 + size * 0.048 * Math.sin(t * 4.2)
    const pathX = v => fromX + (laptopX - fromX) * v
    const pathY = v => fromY + (laptopY - fromY) * v - h * (portrait ? 0.135 : 0.207) * Math.sin(v * Math.PI)
    const arrive = ease((u - 0.8) * 5)
    if (!q.reduce && u > 0 && u < 1) {
      c.fillStyle = '#fff3b7'
      for (let i = 1; i <= 3; i++) {
        const v = u - i * 0.083
        const r = size * (0.056 - 0.012 * i) * Math.sin(u * Math.PI)
        if (v > 0) c.fillRect(pathX(v) - r, pathY(v) - r, r * 2, r * 2)
      }
    }
    tile(c, mail, pathX(u), pathY(u), size * (0.74 - u * 0.33) * (1 - arrive) * departure)
    tile(c, check, laptopX, laptopY, size * 0.52 * arrive)
    if (q.completed && !q.reduce) glints(c, laptopX, laptopY, size * 0.73, q.elapsed * 1.4)
  }
  c.restore()
}
