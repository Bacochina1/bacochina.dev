import { serviceName, worlds } from './content.js'
import { DesignWindow } from './DesignWindow.jsx'
import { url } from './assets.js'
import { GameIcon } from './GameIcon.jsx'
import { Pixel } from './Pixel.jsx'
import React from 'react'
var nameFor = (e, t) =>
  serviceName(
    worlds.find((t) => t.id === e),
    t,
  )
var services = {
  pt: {
    ux: `Desenho telas fáceis de usar.`,
    front: `Transformo o design em um site.`,
    back: `O livro está disponível?`,
    full: `Siga a seta e fale com a IA.`,
  },
  en: {
    ux: `I design easy-to-use interfaces.`,
    front: `I turn designs into websites.`,
    back: `Is the book available?`,
    full: `Follow the arrow to chat with AI.`,
  },
  es: {
    ux: `Diseño pantallas fáciles de usar.`,
    front: `Convierto el diseño en una web.`,
    back: `¿Está disponible el libro?`,
    full: `Sigue la flecha y habla con la IA.`,
  },
}
function coverLabel(e, t, n) {
  return n + ` · ` + nameFor(e, t) + `. ` + services[t][e]
}
function Illustration({ id: id }) {
  return id === `ux` ? (
    <DesignWindow />
  ) : id === `front` ? (
    <span className={`cover-crest`}>
      <span className={`cover-emblem`}>
        <img
          width={`576`}
          height={`576`}
          alt={``}
          src={url(`art/items/covers.webp`)}
          loading={`lazy`}
          decoding={`async`}
          fetchPriority={`low`}
          draggable={`false`}
        />
      </span>
    </span>
  ) : (
    <span className={`cover-flow`}>
      {(id === `full` ? [`bot`, `ticket`, `workflow`] : [`ticket`, `search`, `book`]).map((e, t) => (
        <React.Fragment key={t}>
          {t > 0 && (
            <svg className={`flow-arrow`} viewBox={`0 0 20 14`} focusable={`false`}>
              <path d={`M1 5h10V1h2v2h2v2h2v1h2v2h-2v1h-2v2h-2v2h-2V9H1Z`} />
            </svg>
          )}
          <span className={`flow-step`}>
            <GameIcon name={e} size={84} shadow={!0} />
            <GameIcon name={e} size={84} />
          </span>
        </React.Fragment>
      ))}
    </span>
  )
}
function GameCover({ id: id, lang: lang, action: action }) {
  return (
    <span className={`game-cover`} aria-hidden={`true`}>
      <span className={`cover-content`}>
        <Illustration id={id} />
        <span className={`cover-title`}>{nameFor(id, lang)}</span>
        <span className={`cover-prompt`}>{services[lang][id]}</span>
        <span className={`scene-call cover-call`}>
          <Pixel icon={`hand`} />
          <span className={`try-mobile`}>{action}</span>
          <span className={`original-call`}>{action}</span>
        </span>
      </span>
    </span>
  )
}
export { coverLabel, GameCover }
