import { GameIcon } from './GameIcon.jsx'
import React from 'react'
function OrderChat({
  t: e,
  met: met,
  walk: walk,
  phase: phase,
  notifying: notifying,
  act: act,
  notifyDelivery: notifyDelivery,
  reset: reset,
}) {
  let c = e.order
  if (!met)
    return (
      <div className={`order-chat approach`} data-step={`1`} key={`directions`}>
        <button type={`button`} className={`meet-courier`} onClick={walk}>
          <GameIcon name={`bot`} size={26} />
          <span>{c.approach}</span>
          <GameIcon name={`arrow`} size={19} />
        </button>
      </div>
    )
  let l = phase === 4,
    u = notifying || l,
    d = l ? 4 : u ? 3 : 2,
    f = u ? c.notify : phase ? c.question : null,
    p = l ? c.delivered : u ? c.waiting : [c.greeting, c.reading, c.status, c.answer][phase],
    m = l ? reset : phase ? (phase === 3 && !u ? notifyDelivery : null) : act,
    h = l ? c.again : phase ? c.notify : c.question
  return (
    <div
      className={`order-chat`}
      data-step={d}
      data-phase={phase}
      data-notifying={notifying || void 0}
      role={`group`}
      aria-label={e.simulation}
      key={`conversation`}
    >
      <div className={`order-heading`}>
        <GameIcon name={`bot`} size={27} />
        <strong>{e.simulation}</strong>
        <span aria-label={c.label} title={c.label}>
          {c.label.split(` `).at(-1)}
        </span>
      </div>
      <div className={`order-lines`} role={`status`} aria-live={`polite`} aria-atomic={`true`}>
        {f && (
          <div className={`order-bubble sent`} key={f}>
            <span className={`sr`}>
              {c.me}
              {`. `}
            </span>
            {f}
          </div>
        )}
        <div className={`order-bubble received` + (phase === 1 ? ` checking` : ``)} key={p}>
          <span className={`sr`}>
            {c.agent}
            {`. `}
          </span>
          {p}
          {phase === 2 && <strong>{c.eta}</strong>}
          {l && (
            <small>
              <GameIcon name={`check`} size={15} />
              {c.received}
            </small>
          )}
        </div>
      </div>
      {m && (
        <button className={l ? `again` : `send-order`} type={`button`} onClick={m}>
          <span>{h}</span>
          <GameIcon name={l ? `reset` : `arrow`} size={19} />
        </button>
      )}
    </div>
  )
}
export { OrderChat }
