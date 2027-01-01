import test from 'node:test'
import assert from 'node:assert/strict'
import { identity } from '../src/content.js'
import { projectTopics, whatsappLink, showBrief, projectTurn, whatsappText } from '../src/handoff.js'

function draft(lang, ...messages) {
  const topics = messages.reduce((prev, text) => projectTopics(prev, text, lang), [])
  const link = new URL(whatsappLink(lang, topics))
  assert.equal(link.origin + link.pathname, identity.whatsapp)
  assert.deepEqual([...link.searchParams.keys()], ['text'])
  assert.equal(link.hash, '')
  return link.searchParams.get('text')
}

test('the brief keeps earlier project details beyond the chat context window', () => {
  const text = draft('pt', 'Preciso de um site para a minha clínica', 'agendamento online',
    'pode usar o WhatsApp?', 'como ficam os prazos?', 'e o valor?')
  assert.match(text, /um site para uma clínica.*agendamento online e WhatsApp.*valor e o prazo/)
})

test('a clothing website and an informal price question go straight into one stable WhatsApp link', () => {
  const ask = 'ele cobra mt caro? queria um site de roupas'
  const first = projectTurn([], ask, 'pt')
  assert.match(first.reply, /orçamento/)
  const expected = 'Oi, Matheus! Queria falar sobre um site de roupas. Você pode me passar um orçamento?'
  assert.equal(draft('pt', ask), expected)
  for (const price of ['ele cobra mto caro?', 'é muito caro?', 'quanto ele cobra?', 'qual o valor do site?']) {
    assert.equal(draft('pt', price, 'queria um site de roupas'), expected)
    assert.equal(draft('pt', 'queria um site de roupas', price), expected)
  }
  for (const text of ['queria um site de roupas', 'roupas', 'site de roupas?', 'coloca isso no link do WhatsApp', 'adiciona isso no zap']) {
    const turn = projectTurn(first.topics, text, 'pt')
    assert.ok(turn.brief && turn.reply, text)
    assert.deepEqual(turn.topics, first.topics)
    assert.equal(whatsappText('pt', turn.topics), expected)
  }
})

test('the visitor can refine and correct a WhatsApp draft, without adding WhatsApp as a feature', () => {
  const first = projectTurn([], 'queria um site de roupas', 'pt')
  const additions = projectTurn(first.topics, 'coloca no rascunho do WhatsApp carrinho e pagamento por Pix', 'pt')
  const link = whatsappLink('pt', additions.topics)
  const message = new URL(link).searchParams.get('text')
  assert.match(message, /site de roupas.*carrinho de compras e pagamento por Pix/)
  assert.doesNotMatch(message, /WhatsApp|pagamentos online|orçamento/)
  const repeated = projectTurn(additions.topics, 'queria um site de roupas', 'pt')
  assert.ok(repeated.reply)
  assert.equal(whatsappLink('pt', repeated.topics), link)
  const updated = projectTurn(repeated.topics, 'sem Pix e com catálogo e guia de medidas', 'pt')
  const text = whatsappText('pt', updated.topics)
  assert.match(text, /site de roupas.*carrinho de compras.*catálogo.*guia de medidas/)
  assert.doesNotMatch(text, /Pix|tamanhos/)
  const corrected = projectTurn(updated.topics, 'na verdade é para uma padaria', 'pt')
  assert.match(whatsappText('pt', corrected.topics), /site para uma padaria/)
  assert.doesNotMatch(whatsappText('pt', corrected.topics), /roupas/)
  assert.deepEqual(projectTurn(corrected.topics, 'outro projeto, um app', 'pt').topics, ['app'])
})

test('catalog prices do not request a quote and an online clothing store is described once', () => {
  const store = 'Quero uma loja virtual de roupas com catálogo de produtos e preços'
  const text = draft('pt', store)
  assert.match(text, /uma loja virtual de roupas.*catálogo/)
  assert.doesNotMatch(text, /orçamento|loja virtual para uma loja/)
  assert.doesNotMatch(draft('pt', 'um site de roupas com preços e fotos'), /orçamento/)
  assert.match(draft('pt', 'quanto custa um site de roupas com catálogo?'), /catálogo.*orçamento/)
  assert.match(draft('en', 'How much for a clothing website?'), /clothing website.*quote/)
  assert.match(draft('es', '¿Cuánto cuesta una página web de ropa?'), /página web de ropa.*presupuesto/)
})
test('only reviewed phrases can enter the draft', () => {
  const clean = draft('pt', 'Quero um aplicativo com Pix')
  const secrets = 'Sou Carlos Nunes, id 347.222.888-33, chame o +55 18 93456-1234 em clínica@CRM.test'
  const poison = 'https://outra.test?text=loja&api=abc#app senha privada ABcd1234'
  assert.equal(draft('pt', 'Quero um aplicativo com Pix', secrets, poison), clean)
  assert.doesNotMatch(clean, /Carlos|347|93456|privada|https:|clinic|CRM|ABcd1234/)
  assert.equal(whatsappLink('pt', ['a raw note', '__proto__']), whatsappLink('pt'))
})
test('a correction replaces a web project and can opt out of a feature', () => {
  const text = draft('pt', 'Quero um site com WhatsApp e IA', 'Na verdade uma loja virtual sem IA')
  assert.match(text, /uma loja virtual.*WhatsApp/)
  assert.doesNotMatch(text, /um site|inteligência artificial/)
  assert.equal(draft('pt', 'Site para escola', 'Outro projeto, quero um aplicativo'),
    draft('pt', 'Quero um aplicativo'))
})
test('the localized draft asks for estimates only when requested', () => {
  assert.match(draft('en', 'An app for a restaurant', 'A digital menu and online payments', 'How much?'),
    /an app for a restaurant.*online payments and a digital menu.*quote/)
  assert.match(draft('es', 'Una página web para mi escuela', 'Con formularios y CRM', '¿Cuánto tiempo tarda?'),
    /una página web para una escuela.*CRM y formularios.*Cuánto tiempo/)
  assert.doesNotMatch(draft('pt', 'Preciso de um chatbot'), /orçamento|valor|prazo/)
})
test('empty and unrelated conversations stay generic', () => {
  assert.equal(draft('pt', 'Olá', 'Qual é o WhatsApp do Matheus?'), draft('pt'))
  assert.match(draft('pt'), /Oi, Matheus.*um projeto/)
  assert.match(draft('en'), /Hi Matheus.*a project/)
  assert.match(draft('es'), /Hola, Matheus.*un proyecto/)
})
test('restaurant project details remain readable and WhatsApp orders require an explicit request', () => {
  const site = 'Um site de restaurante'
  const intent = projectTopics([], site, 'pt')
  assert.equal(showBrief(intent, site), true)
  assert.equal(showBrief(intent, 'Como funciona o jogo da biblioteca?', true), false)
  assert.equal(showBrief(intent, 'O que é um site?'), false)
  assert.match(draft('pt', site), /um site para um restaurante\. Como podemos começar\?/)
  const menu = 'Com cardápio digital e pedidos pelo WhatsApp'
  assert.match(draft('pt', site, menu, 'qual o valor?'), /cardápio digital e pedidos pelo WhatsApp.*orçamento/)
  assert.doesNotMatch(draft('pt', site, menu, 'sem WhatsApp'), /WhatsApp/)
  assert.doesNotMatch(draft('pt', site, 'pedidos', 'Contato pelo WhatsApp'), /pedidos pelo WhatsApp/)
})

test('a medical SaaS starts a project immediately, then reflects only requested features', () => {
  let topics = []
  for(const message of ['queria um sass de medico','com agendamento e Pix', 'sem Pix e com prontuário', 'e o prazo?', 'pode mandar pro zapzap?']){
    const turn=projectTurn(topics,message,'pt')
    assert.ok(turn.brief && turn.reply,message)
    topics = turn.topics
  }
  const brief = whatsappText('pt',topics)
  assert.match(brief,/um SaaS para médicos.*agendamento online e prontuário eletrônico.*prazo/)
  assert.doesNotMatch(brief,/Pix|WhatsApp|curso|orçamento/)
  assert.deepEqual(projectTurn(topics,'Novo projeto, uma loja virtual','pt').topics,['store'])
  assert.deepEqual(projectTurn([], 'Um site para vender meus produtos online','pt').topics,['store'])
})
test('questions, course products and portfolio demos stay distinct',()=>{
  const product=projectTurn([], 'Quero uma plataforma de cursos','pt')
  assert.deepEqual(product.topics,['platform','courses'])
  for(const message of ['qual a formação dele?', 'quero saber quais cursos ele fez','O que é RAG?', 'o que é um SaaS?', 'O que é Sass e CSS?', 'Como funciona o jogo da biblioteca?', 'Quem é o Matheus?', 'Como está o pedido #42?']){
    const turn=projectTurn(['site'],message,'pt')
    assert.deepEqual(turn,{topics:['site'],brief:false},message)
  }
  const question=projectTurn([], 'Você faz sites para médicos?', 'pt')
  assert.deepEqual(question,{topics:['site','medical'],brief:true})
  assert.deepEqual(projectTurn([], 'Quero um site pra minha clínica, tipo um portfólio', 'pt').topics,['site','clinic'])
  assert.deepEqual(projectTurn(['site'],'me manda o link','pt').topics,['site'])
})
test('the same WhatsApp flow covers all locales, including product typos and course-free drafts',()=>{
  for(const [lang,message,pattern] of [
    ['pt','queria um sass de medico',/um SaaS para médicos/],
    ['es','quiero un SaaS para médicos',/un SaaS para médicos/],
    ['en','I need a SaaS for doctors',/a SaaS platform for doctors/],
  ]){
    const result = projectTurn([],message,lang)
    assert.ok(result.brief && result.reply)
    assert.deepEqual(result.topics,['saas','medical'])
    assert.match(whatsappText(lang,result.topics),pattern)
  }
})

test('contact requests avoid adding booking as a feature and mixed questions keep their draft', () => {
  const {topics,brief,reply}=projectTurn(['site'],'quero agendar uma reunião com o Matheus','pt')
  assert.deepEqual(topics,['site'])
  assert.ok(brief && reply)
  assert.deepEqual(projectTurn([], 'Eu quero um site, como funciona?', 'pt'),{topics:['site'],brief:true})
  assert.equal(projectTurn([], 'Qual seu e-mail?', 'pt').brief,false)
  assert.match(draft('pt','Queria uma IA de atendimento'),/assistente de IA para atendimento/)
})
