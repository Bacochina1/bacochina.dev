import { DesignWindow } from './DesignWindow.jsx'
import { GameIcon } from './GameIcon.jsx'
import { Gallery } from './Gallery.jsx'
import { OrderChat } from './OrderChat.jsx'
import { LibraryDesk } from './LibraryDesk.jsx'
import { Notebook } from './Notebook.jsx'
import React from 'react'
function Design({
  t: e,
  hits: hits,
  phase: phase,
  act: act,
  finished: finished,
  lang: lang,
  next: next,
}) {
  let [s, c] = React.useState(!1),
    l = React.useRef(null)
  function u() {
    c(!1)
    l.current?.focus({
      preventScroll: !0,
    })
  }
  return (
    <>
      <DesignWindow completed={finished} hits={hits}>
        <button
          type={`button`}
          ref={l}
          aria-haspopup={`dialog`}
          disabled={phase === 0}
          onClick={() => {
            finished || act()
            c(finished ? `again` : `first`)
          }}
          className={`draft` + (hits[1] ? ` large` : ``) + (hits[2] ? ` ink` : ``)}
        >
          {finished && <GameIcon name={`palette`} size={21} />}
          {hits[0] ? e.see : `OK`}
        </button>
      </DesignWindow>
      {s ? (
        <Gallery t={e} lang={lang} next={next} dismiss={u} celebrate={s === `first`} />
      ) : (
        finished && (
          <button className={`next-scene`} onClick={next}>
            {e.next}
            <GameIcon name={`arrow`} size={17} />
          </button>
        )
      )}
    </>
  )
}
function Example({
  id: id,
  lang: lang,
  words: words,
  phase: phase,
  auto: auto,
  notifying: notifying,
  notifyDelivery: notifyDelivery,
  lastPiece: lastPiece,
  result: result,
  sending: sending,
  sendReply: sendReply,
  met: met,
  walk: walk,
  hits: hits,
  act: act,
  next: next,
  finished: finished,
  night: night,
  toggleLight: toggleLight,
  replay: replay,
  reset: reset,
}) {
  if (id === `full`)
    return (
      <OrderChat
        t={words}
        phase={phase}
        met={met}
        walk={walk}
        notifying={notifying}
        act={act}
        notifyDelivery={notifyDelivery}
        reset={reset}
      />
    )
  if (id === `back`)
    return (
      <LibraryDesk
        t={words}
        phase={phase}
        act={act}
        result={result}
        sending={sending}
        sendReply={sendReply}
        next={next}
        replay={replay}
        reset={reset}
      />
    )
  let x = id === `front`,
    S = id === `ux`,
    C = !S && !finished && (x ? auto : !!phase),
    w = words[id][phase]
  return (
    <>
      {!S && phase > 0 && (
        <Notebook
          t={words}
          lang={lang}
          id={id}
          phase={phase}
          night={night}
          finished={finished}
          hits={hits}
          lastPiece={lastPiece}
          toggleLight={toggleLight}
        />
      )}
      {!(x && auto && !phase) && (
        <div
          className={`mini-site stage-` + id + (finished ? ` done` : C ? ` running` : ``)}
          role={`group`}
          aria-label={x ? words.title : words.service}
        >
          {S ? (
            <Design
              t={words}
              phase={phase}
              act={act}
              hits={hits}
              finished={finished}
              lang={lang}
              next={next}
            />
          ) : !finished && !auto ? (
            <button className={`run-demo`} onClick={act}>
              <GameIcon name={`pen`} />
              {phase ? words.finishSite : words.start}
            </button>
          ) : finished && x ? (
            <button
              className={`theme-toggle`}
              aria-label={night ? words.day : words.night}
              onClick={toggleLight}
            >
              <GameIcon name={night ? `sun` : `moon`} />
              <span>{night ? words.day : words.night}</span>
            </button>
          ) : null}
          {!S && phase > 0 && (
            <div className={`goal` + (finished ? ` cleared` : ``)}>
              <span className={`sr progress-note`} aria-live={`polite`} role={`status`}>
                {w}
              </span>
              {finished && (
                <button
                  className={`again`}
                  type={`button`}
                  aria-label={replay}
                  title={replay}
                  onClick={reset}
                >
                  <GameIcon name={`reset`} size={19} />
                </button>
              )}
            </div>
          )}
          {finished && !S && (
            <button className={`next-scene`} onClick={next}>
              {words.next}
              <GameIcon name={`arrow`} size={17} />
            </button>
          )}
        </div>
      )}
    </>
  )
}
export { Example }
