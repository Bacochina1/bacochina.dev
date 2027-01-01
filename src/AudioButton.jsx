import { soundEnabled, soundVolume, setSound, playCue, setVolume } from './sound.js'
import React from 'react'
var labels = {
  pt: [`Ativar música e efeitos`, `Desativar música e efeitos`, `Volume`, `Fechar controle de volume`],
  en: [`Turn music and effects on`, `Turn music and effects off`, `Volume`, `Close volume control`],
  es: [
    `Activar música y efectos`,
    `Desactivar música y efectos`,
    `Volumen`,
    `Cerrar control de volumen`,
  ],
}
function subscribe(e) {
  window.addEventListener(`bacochina-audio`, e)
  return () => window.removeEventListener(`bacochina-audio`, e)
}
function AudioButton({ lang: lang, returnTo: returnTo }) {
  let n = (0, React.useSyncExternalStore)(subscribe, soundEnabled, () => !1),
    r = (0, React.useSyncExternalStore)(subscribe, soundVolume, soundVolume),
    [i, a] = (0, React.useState)(!1),
    o = (0, React.useRef)(null),
    s = (0, React.useRef)(null),
    c = (0, React.useRef)(null),
    l = (0, React.useRef)(!1),
    u = (0, React.useRef)(),
    f = (0, React.useId)(),
    p = labels[lang],
    m = p[+n]
  ;(0, React.useEffect)(() => {
    if (!i) return
    let e = (e) => {
      !o.current?.contains(e.target) && !s.current?.contains(e.target) && a(!1)
    }
    document.addEventListener(`pointerdown`, e)
    document.addEventListener(`focusin`, e)
    return () => {
      clearTimeout(u.current)
      document.removeEventListener(`pointerdown`, e)
      document.removeEventListener(`focusin`, e)
    }
  }, [i])
  function h() {
    ;(o.current === document.activeElement || s.current?.contains(document.activeElement)) &&
      (returnTo?.current ?? document.querySelector(`.stage.is-active > .scene-hit`) ?? o.current)?.focus(
        {
          preventScroll: !0,
        },
      )
    a(!1)
  }
  function g(e) {
    e.pointerType === `mouse` && (clearTimeout(u.current), a(!0))
  }
  function _(e) {
    i &&
      e.pointerType === `mouse` &&
      !e.buttons &&
      (u.current = setTimeout(() => {
        !s.current?.querySelector(`:focus-visible`) && !o.current?.matches(`:focus-visible`) && h()
      }, 300))
  }
  function v(e) {
    i && e.key === `Escape`
      ? (e.preventDefault(), e.stopPropagation(), h())
      : e.target === o.current &&
        (e.key === `ArrowDown` || e.key === `ArrowUp`) &&
        (e.preventDefault(),
        a(!0),
        requestAnimationFrame(() =>
          c.current?.focus({
            preventScroll: !0,
          }),
        ))
  }
  function y(e) {
    e.detail && l.current
      ? ((l.current = !1), a(!0))
      : setSound(!soundEnabled())
        ? (playCue(`tap`), a(!0))
        : h()
  }
  return (
    <>
      <button
        ref={o}
        type={`button`}
        className={`audio-button`}
        aria-label={m}
        title={m}
        aria-pressed={n}
        aria-expanded={i}
        aria-controls={i ? f : void 0}
        onPointerEnter={g}
        onPointerLeave={_}
        onPointerDown={(e) => {
          l.current = e.pointerType === `touch` && n && !i
        }}
        onFocus={(e) => {
          e.target.matches(`:focus-visible`) && a(!0)
        }}
        onKeyDown={v}
        onClick={y}
      >
        <svg
          width={`25`}
          height={`25`}
          viewBox={`0 0 24 24`}
          shapeRendering={`crispEdges`}
          aria-hidden={`true`}
        >
          <path fill={`currentColor`} d={`M2 9H6V7H8V5H10V3H12V21H10V19H8V17H6V15H2Z`} />
          <path fill={`#fff3b5`} d={`M3 10H6V11H3ZM7 9H9V7H10V9H9V10H7Z`} />
          {n ? (
            <path
              fill={`currentColor`}
              d={`M14 8H16V10H18V14H16V16H14V14H16V10H14ZM17 5H19V7H21V9H23V15H21V17H19V19H17V17H19V15H21V9H19V7H17Z`}
            />
          ) : (
            <path
              fill={`#af4423`}
              d={`M14 7h2v2h-2ZM16 9h2v2h-2ZM18 11h2v2h-2ZM20 13h2v2h-2ZM22 15h2v2h-2ZM22 7h2v2h-2ZM20 9h2v2h-2ZM16 13h2v2h-2ZM14 15h2v2h-2Z`}
            />
          )}
        </svg>
      </button>
      {i && (
        <div
          className={`audio-panel`}
          ref={s}
          id={f}
          role={`group`}
          aria-label={p[2]}
          onPointerEnter={g}
          onPointerLeave={_}
          onKeyDown={v}
        >
          <label htmlFor={f + `-range`}>
            {p[2]}
            {` `}
            <span aria-hidden={`true`}>
              {r}
              {`%`}
            </span>
          </label>
          <input
            ref={c}
            id={f + `-range`}
            type={`range`}
            min={`0`}
            max={`100`}
            value={r}
            aria-valuetext={r + `%`}
            style={{
              '--volume': r + `%`,
            }}
            onChange={(e) => setVolume(e.target.valueAsNumber)}
          />
          <button type={`button`} aria-label={p[3]} onClick={h}>
            <svg
              width={`14`}
              height={`14`}
              viewBox={`0 0 7 7`}
              shapeRendering={`crispEdges`}
              aria-hidden={`true`}
            >
              <path
                fill={`currentColor`}
                d={`M0 0h2v2H0zm5 0h2v2H5zM2 2h3v3H2zM0 5h2v2H0zm5 0h2v2H5z`}
              />
            </svg>
          </button>
        </div>
      )}
    </>
  )
}
export { AudioButton }
