import { mobileQuery } from './assets.js'
import { journey } from './journey.js'
import { words } from './stageWords.js'
import { missions } from './quests.js'
import { examples, ml } from './pocket.js'
import { playCue, setMusicScene } from './sound.js'
import { scrollMotion, zoomStage } from './stageMotion.js'
import { engine } from './engine.js'
import { previewX } from './world.js'
import { coverLabel, GameCover } from './GameCover.jsx'
import { labels, Joystick } from './Joystick.jsx'
import { Pixel } from './Pixel.jsx'
import { GameIcon } from './GameIcon.jsx'
import { Example } from './Example.jsx'
import { Reward } from './Reward.jsx'
import { AudioButton } from './AudioButton.jsx'
import React from 'react'
import { RotateCcw, X } from 'lucide-react'
const mobileMedia = globalThis.window?.matchMedia(mobileQuery)
const coarseMedia = globalThis.window?.matchMedia('(pointer: coarse)')
const subscribe = (e) => (
  mobileMedia.addEventListener('change', e),
  coarseMedia.addEventListener('change', e),
  () => {
    mobileMedia.removeEventListener('change', e)
    coarseMedia.removeEventListener('change', e)
  }
)
const desktop = () => !1
const isMobile = () => mobileMedia.matches
const isCoarse = () => coarseMedia.matches
function Stage({ id, c: t, title, active, setScene, nextId }) {
  let hero = id === 'hero',
    bridge = id === 'bridge',
    canvasRef = React.useRef(),
    engineRef = React.useRef(),
    stageRef = React.useRef(),
    focusRef = React.useRef(),
    mobile = React.useSyncExternalStore(subscribe, isMobile, desktop),
    coarse = React.useSyncExternalStore(subscribe, isCoarse, desktop),
    [status, setStatus] = React.useState('loading'),
    [count, setCount] = React.useState(0),
    shellRef = React.useRef(),
    [expanded, setExpanded] = React.useState(!1),
    tickRef = React.useRef(0),
    closeMotion = React.useRef(null),
    game = !hero && !bridge,
    immersive = (expanded || (mobile && game)) && active,
    [hits, setHits] = React.useState([]),
    [lastPiece, setLastPiece] = React.useState(0),
    [submitted, setSubmitted] = React.useState(!1),
    [met, setMet] = React.useState(!1),
    [result, setResult] = React.useState(null),
    [sending, setSending] = React.useState(!1),
    [notifying, setNotifying] = React.useState(!1),
    [night, setNight] = React.useState(!1),
    lang = t.lang.split('-')[0],
    ue = journey[lang],
    pointerCopy = (e) =>
      coarse
        ? e
        : e
            .replace(/^Toque na/, 'Clique na')
            .replace(/^Tap /, 'Click ')
            .replace(/^Toca la/, 'Haz clic en la'),
    stageWords = words[lang],
    goalCount = hero ? 12 : missions[id].goals.length,
    scripted = game && id !== 'ux',
    phase =
      id === 'front'
        ? count === goalCount
          ? 4
          : count
            ? lastPiece + 1
            : 0
        : id === 'ux'
          ? submitted
            ? 2
            : +(count === goalCount)
          : scripted
            ? Number(submitted) + count
            : count,
    finished = !bridge && (game ? phase === ue[id].length - 1 : count === goalCount),
    heroProgress = hero && (finished ? t.done : examples[lang].actions[count - 1]),
    statusMessage = hero
      ? ''
      : bridge
        ? stageWords.bridge
        : id === 'ux' && finished
          ? stageWords.cleared
          : ue[id][phase],
    cue = (t, n) => playCue(t, n, id)
  function walkToCourier() {
    engineRef.current.walk() && cue('tap')
    focusRef.current.focus({
      preventScroll: !0,
    })
  }
  let submit = () => {
    submitted ||
      (scripted && !engineRef.current.submit()) ||
      (cue(
        {
          ux: 'finish',
          front: 'tap',
          back: 'search',
          full: 'order',
        }[id],
      ),
      setSubmitted(!0),
      focusRef.current.focus({
        preventScroll: !0,
      }))
  }
  function sendReply() {
    engineRef.current.reply() &&
      (setSending(!0),
      cue('order'),
      focusRef.current.focus({
        preventScroll: !0,
      }))
  }
  function notifyDelivery() {
    engineRef.current.notifyDelivery() &&
      (setNotifying(!0),
      cue('order'),
      focusRef.current.focus({
        preventScroll: !0,
      }))
  }
  function toggleNight() {
    engineRef.current.theme(!night)
    setNight(!night)
    setMusicScene(night ? 'day' : 'night')
    cue(night ? 'day' : 'night')
  }
  function nextScene() {
    if (!nextId) return
    let e = document.querySelector('[data-stage="' + nextId + '"]')
    e &&
      (e.scrollIntoView({
        behavior: 'instant',
        block: 'center',
      }),
      setScene(nextId))
  }
  let clearScene = () => setScene((t) => (t === id ? null : t))
  function leave() {
    immersive && !hero && (closeMotion.current = scrollMotion(canvasRef.current))
    clearScene()
    focusRef.current.focus({
      preventScroll: !0,
    })
  }
  React.useEffect(() => {
    let t = engine(
      canvasRef.current,
      id,
      setStatus,
      (t, n = [], r, i) => {
        id === 'back' && setResult(i ?? null)
        setCount(t)
        t > 0 &&
          (hero
            ? cue(t === goalCount ? 'finish' : 'type', r)
            : id === 'ux'
              ? cue('collect')
              : t === goalCount
                ? cue('finish')
                : id === 'full'
                  ? cue(t === 1 ? 'search' : 'collect')
                  : id === 'back'
                    ? cue(t === 1 ? 'tap' : 'collect')
                    : id === 'front' && cue('collect'))
        game &&
          (setHits(n),
          id === 'front' && setLastPiece(r ?? 0),
          t || (setSubmitted(!1), setSending(!1), setNotifying(!1), setMet(!1), setNight(!1)))
      },
      () => {
        setMet(!0)
        cue('collect')
      },
    )
    engineRef.current = t
    let n = !1,
      r = () => {
        let e = document.documentElement.classList.contains('in-game'),
          r = shellRef.current?.classList.contains('immersive'),
          i = !!stageRef.current?.closest('[data-motion-focus]'),
          a = !!stageRef.current.querySelector('.paint-gallery[open]')
        t.visibility(
          !document.hidden && !document.querySelector('.paint-gallery[open]') && (e ? !!r : n),
          e ? !!r : i,
          a,
        )
      },
      i = new IntersectionObserver(
        ([e]) => {
          n = e.isIntersecting && e.intersectionRatio > 0
          r()
          !n && !document.documentElement.classList.contains('in-game') && clearScene()
        },
        {
          threshold: [0, 0.001],
        },
      ),
      a = stageRef.current,
      s = (e) => t.scrollLook(e.detail)
    a.addEventListener('stagelook', s)
    a.addEventListener('stagefocus', r)
    i.observe(canvasRef.current)
    window.addEventListener('blur', clearScene)
    document.addEventListener('visibilitychange', r)
    document.addEventListener('gamevisibility', r)
    return () => {
      window.removeEventListener('blur', clearScene)
      document.removeEventListener('visibilitychange', r)
      document.removeEventListener('gamevisibility', r)
      a.removeEventListener('stagelook', s)
      a.removeEventListener('stagefocus', r)
      i.disconnect()
      t.dispose()
      engineRef.current = null
    }
  }, [id])
  React.useEffect(() => {
    engineRef.current.rename(ue.labels[id] || [], lang)
  }, [ue, lang])
  React.useLayoutEffect(() => {
    game &&
      active &&
      ((tickRef.current ||= (shellRef.current.parentElement.clientWidth * 9) / 16),
      status === 'loaded' &&
        focusRef.current?.focus({
          preventScroll: !0,
        }))
  }, [active, status])
  React.useLayoutEffect(() => {
    if ((engineRef.current?.immerse(immersive), !immersive)) return
    let e = shellRef.current,
      t = scrollY
    document.documentElement.classList.add('in-game')
    document.dispatchEvent(new Event('gamevisibility'))
    let n = () => {
      document.fullscreenElement || clearScene()
    }
    hero && document.addEventListener('fullscreenchange', n)
    hero &&
      document.fullscreenEnabled &&
      e.requestFullscreen &&
      !document.fullscreenElement &&
      e
        .requestFullscreen({
          navigationUI: 'hide',
        })
        .catch(() => {})
    return () => {
      document.removeEventListener('fullscreenchange', n)
      document.fullscreenElement === e && document.exitFullscreen().catch(() => {})
      document.documentElement.classList.remove('in-game')
      document.dispatchEvent(new Event('gamevisibility'))
      game ||
        window.scrollTo({
          top: t,
          behavior: 'instant',
        })
    }
  }, [immersive])
  React.useLayoutEffect(() => {
    let e = closeMotion.current
    if (((closeMotion.current = null), e))
      return zoomStage(canvasRef.current, e, immersive, game ? previewX : 0.5)
  }, [immersive])
  React.useEffect(() => {
    if (
      (engineRef.current.activate(active, finished),
      document.dispatchEvent(new Event('gamevisibility')),
      !active)
    )
      return
    let e = (e) => {
      !shellRef.current.contains(e.target) &&
        !e.target.closest('.audio-button, .audio-panel') &&
        clearScene()
    }
    document.addEventListener('pointerdown', e)
    document.addEventListener('focusin', e)
    return () => {
      document.removeEventListener('pointerdown', e)
      document.removeEventListener('focusin', e)
    }
  }, [active])
  React.useLayoutEffect(() => {
    if (!active || hero || immersive) return
    let t = bridge ? stageRef.current : shellRef.current,
      { top: n, bottom: i } = t.getBoundingClientRect(),
      a = id === 'full' && !submitted && Math.abs((n + i - innerHeight) / 2) > innerHeight * 0.15
    ;(n < 0 || i > innerHeight || a) &&
      t.scrollIntoView({
        block: 'center',
        behavior: 'instant',
      })
  }, [active, game, immersive, submitted, id])
  function Ce(t) {
    if (
      (active && id === 'back' && t.detail === 0 && phase === 3 && !sending && sendReply(),
      active && id === 'full')
    ) {
      if (!met) walkToCourier()
      else if (t.detail !== 0) return
      else
        phase
          ? phase === 3
            ? notifyDelivery()
            : finished && shellRef.current.querySelector('.order-chat .again')?.click()
          : submit()
    }
    if (
      (!active || (id !== 'front' && id !== 'back') || finished || submitted || submit(),
      active && id === 'ux' && !finished)
    ) {
      let e = canvasRef.current.getBoundingClientRect()
      engineRef.current.pickup(t.detail ? (t.clientX - e.left) / e.width : null)
    }
    focusRef.current.focus({
      preventScroll: !0,
    })
    active ||
      ((tickRef.current = stageRef.current.getBoundingClientRect().height),
      mobile &&
        (!hero || canvasRef.current.hasAttribute('data-painted')) &&
        (closeMotion.current = scrollMotion(canvasRef.current)),
      setExpanded(mobile),
      setScene(id),
      engineRef.current.activate(!0, finished))
    hero && engineRef.current.type()
  }
  function we(e) {
    if (!active || !bridge || e.button !== 0 || !e.isPrimary) return
    focusRef.current.focus({
      preventScroll: !0,
    })
    focusRef.current.setPointerCapture(e.pointerId)
    let t = focusRef.current.getBoundingClientRect()
    engineRef.current.press('path', e.clientX < t.left + t.width / 2 ? -1 : 1)
  }
  function Te() {
    bridge && engineRef.current?.release('path')
  }
  function Ee(t) {
    if (!active || t.altKey || t.ctrlKey || t.metaKey) return
    if (t.key === 'Escape') {
      leave()
      return
    }
    if (id === 'ux' && count === goalCount && t.target === focusRef.current && t.key === 'Enter') {
      t.preventDefault()
      t.repeat || shellRef.current.querySelector('button.draft')?.click()
      return
    }
    if (
      t.target !== focusRef.current &&
      (!t.target.closest('.mini-site') ||
        !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'KeyW', 'KeyA', 'KeyD'].includes(t.code))
    )
      return
    if (hero) {
      ;(t.key.length === 1 || ['Enter', 'Backspace'].includes(t.key)) &&
        (t.preventDefault(), engineRef.current.type(t.code))
      return
    }
    let n = {
      ArrowLeft: -1,
      KeyA: -1,
      ArrowRight: 1,
      KeyD: 1,
      Space: 0,
      ArrowUp: 0,
      KeyW: 0,
    }
    Object.hasOwn(n, t.code) &&
      (t.preventDefault(), t.repeat || engineRef.current.press(t.code, n[t.code]))
  }
  let De = status === 'loading' ? t.loading : finished ? stageWords.replay : t.play,
    Oe = hero
      ? t.start
      : !active && finished
        ? stageWords.replay + ' · ' + title
        : bridge
          ? t.cross
          : t.play + ' · ' + title
  return (
    <div
      className={immersive && !hero ? 'reserved' : 'pass-through'}
      style={
        immersive && !hero
          ? game
            ? {
                aspectRatio: '16 / 9',
                width: '100%',
              }
            : {
                height: tickRef.current,
              }
          : void 0
      }
    >
      <div
        ref={shellRef}
        className={immersive ? 'immersive' : game ? 'game-unit' : 'pass-through'}
        onKeyDown={Ee}
        onKeyUp={(e) => engineRef.current.release(e.code)}
        role={immersive ? 'dialog' : void 0}
        aria-modal={immersive || void 0}
        aria-label={immersive ? title : void 0}
      >
        <div
          className={
            'stage ' + (active ? 'is-active ' : '') + (hero ? 'meadow' : bridge ? 'bridge' : 'level')
          }
          ref={stageRef}
          data-stage={id}
          data-status={status}
          role="group"
          aria-label={title}
          onPointerMove={(e) => {
            if (
              !bridge &&
              e.pointerType === 'mouse' &&
              stageRef.current.closest('[data-motion-focus]')
            ) {
              let t = stageRef.current.getBoundingClientRect()
              engineRef.current.pointer(
                ((e.clientX - t.left) * 2) / t.width - 1,
                ((e.clientY - t.top) * 2) / t.height - 1,
              )
            }
          }}
          onPointerLeave={() => !bridge && engineRef.current.pointer(0, 0)}
          style={void 0}
        >
          <canvas ref={canvasRef} aria-hidden="true" />
          {status === 'error' && (
            <div className="recover">
              {t.error} <button onClick={() => engineRef.current.load()}>{t.retry}</button>
            </div>
          )}
          {status !== 'error' && (
            <button
              ref={focusRef}
              type="button"
              className="scene-hit"
              disabled={status !== 'loaded'}
              onClick={Ce}
              onPointerEnter={(e) => e.pointerType === 'mouse' && engineRef.current?.anticipate(!0)}
              onPointerLeave={() => engineRef.current?.anticipate(!1)}
              onFocus={() => engineRef.current?.anticipate(!0)}
              onBlur={() => engineRef.current?.anticipate(!1)}
              onPointerDown={we}
              onPointerUp={Te}
              onPointerCancel={Te}
              onLostPointerCapture={Te}
              aria-pressed={active}
              aria-describedby={id + '-help'}
              aria-label={
                status === 'loading'
                  ? t.loading
                  : game && !active
                    ? coverLabel(id, lang, De)
                    : active && id === 'back'
                      ? phase
                        ? phase === 3
                          ? sending
                            ? ue.library.sending
                            : ue.library.send
                          : ue.back[phase]
                        : ue.library.check
                      : active && id === 'full'
                        ? met
                          ? phase
                            ? finished
                              ? ue.order.again
                              : phase === 3 && !notifying
                                ? ue.order.notify
                                : ue.simulation
                            : ue.order.question
                          : ue.order.approach
                        : active && hero
                          ? heroProgress || t.type
                          : !active && mobile && !bridge
                            ? labels[lang][0] + ' · ' + title
                            : Oe
              }
            >
              {game && <GameCover id={id} lang={lang} action={De} />}
              {!game && !active && status === 'loaded' && (
                <span className={'scene-call ' + (hero ? 'type-call' : 'play-call')}>
                  <Pixel icon={bridge ? 'pad' : 'hand'} />
                  <span className="try-mobile">{bridge ? t.cross : labels[lang][0]}</span>
                  <span className="original-call">
                    {hero ? t.start : finished ? stageWords.replay : t.cross}
                  </span>
                </span>
              )}
            </button>
          )}
          <span className="sr" id={id + '-help'}>
            {hero ? (coarse ? t.taps : t.keys) : coarse ? labels[lang][1] : t.hint}
          </span>
          {active && (
            <>
              {hero ? (
                <div className="studio">
                  <h2 className="studio-title" aria-live="polite" key={ml(count)}>
                    {examples[lang].titles[ml(count)]}
                  </h2>
                  <div className="studio-tools">
                    <div className="studio-caption" role="status" aria-atomic="true">
                      {!finished && <Pixel icon="hand" />}
                      {heroProgress || (coarse ? t.taps : t.keys)}
                    </div>
                    <div className="meter">
                      <progress className="sr" value={count} max={12} aria-label={t.type} />
                      <div className="step-line" aria-hidden="true">
                        {Array.from(
                          {
                            length: 12,
                          },
                          (e, t) => (
                            <i className={t < count ? 'filled' : ''} key={t} />
                          ),
                        )}
                      </div>
                      <button
                        className="restart"
                        aria-label={t.restart}
                        title={t.restart}
                        onClick={() => {
                          engineRef.current.reset()
                          focusRef.current.focus({
                            preventScroll: !0,
                          })
                        }}
                      >
                        <RotateCcw size={16} />
                        {finished ? <span>{t.restart}</span> : null}
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {id === 'front' && !submitted && !count && (
                    <div className="goal pickup-hint">
                      <span>{pointerCopy(ue.front[0])}</span>
                    </div>
                  )}
                  {!scripted && (
                    <div className={'goal' + (finished ? ' cleared' : '')}>
                      <span aria-live="polite" role="status">
                        {finished ? (
                          <GameIcon name="star" />
                        ) : (
                          id === 'ux' && (
                            <b>
                              {count}
                              {'/'}
                              {goalCount}
                            </b>
                          )
                        )}
                        {pointerCopy(statusMessage)}
                      </span>
                      {finished && (
                        <button
                          type="button"
                          aria-label={stageWords.replay}
                          title={stageWords.replay}
                          onClick={() => {
                            engineRef.current.reset()
                            focusRef.current.focus({
                              preventScroll: !0,
                            })
                          }}
                        >
                          <GameIcon name="reset" />
                        </button>
                      )}
                    </div>
                  )}
                  {game && (
                    <Example
                      id={id}
                      lang={lang}
                      words={ue}
                      replay={stageWords.replay}
                      reset={() => {
                        setMusicScene(id)
                        cue('tap')
                        engineRef.current.reset()
                        focusRef.current.focus({
                          preventScroll: !0,
                        })
                      }}
                      phase={phase}
                      auto={submitted}
                      notifying={notifying}
                      notifyDelivery={notifyDelivery}
                      lastPiece={lastPiece}
                      met={met}
                      walk={walkToCourier}
                      result={result}
                      sendReply={sendReply}
                      sending={sending}
                      night={night}
                      toggleLight={toggleNight}
                      hits={hits}
                      act={submit}
                      next={nextScene}
                      finished={finished}
                    />
                  )}
                  {bridge && (
                    <div className="control-help">
                      <kbd>{'←'}</kbd>
                      <kbd>{'→'}</kbd>
                      {t.hold}
                    </div>
                  )}
                  {immersive && coarse && !(id === 'full' && met && !finished) && (
                    <Joystick
                      engine={engineRef}
                      lang={lang}
                      focus={() =>
                        focusRef.current.focus({
                          preventScroll: !0,
                        })
                      }
                    />
                  )}
                </>
              )}
              {finished && id !== 'ux' && <Reward id={id} lang={lang} />}
              {immersive && <AudioButton lang={lang} returnTo={focusRef} />}
              <button
                className="leave"
                onClick={() => {
                  cue('close')
                  leave()
                }}
                aria-label={t.leave}
              >
                <span className="desktop">{'Esc'}</span>
                {hero ? <X size={17} /> : <GameIcon name="close" size={19} />}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
export { Stage }
