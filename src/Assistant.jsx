import { url } from './assets.js'
import { projectTurn, whatsappText } from './handoff.js'
import React from 'react'
const strings = {
  pt: {
    hello: 'O que você quer criar? Preparo sua mensagem para o WhatsApp.',
    name: 'Bacochina IA',
    badge: 'Prévia',
    hint: 'Digite sua mensagem…',
    action: 'Visualizar mensagem',
    note: 'Esta é uma prévia. Nada foi enviado.',
    contact: 'Falar com Matheus',
    open: 'Abrir no WhatsApp',
    draft: 'Mensagem para o Matheus',
    review: 'Abrir um rascunho no WhatsApp. Você revisa antes de enviar.',
    clear: 'Limpar conversa',
    send: 'Enviar mensagem',
    thinking: 'Pensando…',
    privacy: 'Você conversa com IA. Não envie dados sensíveis.',
    limit: 'Você atingiu o limite de mensagens. Tente mais tarde.',
    invalid: 'Confira a mensagem e tente escrever de outro jeito.',
    timeout: 'A resposta demorou demais. Tente de novo.',
    unavailable: 'A IA está indisponível agora. Tente mais tarde ou fale com Matheus.',
  },
  en: {
    hello: 'What would you like to build? I can draft a WhatsApp message.',
    name: 'Bacochina AI',
    badge: 'Preview',
    hint: 'Type a message…',
    action: 'Preview message',
    note: 'This is a preview. Nothing was sent.',
    contact: 'Talk to Matheus',
    open: 'Open WhatsApp',
    draft: 'Draft for Matheus',
    review: 'Open a WhatsApp draft to review before sending.',
    clear: 'Clear chat',
    send: 'Send message',
    thinking: 'Thinking…',
    privacy: 'You’re chatting with AI. Don’t share sensitive information.',
    limit: 'You’ve reached the message limit. Please try again later.',
    invalid: 'Check your message and try rephrasing it.',
    timeout: 'The reply took too long. Please try again.',
    unavailable: 'The AI is unavailable. Please try again later or talk to Matheus.',
  },
  es: {
    hello: '¿Qué quieres crear? Puedo preparar tu mensaje de WhatsApp.',
    name: 'Bacochina IA',
    badge: 'Vista previa',
    hint: 'Escribe un mensaje…',
    action: 'Ver mensaje',
    note: 'Esto es una vista previa. No se envió nada.',
    contact: 'Hablar con Matheus',
    open: 'Abrir WhatsApp',
    draft: 'Borrador para Matheus',
    review: 'Abre un borrador en WhatsApp para revisarlo antes de enviar.',
    clear: 'Borrar conversación',
    send: 'Enviar mensaje',
    thinking: 'Pensando…',
    privacy: 'Hablas con una IA. No envíes datos sensibles.',
    limit: 'Alcanzaste el límite de mensajes. Inténtalo más tarde.',
    invalid: 'Revisa tu mensaje e intenta reformularlo.',
    timeout: 'La respuesta tardó demasiado. Vuelve a intentarlo.',
    unavailable: 'La IA no está disponible. Inténtalo más tarde o habla con Matheus.',
  },
}
function Sprout() {
  return (
    <svg
      className="sprout"
      aria-hidden="true"
      width="64"
      height="64"
      viewBox="0 0 32 32"
      shapeRendering="crispEdges"
      fill="#203b32"
    >
      <g className="leaves">
        <path d="M15 10V7H9V5H7V2H14V4H17V2H19V1H26V5H24V7H17V11Z" />
        <path fill="#82b74f" d="M9 3H13V4H15V6H11V5H9ZM17 6V4H19V3H21V2H25V4H23V6Z" />
        <path fill="#d5f277" d="M19 3H22V4H19ZM9 3H12V4H9Z" />
      </g>
      <path d="M6 9H26V11H28V14H31V21H28V24H25V26H23V30H20V32H12V30H9V26H7V24H4V21H1V14H4V11H6Z" />
      <path fill="#ea9f43" d="M2 15H5V20H2ZM27 15H30V20H27ZM10 25H22V29H20V30H12V29H10Z" />
      <path fill="#dca76b" d="M6 11H26V13H27V22H25V24H7V22H5V13H6Z" />
      <path fill="#fff8da" d="M7 10H25V12H27V21H25V23H7V21H5V12H7Z" />
      <path d="M9 13H23V14H25V20H23V21H9V20H7V14H9Z" />
      <path className="eyes" fill="#b5f3c7" d="M11 15H13V19H11ZM19 15H21V19H19Z" />
      <path fill="#ffbb74" d="M8 18H10V19H8ZM22 18H24V19H22Z" />
      <path fill="#ffedab" d="M13 26H19V28H13ZM2 15H4V17H2ZM28 15H30V17H28Z" />
    </svg>
  )
}
const online = typeof location > 'u' || location.protocol === 'https:' || location.protocol === 'http:'
async function requestReply(message, lang, previous, signal, topics) {
  let history = previous.flatMap((e) => [
      {
        role: 'user',
        content: e.message,
      },
      {
        role: 'assistant',
        content: e.reply,
      },
    ]),
    response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        lang,
        history,
        topics,
      }),
      signal,
    })
  if (response.status === 429)
    return {
      error: 'limit',
    }
  let data = await response.json()
  return data?.error === 'limit' || data?.error === 'invalid'
    ? {
        error: data.error,
      }
    : response.ok && typeof data?.reply == 'string' && data.reply.trim()
      ? {
          reply: data.reply.trim(),
        }
      : {
          error: 'unavailable',
        }
}
function Assistant({ lang, topics, setTopics, href }) {
  let words = strings[lang],
    [input, setInput] = React.useState(''),
    [offlineDraft, setOfflineDraft] = React.useState(null),
    offlineMessage = offlineDraft?.message,
    [history, setHistory] = React.useState([]),
    inputRef = React.useRef(null),
    abortRef = React.useRef(null),
    messageId = React.useRef(0),
    transcriptRef = React.useRef(null),
    lastMessage = history.at(-1),
    pending = lastMessage && !lastMessage.reply && !lastMessage.error,
    submitLabel = online ? words.send : words.action,
    hasDraft = topics.length > 0 || (online ? lastMessage?.brief : offlineDraft?.brief),
    contactLabel = hasDraft ? words.open : words.contact,
    contactLink = (
      <a
        className="chat-contact"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        title={words.review}
        aria-label={contactLabel + '. ' + words.review}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path
            d="M3.6 17A9.7 9.7 0 1 1 7 20.4L2 22Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
          />
          <path d="M7 6.7c-.8 1-.9 2.4-.2 4.1a13 13 0 0 0 6.5 6.2c2.1.9 3.9-.1 4.3-1.4l.1-1c0-.4-2.8-1.8-3.2-1.7-.4.1-1.1 1.7-1.6 1.5-1.5-.6-3.1-2.1-3.6-3.5-.1-.4 1.4-1.1 1.2-1.8l-1.2-2.7c-.3-.5-1.8-.3-2.3.3Z" />
        </svg>
        {contactLabel}
      </a>
    )
  function clear() {
    abortRef.current?.abort()
    abortRef.current = null
    setTopics([])
    setHistory([])
    setOfflineDraft(null)
    setInput('')
    inputRef.current?.focus({
      preventScroll: !0,
    })
  }
  React.useEffect(
    () => () => {
      abortRef.current?.abort()
      abortRef.current = null
    },
    [],
  )
  React.useLayoutEffect(() => {
    if (!lastMessage) return
    let e = transcriptRef.current,
      t = e.lastElementChild,
      n = t.previousElementSibling,
      r = () => {
        let r = t.offsetTop - n.offsetTop + t.offsetHeight
        e.style.setProperty('--answer-height', r + 24 + 'px')
        e.scrollTop = Math.min(e.scrollHeight - e.clientHeight, t.offsetTop - 10)
      }
    r()
    let i = new ResizeObserver(r)
    i.observe(t)
    i.observe(n)
    return () => i.disconnect()
  }, [lastMessage])
  async function submit(r) {
    r.preventDefault()
    let i = input.trim()
    if (!i || abortRef.current) return
    let s = projectTurn(topics, i, lang)
    if ((setTopics(s.topics), setInput(''), !online)) {
      setOfflineDraft({
        message: i,
        brief: s.brief,
      })
      return
    }
    let l = history.filter((e) => e.reply).slice(-2),
      d = {
        id: ++messageId.current,
        message: i,
        brief: s.brief,
        reply: s.reply,
      }
    if ((setHistory([...l, d]), s.reply)) return
    let p = new AbortController()
    abortRef.current = p
    let g = setTimeout(() => p.abort(), 23e3),
      _
    try {
      _ = await requestReply(i, lang, l, p.signal, topics)
    } catch {
      _ = {
        error: p.signal.aborted ? 'timeout' : 'unavailable',
      }
    } finally {
      clearTimeout(g)
    }
    abortRef.current === p &&
      ((abortRef.current = null),
      setHistory([
        ...l,
        {
          ...d,
          ..._,
        },
      ]),
      _.error && setInput((e) => e || i))
  }
  return (
    <div
      className={online || hasDraft ? 'atelier-chat live-chat' : 'atelier-chat'}
      role="region"
      aria-label={words.name}
    >
      <picture aria-hidden="true">
        <source
          width="1120"
          height="1400"
          media="(max-width:700px)"
          srcSet={url('art/assistant/pocket.webp')}
        />
        <img
          width="2172"
          height="724"
          loading="lazy"
          fetchPriority="low"
          decoding="async"
          src={url('art/assistant/window.webp')}
          alt={''}
        />
      </picture>
      <div className="chat-air" aria-hidden="true">
        {Array.from(
          {
            length: 16,
          },
          (e, t) => (
            <i
              style={{
                '--n': t,
                left: 5 + ((t * 37) % 89) + '%',
                top: 14 + ((t * 43) % 78) + '%',
              }}
              key={t}
            />
          ),
        )}
      </div>
      <div className="dialogue">
        <div className="chat-top">
          <h2 id="chat-title">{words.name}</h2>
          {online ? hasDraft ? <Sprout /> : contactLink : <span>{words.badge}</span>}
        </div>
        <div className="chat-body">
          <div
            ref={transcriptRef}
            className={lastMessage ? 'chat-log has-chat' : 'chat-log'}
            role="log"
            aria-label={words.name}
            aria-live="polite"
            tabIndex={lastMessage ? 0 : void 0}
          >
            {lastMessage ? (
              history.map((e) => (
                <React.Fragment key={e.id}>
                  <p className="bubble" dir="auto">
                    {e.message}
                  </p>
                  <div className="chat-row">
                    <Sprout />
                    <div
                      dir="auto"
                      className={'reply ' + (e.error ? 'chat-error' : e.reply ? 'answer' : 'thinking')}
                    >
                      {e.error ? words[e.error] : e.reply || words.thinking}
                    </div>
                  </div>
                </React.Fragment>
              ))
            ) : (
              <>
                {offlineMessage && (
                  <p className="bubble" dir="auto">
                    {offlineMessage}
                  </p>
                )}
                <div className="chat-row">
                  <Sprout />
                  <div className="reply">
                    {offlineMessage ? (
                      <>
                        {words.note} {!hasDraft && contactLink}
                      </>
                    ) : (
                      words.hello
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
          {hasDraft && (
            <section className="chat-handoff" aria-live="polite" aria-label={words.draft}>
              <strong>{words.draft}</strong>
              <p dir="auto">{whatsappText(lang, topics)}</p>
              {contactLink}
            </section>
          )}
          <form onSubmit={submit} className="prompt-box" autoComplete="off">
            <input
              ref={inputRef}
              type="text"
              value={input}
              maxLength={240}
              placeholder={words.hint}
              aria-label={words.hint}
              aria-describedby="preview-hint"
              onChange={(e) => setInput(e.target.value)}
            />
            {!online && (
              <span id="preview-hint" className="sr">
                {words.note}
              </span>
            )}
            <button
              disabled={!!pending || !input.trim()}
              type="submit"
              title={submitLabel}
              aria-label={submitLabel}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 16 16"
                fill="currentColor"
                aria-hidden="true"
                shapeRendering="crispEdges"
              >
                <path d="M7 1H9V3H11V5H13V7H15V9H12V7H10V6H9V15H7V6H6V7H4V9H1V7H3V5H5V3H7Z" />
              </svg>
            </button>
          </form>
          {(online || offlineMessage) && (
            <div className="chat-tools">
              {online && (
                <p className="chat-notice" id="preview-hint">
                  {words.privacy}
                </p>
              )}
              {(lastMessage || offlineMessage) && (
                <button type="button" className="chat-reset" onClick={clear}>
                  {words.clear}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
export { Assistant }
