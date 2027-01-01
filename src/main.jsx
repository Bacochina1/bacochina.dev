import './style.css'
import { languages, localeFor, identity, copy, worlds, serviceName, education, copyrightYear } from './content.js'
import { url } from './assets.js'
import { watchCursors } from './cursors.js'
import { watchScroll } from './scroll.js'
import { prepareSound, setMusicScene, playCue } from './sound.js'
import { whatsappLink } from './handoff.js'
import { watchEntrances } from './entrances.js'
import { Stage } from './Stage.jsx'
import { AudioButton } from './AudioButton.jsx'
import { Steps } from './Notebook.jsx'
import { Assistant } from './Assistant.jsx'
import { Pixel } from './Pixel.jsx'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import React from 'react'
import { Globe2, ChevronDown, ArrowUpRight, X, Menu, ArrowDown, ArrowUp } from 'lucide-react'
import * as ReactDOM from 'react-dom/client'
gsap.registerPlugin(useGSAP)
const root = globalThis.document?.getElementById('root')
const AnchorBase = React.createContext('')
function useAnchor() {
  let base = React.useContext(AnchorBase)
  return (t) => base + '#' + t
}
const storageKey = 'bacochina-language'
function saved() {
  try {
    let e = localStorage.getItem(storageKey)
    if (Object.hasOwn(languages, e)) return e
  } catch {}
  return 'auto'
}
function Brand({ light, c: words }) {
  let anchor = useAnchor()
  return (
    <a className="brand" href={anchor('home')} aria-label={'Bacochina · ' + words.home}>
      <img
        width="217"
        height="48"
        src={url('identity/logo' + (light ? '-light' : '') + '.svg')}
        alt="Bacochina"
      />
    </a>
  )
}
function Header({ c: words, lang, preference, setPreference, leave, whatsapp }) {
  let anchor = useAnchor(),
    [menuOpen, setMenuOpen] = React.useState(!1),
    closeMenu = () => setMenuOpen(!1)
  React.useEffect(() => {
    if (!menuOpen) return
    let e = (e) => {
      ;(e.target.closest('header') && e.key !== 'Escape') || closeMenu()
    }
    document.addEventListener('pointerdown', e)
    document.addEventListener('keydown', e)
    document.addEventListener('focusin', e)
    return () => {
      document.removeEventListener('pointerdown', e)
      document.removeEventListener('keydown', e)
      document.removeEventListener('focusin', e)
    }
  }, [menuOpen])
  return (
    <header
      className="wrap"
      onClick={(e) => {
        e.target.closest('a') && (leave(), closeMenu())
      }}
    >
      <Brand c={words} />
      <nav className={menuOpen ? 'show' : ''} id="links" aria-label={words.menu}>
        {['worlds', 'about', 'contact'].map((t, n) => (
          <a href={anchor(t)} key={t}>
            {words.nav[n]}
          </a>
        ))}
      </nav>
      <div className="actions">
        <label className="language">
          <Globe2 size={17} />
          {lang.toUpperCase()}
          <ChevronDown size={14} />
          <select
            aria-label={words.language}
            value={preference}
            onChange={(e) => {
              setPreference(e.target.value)
              closeMenu()
            }}
          >
            <option value="auto">{words.auto}</option>
            {Object.keys(languages).map((e) => (
              <option lang={e} value={e} key={e}>
                {languages[e]}
              </option>
            ))}
          </select>
        </label>
        <a className="primary" target="_blank" rel="noreferrer" href={whatsapp}>
          {words.talk}
          <ArrowUpRight size={19} />
        </a>
        <button
          className="toggle"
          aria-controls="links"
          aria-expanded={menuOpen}
          aria-label={words.menu}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
function Explore({ c: words }) {
  let anchor = useAnchor()
  return (
    <a href={anchor('worlds')} className="explore" aria-label={words.scroll}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <path id="round" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
        </defs>
        <text>
          <textPath href={anchor('round')} textLength="232" lengthAdjust="spacing">
            {words.scroll.toUpperCase()}
            {' · '}
            {words.scroll.toUpperCase()}
            {' ·'}{' '}
          </textPath>
        </text>
      </svg>
      <ArrowDown strokeWidth={1.4} />
    </a>
  )
}
function App({ route = '', year = copyrightYear }) {
  let localized = !!route,
    [anchorBase, setAnchorBase] = React.useState(route ? './' + route + '/' : ''),
    anchor = (e) => anchorBase + '#' + e
  React.useEffect(watchCursors, [])
  React.useEffect(watchScroll, [])
  React.useLayoutEffect(() => {
    if (!location.hash) return
    let e = document.getElementById(location.hash.slice(1))
    e &&
      e.scrollIntoView({
        behavior: 'instant',
        block: e.tagName === 'ARTICLE' ? 'center' : 'start',
      })
  }, [])
  let [preference, setPreference] = React.useState(route || 'auto'),
    [browserLanguages, setBrowserLanguages] = React.useState(null)
  React.useLayoutEffect(() => {
    if (localized) setAnchorBase(location.pathname + location.search)
    else {
      let e = root.querySelector('#home[data-locale-pending] header')
      e && getComputedStyle(e).visibility === 'visible' && root.setAttribute('data-intro-complete', '')
      setPreference(saved())
      setBrowserLanguages(navigator.languages || [navigator.language])
    }
  }, [])
  let [activeScene, setScene] = React.useState(null)
  React.useEffect(() => {
    let e = (e) => {
      e.repeat || prepareSound()
    }
    window.addEventListener('pointerdown', e, !0)
    window.addEventListener('keydown', e, !0)
    return () => {
      window.removeEventListener('pointerdown', e, !0)
      window.removeEventListener('keydown', e, !0)
    }
  }, [])
  React.useEffect(() => {
    setMusicScene(activeScene)
    activeScene && activeScene !== 'hero' && playCue('enter')
  }, [activeScene])
  let lang = localeFor(browserLanguages ?? ['pt'], preference),
    [topics, setTopics] = React.useState([])
  React.useLayoutEffect(() => {
    setTopics((e) => (e.length ? [] : e))
  }, [lang])
  let draftURL = React.useMemo(() => whatsappLink(lang, topics), [lang, topics]),
    contactURL = topics.length ? draftURL : identity.whatsapp
  useGSAP(
    () => {
      let e = gsap.matchMedia()
      e.add(
        {
          all: 'all',
          animate: 'screen and (prefers-reduced-motion: no-preference) and (forced-colors: none)',
        },
        ({ conditions }) => watchEntrances(root, conditions.animate),
      )
      return () => e.revert()
    },
    {
      scope: root,
      dependencies: [lang],
      revertOnUpdate: !0,
    },
  )
  let words = copy[lang]
  React.useLayoutEffect(() => {
    document.documentElement.lang = words.lang
  }, [words.lang])
  function changeLanguage(e) {
    try {
      e === 'auto' ? localStorage.removeItem(storageKey) : localStorage.setItem(storageKey, e)
    } catch {}
    if (localized) {
      let t = new URL(e === 'auto' ? './' : e + '/', document.baseURI)
      t.hash = location.hash
      location.assign(t)
    } else setPreference(e)
  }
  React.useEffect(() => {
    let e = () => setBrowserLanguages(navigator.languages || [navigator.language])
    window.addEventListener('languagechange', e)
    return () => window.removeEventListener('languagechange', e)
  }, [])
  React.useEffect(() => {
    document.title = words.seoTitle
    for (let e of document.querySelectorAll(
      'meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]',
    ))
      e.content = words.description
    for (let e of document.querySelectorAll('meta[property="og:title"],meta[name="twitter:title"]'))
      e.content = words.seoTitle
    let e = document.querySelector('meta[property="og:locale"]')
    e &&
      (e.content = {
        'pt-BR': 'pt_BR',
        en: 'en_US',
        es: 'es_ES',
      }[words.lang])
    let t = document.getElementById('person-schema')
    if (t) {
      let e = JSON.parse(t.textContent)
      e['@type'] === 'Person' &&
        ((e.description = words.description),
        (e.mainEntityOfPage.inLanguage = words.lang),
        (e.makesOffer = [
          ...worlds.map((e, t) => [serviceName(e, lang), words.list[t][1]]),
          ...words.services,
        ].map(([e, t]) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: e,
            description: t,
          },
        }))),
        (t.textContent = JSON.stringify(e)))
    }
  }, [words])
  function renderStage(e, t) {
    let n = worlds[worlds.findIndex((t) => t.id === e) + 1]?.id
    return (
      <Stage
        nextId={n}
        id={e}
        c={words}
        title={t}
        active={activeScene === e}
        setScene={setScene}
        key={e}
      />
    )
  }
  return (
    <AnchorBase.Provider value={anchorBase}>
      <a className="skip" href={anchor('worlds')}>
        {words.skip}
      </a>
      <AudioButton lang={lang} />
      <main>
        <section
          id="home"
          className={activeScene === 'hero' ? 'hero writing' : 'hero'}
          data-in-view={''}
          data-locale-pending={!localized && !browserLanguages ? '' : void 0}
        >
          <Header
            c={words}
            lang={lang}
            preference={preference}
            whatsapp={contactURL}
            setPreference={changeLanguage}
            leave={() => setScene(null)}
          />
          <div className="intro">
            <h1>
              <span>
                <span>{words.title[0]}</span>
              </span>{' '}
              <span>
                <span>{words.title[1]}</span>
              </span>
            </h1>
            <p>{words.subtitle}</p>
          </div>
          {renderStage('hero', words.type)}
          {activeScene !== 'hero' && <Explore c={words} />}
        </section>
        <section id="worlds" className="wrap">
          <div className="section-heading">
            <h2>{words.chapter}</h2>
            <div className="instructions desktop">
              <span>
                <kbd>{'←'}</kbd>
                <kbd>{'→'}</kbd>
                {words.move}
              </span>
              <span>
                <kbd>{'↑'}</kbd>
                {words.jump}
              </span>
            </div>
            <span className="touch">{words.touch}</span>
          </div>
          <p className="story-intro">
            <span>{words.storyIntro}</span>
          </p>
          <div className="worlds-grid">
            {worlds.map(({ id }, t) => (
              <article id={id} key={id}>
                <div className="caption">
                  <h3>
                    {words.list[t][0]} <span>{serviceName(worlds[t], lang)}</span>
                  </h3>
                  <p>{words.list[t][1]}</p>
                  <Steps id={id} lang={lang} />
                </div>
                {renderStage(id, words.list[t][0])}
              </article>
            ))}
          </div>
        </section>
        <section id="automation" className="wrap" aria-labelledby="chat-title">
          <Assistant lang={lang} topics={topics} setTopics={setTopics} href={draftURL} key={lang} />
        </section>
        <section id="about" className="wrap">
          <div className="section-heading">
            <h2>{words.about}</h2>
          </div>
          <div className="about-copy">
            <div>
              <h3>{words.bio}</h3>
              <p>{words.story}</p>
            </div>
            <div className="studies">
              <h3>{words.education}</h3>
              <ol>
                {education.map((e, t) => (
                  <li key={e.start}>
                    {t ? (
                      <Pixel />
                    ) : (
                      <svg
                        aria-hidden="true"
                        width="28"
                        height="24"
                        viewBox="0 0 28 24"
                        shapeRendering="crispEdges"
                      >
                        <path fill="#15382d" d="M2 1h24v2h2v16h-2v1H17v1h5v2H6v-2h5v-1H2v-1H0V3h2z" />
                        <path fill="#fff3cc" d="M2 3h24v14H2z" />
                        <path fill="#9cbbaa" d="M2 3h24v2H2zm0 12h24v2H2z" />
                        <path
                          fill="#1c4634"
                          d="M8 7h2v2H8v2H6v-2h2zM8 11h2v2H8zm10-4h2v2h2v2h-2v2h-2v-2h2V9h-2z"
                        />
                        <path fill="#b14c22" d="M14 6h2v4h-2v4h-2v-4h2z" />
                      </svg>
                    )}
                    <span>{e[lang]}</span>
                    <small>
                      <time>{e.start}</time>
                      {'–'}
                      <time>{e.end}</time>
                    </small>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
        {renderStage('bridge', words.bridge)}
      </main>
      <footer id="contact">
        <div className="wrap">
          <div className="contact-main">
            <div className="brief">
              <h2>
                {words.contact[0]}
                <br />
                {words.contact[1]}
              </h2>
              <p>{words.brief}</p>
            </div>
            <div className="contacts">
              <a
                target="_blank"
                rel="noreferrer"
                className="primary"
                href={contactURL}
                aria-label={words.quote + ' ' + identity.phone}
              >
                {words.quote}
                <ArrowUpRight size={21} />
              </a>
              <a href={'mailto:' + identity.email}>
                {identity.email}
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
          <div className="bottom">
            <Brand light={!0} c={words} />
            <span>
              {'© '}
              {year}
              {' Bacochina'}
            </span>
            <a href={anchor('home')}>
              {words.top}
              <ArrowUp size={16} />
            </a>
          </div>
        </div>
      </footer>
    </AnchorBase.Provider>
  )
}
if (root) {
  let e = document.documentElement.dataset.locale,
    t = <App route={Object.hasOwn(languages, e) ? e : ''} year={root.dataset.year} />
  root.hasChildNodes() ? (0, ReactDOM.hydrateRoot)(root, t) : (0, ReactDOM.createRoot)(root).render(t)
}
export { App }
