import { vocabulary } from './vocabulary.js'
import { examples } from '../src/pocket.js'
import { journey } from '../src/journey.js'
import { facts, training } from './facts.js'
import { aboutStudies } from '../src/handoff.js'
var lookup = new Map()
var deletions = new Map()
var skip = new Set(
  'funciona quero quando fazer sobre minha minhas nosso nossas aquele aquela quais consigo seria posso poderia comigo pessoa podes criar fazem preciso tengo tienen hacer puedo puedes quiero donde cuanto estas falta porque usted yours about would could these there where which please helps explain again works livre libre'.split(
    ' ',
  ),
)
function variants(token) {
  const keys = [token]
  for (let i = 0; i < token.length; i++) keys.push(token.slice(0, i) + token.slice(i + 1))
  return keys
}
for (const [term, list] of Object.entries(vocabulary)) {
  for (const word of [term, ...list.split(' ')]) {
    lookup.set(word, term)
    if (word.length < 5) continue
    for (const key of variants(word)) {
      if (!deletions.has(key)) deletions.set(key, [])
      deletions.get(key).push(word)
    }
  }
}
function oneEdit(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false
  let i = 0
  while (i < a.length && a[i] === b[i]) i++
  if (a.length > b.length) return a.slice(i + 1) === b.slice(i)
  if (a.length < b.length) return a.slice(i) === b.slice(i + 1)
  return (
    a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] && b[i] === a[i + 1] && a.slice(i + 2) === b.slice(i + 2))
  )
}
function correction2(word) {
  if (word.length < 5 || word.length > 20 || skip.has(word)) return
  let term
  for (const key of variants(word)) {
    for (const target of deletions.get(key) || []) {
      if (!oneEdit(word, target)) continue
      const candidate = lookup.get(target)
      if (term && term !== candidate) return
      term = candidate
    }
  }
  return term
}
function normalize2(value) {
  return (typeof value === 'string' ? value.slice(0, 240) : '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\b(front|back) end\b/g, '$1end')
    .replace(/\bfull stack\b/g, 'fullstack')
    .replace(/\b(seu site|your site|tu web)\b/g, 'showcase')
    .replace(/\b(jogos digitais|juegos digitales|digital games)\b/g, 'profile')
    .replace(/\b(ia aplicada|applied ai)\b/g, 'simulation')
    .replace(/\bfine (tuning|tuned)\b/g, 'finetuning')
    .replace(/\b(?:blue|azul|red)\b/g, (color, at, sentence) =>
      /\b(ink|paint|tintas?|pinturas?|vermelh[oa]|rojo|amarill[oa]|amarel[oa]|yellow|colors?|cores|colores)\b/.test(
        sentence,
      )
        ? 'paint'
        : color,
    )
    .replace(
      /\b(tom de voz|tono de voz|tom da marca|tono de la marca|brand voice|tone of voice|ajuste fino)\b/g,
      'tuning',
    )
    .replace(/\be (mail|commerce)\b/g, 'e$1')
    .replace(/\bwhats? app\b/g, 'whatsapp')
    .replace(/\b(how much|quanto fica|quanto sai|qto fica|cuanto sale)\b/g, 'cost')
    .replace(/\b(how long|quanto tempo|cuanto tiempo|pra quando|prazo de entrega)\b/g, 'deadline')
    .replace(/\b(follow up|quem pediu|quem solicitou|who requested|quien pidio)\b/g, 'followup')
    .replace(
      /\b(quais clientes|que clientes|which clients|who has he worked with)\b/g,
      'portfolio clients',
    )
    .replace(/\b(sem (net|internet|conexao)|sin (internet|conexion)|without internet)\b/g, 'offline')
    .replace(/\b(look up|pesquisar por)\b/g, 'search')
    .replace(/\b(tela cheia|pantalla completa|full screen)\b/g, 'fullscreen')
    .replace(/\balto falante\b/g, 'speaker')
    .replace(
      /\b(bacochina (ia|ai)|esta ia|essa ia|ia daqui|ia aqui|este bot|this ai|este chat|este assistente|este asistente|this assistant)\b/g,
      'chat',
    )
}
var heroLabels = new Set(
  Object.values(examples).flatMap((scene) =>
    [scene.open, scene.request, scene.ask, scene.pay, scene.paid, scene.sale, scene.confirmed].map(
      normalize2,
    ),
  ),
)
var libraryLabels = Object.values(journey).flatMap(({ library }) =>
  Object.values(library).map(normalize2),
)
var libraryStages = new Set(Object.values(journey).flatMap(({ back }) => back.map(normalize2)))
var orderLabels = Object.values(journey).flatMap(({ order }) =>
  [
    order.approach,
    order.label,
    order.question,
    order.status,
    order.eta,
    order.notify,
    order.waiting,
    order.delivered,
  ].map(normalize2),
)
var serviceTitles = new Set(Object.values(journey).map(({ simulation }) => normalize2(simulation)))
var deliveryTerms =
  /\b(pedido|my order|order status|entrega|entregar|entregue|entregado|delivery|delivered|reparto|aviso|avisar|notifica|notification|notify|notificacion|18h)\b/
var index = facts.map((entry) => {
  const counts = new Map()
  for (const term of entry.primary) counts.set(term, 3)
  for (const term of entry.related) counts.set(term, 0.5)
  return {
    ...entry,
    counts,
  }
})
var avgLength = index.reduce((n, doc) => n + doc.counts.size, 0) / index.length
var idf = new Map()
for (const term of Object.keys(vocabulary)) {
  const df = index.filter((d) => d.counts.has(term)).length
  idf.set(term, Math.log(1 + (index.length - df + 0.5) / (df + 0.5)))
}
function termsOf(query) {
  const result = new Map()
  for (const token of new Set(query.split(' '))) {
    const direct = lookup.get(token)
    const term = direct || correction2(token)
    if (term) result.set(term, Math.max(direct ? 1 : 0.72, result.get(term) || 0))
  }
  const has = (...list) => list.some((word) => result.has(word))
  if (
    heroLabels.has(query) ||
    (has('hero', 'game', 'typing', 'demo') &&
      /\b(pix|tenis|sneakers?|shoes|talla|calzado|zapatillas|cart|carrito|carrinho|checkout|tarjeta)\b/.test(
        query,
      ))
  )
    result.set('showcase', 1)
  if (has('game', 'demo')) {
    for (const [key, ordinal] of Object.entries({
      ux: /\b(primeir[oa]|primer|first|1)\b/,
      front: /\b(segund[oa]|second|2)\b/,
      back: /\b(terceir[oa]|tercer[oa]?|third|3)\b/,
      simulation:
        /\b(quart[oa]|cuart[oa]|fourth|4(?! (?:jogos|games|juegos|cenas|scenes|escenas|demos)))\b/,
    }))
      if (ordinal.test(query)) result.set(key, 1.5)
  }
  if (has('tuning', 'model') && has('chat') && !has('game', 'simulation')) {
    result.delete('tuning')
    result.set('chat', 2)
  }
  const phrase = ` ${query} `
  const library =
    libraryStages.has(query) ||
    libraryLabels.some((label) => phrase.includes(` ${label} `)) ||
    has('library', 'book') ||
    (has('game', 'simulation') && has('back'))
  if (library && (has('game') || !has('hire', 'quote', 'adapt', 'projects', 'business'))) {
    result.set('library', has('idle') ? 0.4 : 2)
    result.delete('simulation')
    result.delete('typing')
  } else if (library) {
    result.delete('library')
    result.delete('book')
  }
  if (has('robot') && !has('game', 'shop', 'tracking', 'walking', 'simulation')) {
    if (has('chat')) result.delete('robot')
    else if (has('business', 'clients', 'support', 'automation', 'tuning', 'integration', 'products')) {
      result.delete('robot')
      result.set('chatbot', 1)
    }
  }
  const example =
    serviceTitles.has(query) ||
    orderLabels.some((label) => phrase.includes(` ${label} `)) ||
    /\b(pedido|order) (?:numero |number )?42\b/.test(query)
  const service = has('cost', 'price', 'hire', 'quote', 'integration', 'adapt', 'projects')
  const delivery = has('tracking') || /\b(pedido|my order|order status)\b/.test(query)
  const aiGame =
    has('game') && (deliveryTerms.test(query) || has('ai', 'support', 'rag', 'tuning', 'shop'))
  if (has('showcase', 'library') || (!has('game') && !example && service)) {
    result.delete('simulation')
    result.delete('tracking')
  } else if (example || delivery || aiGame || has('simulation', 'robot')) {
    result.set('simulation', 2.6)
  }
  if (has('phone') && has('game', 'controls', 'joystick', 'touch', 'jump')) {
    result.delete('phone')
    result.set('mobile', 1.3)
  }
  if (
    has('chatbot', 'ai') &&
    has('portfolio', 'web') &&
    !has('business', 'support', 'catalog', 'shop')
  ) {
    result.set('chat', 1.7)
    result.delete('chatbot')
  }
  if (has('night') && !has('cycle', 'bridge', 'music', 'sound')) result.set('lighting', 1)
  if (has('price') && !has('products', 'stock', 'catalog')) {
    result.delete('price')
    result.set('cost', 1.4)
  }
  if (has('cost') && has('stock', 'products', 'catalog') && !has('hire', 'quote')) {
    result.delete('cost')
    result.set('price', 1)
  }
  if (has('cost') && !has('products', 'catalog')) result.set('cost', 2)
  if (
    has('whatsapp') &&
    !has('automation', 'integration', 'chatbot', 'support', 'followup', 'leads', 'model')
  )
    result.set('phone', 1)
  if (has('phone', 'contact', 'email') && has('leads', 'catalog', 'automation', 'followup')) {
    result.set('followup', 1)
    if (has('email')) result.set('email', 0.18)
    if (has('contact')) result.set('contact', 0.18)
  }
  if (has('followup', 'leads') && !has('hero', 'showcase')) result.delete('typing')
  if (has('whatsapp') && has('model')) result.set('chatbot', 1.2)
  if (
    has('clients') &&
    !has('portfolio', 'demo') &&
    has('products', 'support', 'shop', 'catalog', 'stock', 'chatbot', 'retail')
  )
    result.delete('clients')
  if (has('catalog') && !has('library', 'search', 'hero', 'showcase', 'automation', 'send', 'leads'))
    result.set('chatbot', 0.7)
  if (has('followup', 'leads')) result.set('automation', 1.1)
  if (has('showcase')) result.set('showcase', 2.6)
  if (has('technology', 'framework')) result.set('technology', 1.4)
  if (has('game') && result.size > 1) result.set('game', 0.5)
  if (has('web') && result.size === 1) result.set('services', 1)
  if (has('projects') && /\b(comec|comezar|start|inici)/.test(query)) {
    result.delete('hero')
    result.set('services', 1.5)
  }
  if (has('profile') && result.size > 1) result.set('profile', 0.22)
  if (/\b(pixelada|pixelado|pixelated)\b/.test(query)) result.set('front', 1.5)
  if (/\b(tecnologo|formacao|formacion|education|curso tecnico|technologist)\b/.test(query))
    result.set('profile', 1.5)
  if (has('ai') && has('chat', 'rag', 'model', 'privacy')) result.delete('ai')
  return result
}
function score(terms) {
  const scores = new Map()
  for (const doc of index) {
    const norm = 1.2 * (0.4 + (0.6 * doc.counts.size) / avgLength)
    let sum = 0
    for (const [term, weight] of terms) {
      const tf = doc.counts.get(term) || 0
      sum += (weight * idf.get(term) * (tf * 2.2)) / (tf + norm)
    }
    scores.set(doc.id, sum)
  }
  const best = Math.max(...scores.values())
  if (best) for (const [id, value] of scores) scores.set(id, value / best)
  return scores
}
function retrieve({ lang = 'pt', question, history = [], semantic } = {}) {
  const locale = lang === 'en' || lang === 'es' ? lang : 'pt'
  const query = normalize2(question)
  const terms = termsOf(query)
  const scores = score(terms)
  const follow =
    /^(e |y |and |mas |pero |but |what about |entao |depois |como assim|me explica|mais |tambem )/.test(
      query,
    )
  const recent = Array.isArray(history) ? history.slice(-4).filter((h) => h?.role === 'user') : []
  const priorTerms = follow && recent.length ? termsOf(normalize2(recent.at(-1).content)) : null
  const inDemo =
    terms.has('simulation') ||
    (priorTerms?.has('simulation') &&
      (deliveryTerms.test(query) ||
        /\b(chega|llega|arrive|horas?|cuando|when|hoje|today|hoy)\b/.test(query)) &&
      !terms.has('hire') &&
      !terms.has('quote') &&
      !terms.has('cost') &&
      !terms.has('projects'))
  const inLibrary =
    (terms.has('library') && !terms.has('idle')) ||
    (priorTerms?.has('library') &&
      (terms.has('stock') ||
        terms.has('offline') ||
        terms.has('send') ||
        /\b(resposta|respuesta|reply|available|copia|copy|cliente)\b/.test(query)) &&
      !terms.has('products') &&
      !terms.has('shop'))
  const contextWeight = !terms.size ? 1 : follow ? 0.65 : terms.size === 1 ? 0.31 : 0.09
  for (const [i, turn] of recent.slice(-2).reverse().entries()) {
    const prior = score(termsOf(normalize2(turn.content)))
    const weight = contextWeight * (i ? 0.38 : 1)
    for (const [id, value] of prior) scores.set(id, scores.get(id) + weight * value)
  }
  if (terms.has('showcase')) scores.set('hero', 2.5)
  else if (inDemo) scores.set('simulation', 2.5)
  else if (inLibrary) scores.set('back', 2.5)
  else if (
    scores.has(semantic?.id) &&
    Number.isFinite(semantic.confidence) &&
    semantic.confidence > 0.5 &&
    semantic.confidence <= 1
  ) {
    scores.set(semantic.id, scores.get(semantic.id) + 1.28 * semantic.confidence)
  }
  if (!Math.max(...scores.values())) {
    scores.set('profile', 1)
    scores.set('work', 0.8)
  }
  const ranked = [...index].sort((a, b) => scores.get(b.id) - scores.get(a.id))
  const threshold = Math.min(0.5, scores.get(ranked[0].id) * 0.43)
  const studies = aboutStudies(question || '') ? training(locale) : ''
  const lines = []
  let remaining = 1024 - (studies ? studies.length + 1 : 0)
  for (const { id, text } of ranked) {
    if (scores.get(id) < threshold) break
    if (text[locale].length > remaining) continue
    lines.push(text[locale])
    remaining -= text[locale].length + 1
  }
  if (studies) lines.push(studies)
  return lines.join('\n')
}
export { retrieve }
