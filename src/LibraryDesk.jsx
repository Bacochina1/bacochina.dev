import { GameIcon } from './GameIcon.jsx'
import React from 'react'
function LibraryDesk({
  t: e,
  result: result,
  phase: phase,
  act: act,
  sending: sending,
  sendReply: sendReply,
  next: next,
  replay: replay,
  reset: reset,
}) {
  let l = phase === 4,
    u = sending && !l,
    d = e.library,
    f = result?.copies > 0,
    p = u ? d.sending : phase === 3 && !f ? d.empty : e.back[phase],
    m = l ? `check` : u || !phase ? `ticket` : phase === 3 ? `book` : `search`
  return (
    <div
      className={`library-desk`}
      data-phase={phase}
      data-returning={sending || void 0}
      role={`group`}
      aria-label={d.title}
    >
      <div className={`library-card`} role={`status`} aria-live={`polite`} aria-atomic={`true`}>
        <div className={`library-title`}>
          <GameIcon name={m} size={24} />
          <strong>{p}</strong>
        </div>
        <div className={`library-note`}>
          {phase ? (l ? (f ? d.reply : d.unavailable) : d.title) : d.question}
        </div>
      </div>
      {!phase && (
        <button type={`button`} className={`check-book`} onClick={act}>
          <GameIcon name={`search`} size={23} />
          {d.check}
        </button>
      )}
      {phase === 3 && !sending && (
        <button type={`button`} className={`send-reply`} onClick={sendReply}>
          <GameIcon name={`ticket`} size={23} />
          {d.send}
        </button>
      )}
      {l && (
        <div className={`library-actions`}>
          <button type={`button`} className={`again`} aria-label={replay} title={replay} onClick={reset}>
            <GameIcon name={`reset`} size={21} />
          </button>
          <button type={`button`} className={`library-next`} onClick={next}>
            {e.next}
            <GameIcon name={`arrow`} size={18} />
          </button>
        </div>
      )}
    </div>
  )
}
export { LibraryDesk }
