import React, { useEffect, useRef, useState } from 'react'
import { GameIcon } from './GameIcon.jsx'
import './reward.css'

const praise = { pt: 'Você conseguiu!', en: 'You did it!', es: '¡Lo lograste!' }
const paper = ['#ffca41', '#ff7256', '#78f2cd', '#fff2ad', '#8ed8ff', '#ff9ab6']
const duration = 2250

// Two fans of paper on the same transparent layer. A strong initial impulse
// gives way to a slower flutter. No React state or layout reads in the loop.
function celebrate(canvas) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const scale = Math.min(1, 1024 / Math.max(canvas.clientWidth, canvas.clientHeight))
  const w = (canvas.width = Math.round(scale * canvas.clientWidth))
  const h = (canvas.height = Math.round(scale * canvas.clientHeight))
  const px = Math.max(1, Math.min(w, h) / 174)
  const pieces = Array.from({ length: Math.min(94, 32 + w / 12) }, (_, i) => ({
    left: i % 2 === 0,
    delay: Math.random() * 0.14 + (i % 4 < 2 ? 0 : 0.2),
    height: 0.38 + 0.53 * Math.random(),
    range: 0.13 + 0.59 * Math.random(),
    apex: 0.34 + 0.2 * Math.random(),
    spin: 8 + 10 * Math.random(),
    size: Math.round(px * (0.7 + Math.random() * 0.65)),
    color: paper[Math.floor(Math.random() * paper.length)],
    star: i % 5 === 0,
  }))
  const start = performance.now()
  let frame
  function draw(now) {
    ctx.clearRect(0, 0, w, h)
    for (const p of pieces) {
      const age = (now - start) / 1000 - p.delay
      if (age <= 0) continue
      const descent = Math.max(0, age - p.apex)
      const rise = Math.max(0, 1 - age / p.apex)
      const wave = Math.sin(p.spin * age)
      const x = Math.round(w * (p.range * (1 - Math.exp(-age * 2.5)) + 0.017 * wave))
      const y = Math.round(h * (0.84 - p.height * (1 - rise * rise) + 0.76 * descent ** 1.55))
      if (y > h || descent > 1.18) continue
      ctx.globalAlpha = Math.min(1, (1.18 - descent) * 3.6)
      const cx = p.left ? x : w - x
      const r = p.size
      if (p.star) {
        const arm = Math.round(r * (2.5 + wave))
        ctx.fillStyle = '#ffca41'
        ctx.fillRect(cx - arm, y - r, 2 * arm, 2 * r)
        ctx.fillRect(cx - r, y - arm, 2 * r, 2 * arm)
        ctx.fillStyle = '#fffde6'
        ctx.fillRect(cx - r, y - r, 2 * r, 2 * r)
      } else {
        const width = Math.round(r * (1 + 2 * Math.abs(wave)))
        ctx.fillStyle = '#582f37a0'
        ctx.fillRect(cx, y + r, width, 4 * r)
        ctx.fillStyle = p.color
        ctx.fillRect(cx, y, width, 4 * r)
        ctx.fillStyle = '#fff9d7aa'
        ctx.fillRect(cx, y, width, r)
      }
    }
    if (now - start < duration) frame = requestAnimationFrame(draw)
  }
  frame = requestAnimationFrame(draw)
  return () => cancelAnimationFrame(frame)
}

export function Reward({ id, lang }) {
  const layer = useRef(null)
  const [done, setDone] = useState(false)
  useEffect(() => {
    if (done) return
    const stage = layer.current.closest('.stage')
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const end = () => setDone(true)
    const check = () => {
      if (!stage?.closest('[data-motion-focus]')) end()
    }
    const stop = !motion.matches && !document.hidden && celebrate(layer.current)
    const timer = setTimeout(end, duration)
    stage?.addEventListener('stagefocus', check)
    motion.addEventListener('change', end)
    document.addEventListener('visibilitychange', end)
    return () => {
      if (stop) stop()
      clearTimeout(timer)
      stage?.removeEventListener('stagefocus', check)
      motion.removeEventListener('change', end)
      document.removeEventListener('visibilitychange', end)
    }
  }, [done])
  if (done) return null
  return (
    <div className={'reward reward-' + id} aria-hidden="true">
      <canvas ref={layer} />
      {id !== 'hero' && (
        <div className="reward-ribbon">
          <GameIcon name="star" size={32} />
          {praise[lang]}
        </div>
      )}
    </div>
  )
}
