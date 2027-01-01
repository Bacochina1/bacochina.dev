import { mobileUrl, url } from './assets.js'
import { GameIcon } from './GameIcon.jsx'
import { Reward } from './Reward.jsx'
import React from 'react'
var worldNames = [`ux`, `front`, `lakeside`, `shop`]
var labels = {
  pt: {
    close: `Fechar galeria`,
    prev: `Obra anterior`,
    next: `Próxima obra`,
    works: [
      [`Estufa em flor`, `Uma flor no cavalete, entre desenhos e trepadeiras.`],
      [`Rua da enseada`, `Uma rua de fachadas coloridas desce até o mar.`],
      [`Biblioteca do lago`, `A luz atravessa a janela em arco e ilumina as estantes de livros.`],
      [`Loja da enseada`, `Na loja de presentes, a tela do balcão mostra uma conversa ao pôr do sol.`],
    ],
  },
  en: {
    close: `Close gallery`,
    prev: `Previous painting`,
    next: `Next painting`,
    works: [
      [`Glasshouse in bloom`, `A flower on the easel surrounded by sketches and vines.`],
      [`Bay Street`, `A street of colourful houses leads down to the sea.`],
      [`Lakeside library`, `Light from the arched window falls across the bookshelves.`],
      [`The bayside shop`, `A chat lights up the gift shop counter at sunset.`],
    ],
  },
  es: {
    close: `Cerrar galería`,
    prev: `Obra anterior`,
    next: `Obra siguiente`,
    works: [
      [`Invernadero en flor`, `Una flor en el caballete, entre dibujos y enredaderas.`],
      [`Calle de la bahía`, `Una calle de fachadas de colores baja hasta el mar.`],
      [`Biblioteca del lago`, `La luz de la ventana en arco ilumina las estanterías.`],
      [
        `Tienda de la bahía`,
        `Al atardecer, la pantalla del mostrador muestra un chat en la tienda de regalos.`,
      ],
    ],
  },
}
function Artwork({ name: name, thumb = !1, alt = `` }) {
  let r = `art/worlds/` + name + `-far.webp`,
    i = mobileUrl(r, thumb),
    a = url(r)
  return (
    <img
      src={i}
      alt={alt}
      decoding={`async`}
      draggable={`false`}
      fetchPriority={thumb ? `low` : `auto`}
      onError={(e) => {
        let t = e.currentTarget
        i !== a && t.getAttribute(`src`) === i && (t.src = a)
      }}
    />
  )
}
function Gallery({ lang: lang, t, next: next, dismiss: dismiss, celebrate: celebrate }) {
  let a = (0, React.useRef)(null),
    o = (0, React.useRef)(null),
    [s, c] = (0, React.useState)(0),
    l = labels[lang],
    u = worldNames.length,
    f = (e) => c((t) => (t + e + u) % u)
  ;(0, React.useLayoutEffect)(() => {
    let e = a.current,
      t = e.querySelector(`.paint-view`),
      n = (e) => {
        e.touches.length === 1 && e.cancelable && e.preventDefault()
      }
    t.addEventListener(`touchmove`, n, {
      passive: !1,
    })
    e.showModal()
    document.dispatchEvent(new Event(`gamevisibility`))
    return () => {
      t.removeEventListener(`touchmove`, n)
      e.close()
      document.dispatchEvent(new Event(`gamevisibility`))
    }
  }, [])
  function p() {
    a.current.close()
    dismiss()
  }
  function m(e) {
    if ((e.stopPropagation(), !(e.altKey || e.ctrlKey || e.metaKey))) {
      if (e.key === `ArrowRight`) f(1)
      else if (e.key === `ArrowLeft`) f(-1)
      else if (e.key === `Home`) c(0)
      else if (e.key === `End`) c(u - 1)
      else return
      e.preventDefault()
    }
  }
  return (
    <dialog
      className={`paint-gallery`}
      aria-label={t.photos}
      ref={a}
      onKeyDown={m}
      onCancel={(e) => {
        e.preventDefault()
        p()
      }}
      onClick={(e) => {
        e.target === e.currentTarget && p()
      }}
    >
      <div className={`paint-frame`}>
        <div className={`paint-heading`}>
          <GameIcon name={`palette`} size={28} />
          <strong>{t.photos}</strong>
          <span>
            {s + 1}
            {` / `}
            {u}
          </span>
          <button type={`button`} className={`paint-close`} onClick={p} aria-label={l.close}>
            <GameIcon name={`close`} size={20} />
          </button>
        </div>
        <div
          className={`paint-view`}
          onPointerDown={(e) => {
            e.isPrimary &&
              e.button === 0 &&
              ((o.current = {
                id: e.pointerId,
                x: e.clientX,
                y: e.clientY,
              }),
              e.currentTarget.setPointerCapture(e.pointerId))
          }}
          onPointerUp={(e) => {
            let t = o.current
            if (t?.id !== e.pointerId) return
            o.current = null
            let n = e.clientX - t.x
            Math.abs(n) > Math.max(36, Math.abs(e.clientY - t.y)) && f(n < 0 ? 1 : -1)
          }}
          onPointerCancel={() => {
            o.current = null
          }}
        >
          <Artwork name={worldNames[s]} alt={l.works[s][1]} />
          {celebrate && <Reward id={`ux`} lang={lang} />}
        </div>
        <div className={`paint-controls`}>
          <button type={`button`} className={`paint-prev`} onClick={() => f(-1)} aria-label={l.prev}>
            <GameIcon name={`arrow`} />
          </button>
          <span className={`paint-title`} aria-live={`polite`} aria-atomic={`true`}>
            <span className={`sr`}>
              {s + 1}
              {` / `}
              {u}
              {` · `}
            </span>
            {l.works[s][0]}
          </span>
          <button type={`button`} className={`paint-next`} onClick={() => f(1)} aria-label={l.next}>
            <GameIcon name={`arrow`} />
          </button>
        </div>
        <div className={`paint-foot`}>
          <div className={`paint-thumbs`} role={`group`} aria-label={t.service}>
            {worldNames.map((e, t) => (
              <button
                type={`button`}
                onClick={() => c(t)}
                aria-label={l.works[t][0]}
                aria-current={s === t ? `true` : void 0}
                key={e}
              >
                <Artwork name={e} thumb={!0} />
              </button>
            ))}
          </div>
          <button
            type={`button`}
            className={`next-scene`}
            onClick={() => {
              a.current.close()
              next()
            }}
          >
            {t.next}
            <GameIcon name={`arrow`} size={18} />
          </button>
        </div>
      </div>
    </dialog>
  )
}
export { Gallery }
