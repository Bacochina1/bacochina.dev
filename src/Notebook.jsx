import { journey } from './journey.js'
import { GameIcon } from './GameIcon.jsx'
import { worldFiles } from './world.js'
import { pictures } from './assets.js'
import { drawStreet, streetLight } from './street.js'
import React from 'react'
var icons = {
  ux: [`type`, `size`, `palette`],
  front: [`photo`, `type`, `link`],
  back: [`ticket`, `search`, `book`],
  full: [`bot`, `ticket`, `workflow`],
}
var labels = {
  pt: {
    front: [`Imagem`, `Texto`, `Link`],
    code: {
      front: [`imagem`, `texto`, `link`],
    },
    steps: `Etapas`,
  },
  en: {
    front: [`Image`, `Text`, `Link`],
    code: {
      front: [`image`, `text`, `link`],
    },
    steps: `Steps`,
  },
  es: {
    front: [`Imagen`, `Texto`, `Enlace`],
    code: {
      front: [`imagen`, `texto`, `enlace`],
    },
    steps: `Pasos`,
  },
}
function Steps({ id: id, lang: lang }) {
  let n = labels[lang],
    r = journey[lang],
    i = {
      ux: r.designSteps,
      front: n.front,
      back: r.steps,
      full: r.fullSteps,
    }[id]
  return (
    <ol className={`build-steps`} aria-label={n.steps}>
      {i.map((t, n) => (
        <li key={t}>
          <GameIcon name={icons[id][n]} size={25} />
          {t}
        </li>
      ))}
    </ol>
  )
}
function SiteControls({ t: e, lang: lang, night: night, toggleLight: toggleLight }) {
  let i = React.useRef(null),
    a = React.useRef(null)
  React.useEffect(() => {
    let e = worldFiles(`front`),
      [n, r, o] = e,
      s = !1
    pictures(e).then((e) => {
      if (!s)
        for (let s of [i.current, a.current]) {
          let { width: i, height: c } = s,
            l = s.getContext(`2d`),
            u = {
              active: !0,
              reduce: !0,
              count: 3,
              hits: [!0, !0, !0],
              twilight: Number(s === a.current),
              time: 0,
            }
          l.drawImage(e[n], 0, 0, i, c)
          drawStreet(l, e, i, c, u, lang)
          l.drawImage(e[r], 0, 0, i, c)
          streetLight(l, i, c, u)
          l.drawImage(e[o], 0, 0, i, c)
        }
    })
    return () => {
      s = !0
    }
  }, [lang])
  return (
    <div className={`built-page built-front` + (night ? ` at-night` : ``)}>
      <div className={`page-title`}>
        <svg viewBox={`0 0 12 15`} shapeRendering={`crispEdges`} aria-hidden={`true`}>
          <path fill={`#ef7753`} d={`M3 0h6v1h2v2h1v6h-2v2H8v2H7v2H5v-2H4v-2H2V9H0V3h1V1h2Z`} />
          <path fill={`#fffbd5`} d={`M3 1h5v1H3zm1 3h4v4H4z`} />
        </svg>
        {e.title}
      </div>
      <button
        type={`button`}
        className={`preview-content`}
        onClick={toggleLight}
        aria-label={e.title + ` · ` + (night ? e.day : e.night)}
      >
        <canvas ref={i} width={`400`} height={`225`} />
        <canvas ref={a} width={`400`} height={`225`} />
        <span className={`preview-link`}>
          <GameIcon name={night ? `sun` : `moon`} size={16} />
          {night ? e.day : e.night}
        </span>
      </button>
    </div>
  )
}
function Notebook({
  id: id,
  lang: lang,
  t: n,
  phase: phase,
  night: night,
  finished: finished,
  hits: hits,
  lastPiece: lastPiece,
  toggleLight: toggleLight,
}) {
  let l = labels[lang],
    u = [n.title.toLowerCase().replace(` `, `-`) + `.jpg`, n.title, n.night].map((e) => `"` + e + `"`),
    [f, p] = React.useState(!1)
  React.useEffect(() => {
    if (!finished) return
    if (matchMedia(`(prefers-reduced-motion: reduce)`).matches) {
      p(!0)
      return
    }
    let e = setTimeout(() => p(!0), 700)
    return () => clearTimeout(e)
  }, [finished])
  let m = lastPiece + 1,
    h = hits.filter(Boolean).length,
    g = n[id][m].replace(/…$/, ``)
  return (
    <div className={`demo-laptop laptop-` + id} data-step={phase} aria-hidden={!(finished && f)}>
      <div className={`display-frame`}>
        {finished && f ? (
          <SiteControls lang={lang} t={n} night={night} toggleLight={toggleLight} />
        ) : (
          <div className={`source-view`}>
            <div className={`source-title`}>
              <b>{`</>`}</b>
              <span>{g}</span>
              <small>
                {h}
                {`/3`}
              </small>
            </div>
            <ol>
              {l.code[id].map((e, t) => (
                <li className={t === m - 1 ? `writing` : ``} key={e}>
                  {hits[t] && (
                    <code
                      style={{
                        '--letters': e.length + u[t].length + 2,
                      }}
                    >
                      <i>{e}</i>
                      {`(`}
                      <b>{u[t]}</b>
                      {`)`}
                    </code>
                  )}
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
      <div className={`laptop-base`} />
    </div>
  )
}
export { Notebook, Steps }
