import React from 'react'
function Arrow({ angle: angle }) {
  return (
    <svg viewBox={`0 0 12 12`} shapeRendering={`crispEdges`} aria-hidden={`true`}>
      <path
        fill={`#fff0c0`}
        transform={`rotate(` + angle + ` 6 6)`}
        d={`M5 2h2v2h2v2h2v2H8V7H7V6H5v1H4v1H1V6h2V4h2Z`}
      />
    </svg>
  )
}
var labels = {
  pt: [
    `Experimentar`,
    `Arraste para andar. Para cima, pule. Para baixo, agache.`,
    `Use o controle para jogar`,
  ],
  en: [`Try it`, `Drag to walk. Up to jump, down to crouch.`, `Use the joystick to play`],
  es: [
    `Probar`,
    `Arrastra para caminar. Arriba para saltar, abajo para agacharte.`,
    `Usa el mando para jugar`,
  ],
}
function Joystick({ engine: engine, lang: lang, focus: focus }) {
  let r = (0, React.useRef)(null),
    i = (0, React.useRef)(null),
    a = (t) => {
      if (r.current !== t.pointerId) return
      t.preventDefault()
      let n = i.current,
        a = n.width * 0.345,
        o = (t.clientX - n.left - n.width / 2) / a,
        s = (t.clientY - n.top - n.height / 2) / a,
        c = Math.max(1, Math.hypot(o, s))
      t.currentTarget.style.setProperty(`--dx`, (o / c) * a + `px`)
      t.currentTarget.style.setProperty(`--dy`, (s / c) * a + `px`)
      engine.current.stick(o / c, s / c)
    },
    o = (t) => {
      t.pointerId === r.current &&
        ((r.current = null), t.currentTarget.removeAttribute(`style`), engine.current?.stick(0, 0))
    }
  return (
    <div
      role={`group`}
      aria-label={labels[lang][1]}
      className={`joystick`}
      onContextMenu={(e) => e.preventDefault()}
      onPointerDown={(e) => {
        r.current === null &&
          ((r.current = e.pointerId),
          (i.current = e.currentTarget.getBoundingClientRect()),
          e.currentTarget.setPointerCapture(e.pointerId),
          focus(),
          a(e))
      }}
      onPointerMove={a}
      onPointerUp={o}
      onPointerCancel={o}
      onLostPointerCapture={o}
    >
      {[0, 90, 180, 270].map((e) => (
        <Arrow angle={e} key={e} />
      ))}
      <i />
    </div>
  )
}
export { labels, Joystick }
