import { identity } from './content.js'
var projects = {
  saas: [
    /\b(?:saas|sa as|software (?:as a service|como (?:um )?servi[cç]o|como servicio)|(?:sistema|software|plataforma) (?:por assinatura|por suscripcion))\b/,
    'um SaaS',
    'a SaaS platform',
    'un SaaS',
  ],
  platform: [/\b(?:plataformas?|platforms?)\b/, 'uma plataforma', 'a platform', 'una plataforma'],
  portal: [/\b(?:portal|portais|portals|portales)\b/, 'um portal', 'a portal', 'un portal'],
  site: [
    /\b(?:web\s*sites?|sites?|pagina web|pagina de internet|web|sitio web|portfolio (?:online|digital))\b/,
    'um site',
    'a website',
    'una p\xE1gina web',
  ],
  store: [
    /\b(?:e[ -]?commerce|loja (?:online|virtual)|tienda (?:online|virtual|en linea)|online (?:shop|store)|vender (?:(?:meus |mis )?(?:produtos|productos|roupas|servicos) )?(?:online|pela internet|en linea)|sell (?:my products )?online)\b/,
    'uma loja virtual',
    'an online store',
    'una tienda en l\xEDnea',
  ],
  landing: [
    /\b(?:landing(?: page)?|pagina (?:de vendas|de ventas|de captura|de destino)|sales page)\b/,
    'uma landing page',
    'a landing page',
    'una p\xE1gina de destino',
  ],
  app: [
    /\b(?:apps?|aplicativos?|aplicacion(?:es)?|mobile application)\b/,
    'um aplicativo',
    'an app',
    'una aplicaci\xF3n',
  ],
  system: [
    /\b(?:sistemas?|systems?|software|dashboard|painel de gestao|panel de gestion)\b/,
    'um sistema',
    'a software project',
    'un sistema',
  ],
  design: [
    /\b(?:ui|ux|redesign|design de interface|diseno de interfaces?|interface design)\b/,
    'design de interfaces',
    'interface design',
    'dise\xF1o de interfaces',
  ],
  bot: [
    /\b(?:chat[ -]?bots?|bots?|assistente (?:virtual|com ia|de ia)|asistente (?:virtual|de ia|con ia)|(?:ai|virtual) assistant)\b/,
    'um assistente virtual',
    'a virtual assistant',
    'un asistente virtual',
  ],
  automation: [
    /\b(?:automac(?:ao|oes)|automatizar?|automatizacion(?:es)?|automation|automate|automatizado|automated)\b/,
    'automa\xE7\xE3o',
    'automation',
    'automatizaci\xF3n',
  ],
  integration: [
    /\b(?:integrac(?:ao|oes|ion|iones)|integrar|integrate|integrations?|api)\b/,
    'integra\xE7\xE3o de sistemas',
    'systems integration',
    'integraci\xF3n de sistemas',
  ],
}
var sectors = {
  medical: [
    /\b(?:medic[oa]s?|medicina|doctors?|physicians?|doutor(?:a|es|as)?|medical professionals?)\b/,
    'm\xE9dicos',
    'doctors',
    'm\xE9dicos',
  ],
  lawyers: [
    /\b(?:advogad[oa]s?|advocacia|abogad[oa]s?|lawyers?|law firm)\b/,
    'advogados',
    'lawyers',
    'abogados',
  ],
  pet: [
    /\b(?:pet ?shops?|tienda de mascotas|pet stores?)\b/,
    'um pet shop',
    'a pet shop',
    'una tienda de mascotas',
  ],
  garage: [
    /\b(?:oficina(?: mecanica)?|auto repair shop|taller mecanico)\b/,
    'uma oficina mec\xE2nica',
    'an auto repair shop',
    'un taller mec\xE1nico',
  ],
  courses: [
    /\b(?:cursos?(?: on[ -]?line)?|online courses?|e-learning|ead)\b/,
    'cursos online',
    'online courses',
    'cursos en l\xEDnea',
  ],
  bakery: [
    /\b(?:padarias?|bakery|bakeries|panaderias?)\b/,
    'uma padaria',
    'a bakery',
    'una panader\xEDa',
  ],
  cafe: [/\b(?:cafeterias?|cafes?|coffee shop)\b/, 'uma cafeteria', 'a caf\xE9', 'una cafeter\xEDa'],
  fitness: [/\b(?:academias?|gyms?|gimnasios?)\b/, 'uma academia', 'a gym', 'un gimnasio'],
  hotel: [/\b(?:hoteis|hotels?|hoteles|pousada)\b/, 'um hotel', 'a hotel', 'un hotel'],
  dental: [
    /\b(?:dentistas?|dental clinic|dentists?|odontologia|odontolog[oa]s?)\b/,
    'uma cl\xEDnica odontol\xF3gica',
    'a dental clinic',
    'una cl\xEDnica dental',
  ],
  restaurant: [/\b(?:restaurantes?|restaurants?)\b/, 'um restaurante', 'a restaurant', 'un restaurante'],
  pizza: [/\b(?:pizzaria|pizzeria)\b/, 'uma pizzaria', 'a pizzeria', 'una pizzer\xEDa'],
  clinic: [
    /\b(?:clinicas?|consultorios?|clinics?|medical practice)\b/,
    'uma cl\xEDnica',
    'a clinic',
    'una cl\xEDnica',
  ],
  school: [/\b(?:escola|escuela|school)\b/, 'uma escola', 'a school', 'una escuela'],
  property: [
    /\b(?:imobiliaria|inmobiliaria|real estate)\b/,
    'uma imobili\xE1ria',
    'a real estate agency',
    'una inmobiliaria',
  ],
  salon: [
    /\b(?:salao de beleza|salon de belleza|peluqueria|beauty salon)\b/,
    'um sal\xE3o de beleza',
    'a beauty salon',
    'un sal\xF3n de belleza',
  ],
  barber: [
    /\b(?:barbearia|barberia|barber ?shop)\b/,
    'uma barbearia',
    'a barbershop',
    'una barber\xEDa',
  ],
  clothes: [
    /\b(?:roupas?|vestuario|camisetas?|moda (?:feminina|masculina|infantil)|(?:de|para|pra) moda|ropa|clothing|clothes|apparel|fashion|t-shirts?)\b/,
    'uma loja de roupas',
    'a clothing store',
    'una tienda de ropa',
  ],
}
var features = {
  sales: [
    /\b(?:sistema de vendas|controle de vendas|gestao de vendas|sales management|gestion de ventas)\b/,
    'gest\xE3o de vendas',
    'sales management',
    'gesti\xF3n de ventas',
  ],
  records: [
    /\b(?:prontuarios?|medical records?|electronic health records?|historias? clinicas?|expedientes? medicos?)\b/,
    'prontu\xE1rio eletr\xF4nico',
    'electronic medical records',
    'historias cl\xEDnicas electr\xF3nicas',
  ],
  patients: [
    /\b(?:(?:cadastro|gestao) (?:de|dos) pacientes|cadastrar (?:os )?pacientes|patient management|gestion de pacientes)\b/,
    'gest\xE3o de pacientes',
    'patient management',
    'gesti\xF3n de pacientes',
  ],
  telehealth: [
    /\b(?:telemedicina|teleconsultas?|telehealth|telemedicine|video consultations?)\b/,
    'teleconsultas',
    'video consultations',
    'teleconsultas',
  ],
  reminders: [
    /\b(?:lembretes?|lembra(?:r)? (?:o |os |a |as )?(?:pacientes?|clientes?)|reminders?|recordatorios?)\b/,
    'lembretes',
    'reminders',
    'recordatorios',
  ],
  subscriptions: [
    /\b(?:assinaturas?|subscriptions?|suscripciones?|mensalidades?|cobranca recorrente)\b/,
    'assinaturas',
    'subscriptions',
    'suscripciones',
  ],
  support: [
    /\b(?:atendimento|atenc[ií]on al cliente|customer (?:service|support)|responder (?:a |aos? )?(?:meus |os )?clientes)\b/,
    'atendimento ao cliente',
    'customer support',
    'atenci\xF3n al cliente',
  ],
  login: [
    /\b(?:login|autenticacao|autenticacion|sign in|authentication|inicio de sesion)\b/,
    'login',
    'sign-in',
    'inicio de sesi\xF3n',
  ],
  finance: [
    /\b(?:financas|financeir[oa]|financial management|finanzas|gestion financiera)\b/,
    'gest\xE3o financeira',
    'financial management',
    'gesti\xF3n financiera',
  ],
  fleet: [
    /\b(?:frotas?|fleet|flota)\b/,
    'gest\xE3o de frota',
    'fleet management',
    'gesti\xF3n de flotas',
  ],
  tracking: [
    /\b(?:rastreio|rastreamento|order tracking|seguimiento de pedidos)\b/,
    'rastreamento de pedidos',
    'order tracking',
    'seguimiento de pedidos',
  ],
  reports: [/\b(?:relatorios?|reports?|informes?)\b/, 'relat\xF3rios', 'reports', 'informes'],
  orders: [/\b(?:pedidos?|orders?)\b/, 'pedidos online', 'online orders', 'pedidos en l\xEDnea'],
  rag: [
    /\brag\b/,
    'RAG para consulta a documentos',
    'RAG for document retrieval',
    'RAG para consultar documentos',
  ],
  tuning: [/\b(?:fine[ -]?tuning|ajuste fino)\b/, 'fine-tuning', 'fine-tuning', 'fine-tuning'],
  whatsapp: [/\b(?:whats(?:[ -]?app)?|zap)\b/, 'WhatsApp', 'WhatsApp', 'WhatsApp'],
  ai: [
    /\b(?:ia|ai|inteligencia artificial|artificial intelligence)\b/,
    'intelig\xEAncia artificial',
    'AI',
    'inteligencia artificial',
  ],
  crm: [/\bcrm\b/, 'CRM', 'CRM', 'CRM'],
  schedule: [
    /\b(?:agend(?:as?|ar|amentos?)|marcacao de consultas|marcar consultas?|reservas?|reservar|turnos?|citas?|appointments?|booking|reservations?|scheduling)\b/,
    'agendamento online',
    'online booking',
    'reservas en l\xEDnea',
  ],
  catalog: [
    /\b(?:catalogos?|catalog(?:ue)?s?)\b/,
    'cat\xE1logo de produtos',
    'a product catalog',
    'un cat\xE1logo de productos',
  ],
  inventory: [
    /\b(?:estoque|stock|inventario|inventory)\b/,
    'controle de estoque',
    'inventory management',
    'control de inventario',
  ],
  cart: [
    /\b(?:carrinho(?: de compras)?|shopping cart|carrito(?: de compras)?)\b/,
    'carrinho de compras',
    'a shopping cart',
    'carrito de compras',
  ],
  shipping: [
    /\b(?:frete|calculo de envio|shipping costs?|shipping calculator|gastos de envio)\b/,
    'c\xE1lculo de frete',
    'shipping costs',
    'c\xE1lculo de env\xEDo',
  ],
  photos: [
    /\b(?:fotos|product photos?|galeria de imagens|image gallery|galeria de imagenes)\b/,
    'galeria de fotos',
    'a photo gallery',
    'galer\xEDa de fotos',
  ],
  sizes: [
    /\b(?:tamanhos?|numeracoes|sizes?|tallas?)\b/,
    'sele\xE7\xE3o de tamanhos',
    'size selection',
    'selecci\xF3n de tallas',
  ],
  colors: [
    /\b(?:cores|colou?rs|colores)\b/,
    'op\xE7\xF5es de cor',
    'color options',
    'opciones de color',
  ],
  sizeGuide: [
    /\b(?:(?:guia|tabela) de (?:medidas|tamanhos?)|size (?:chart|guide)|(?:guia|tabla) de tallas)\b/,
    'guia de medidas',
    'a size guide',
    'gu\xEDa de tallas',
  ],
  payments: [
    /\b(?:pagamentos?|pagos?|payments?|checkout)\b/,
    'pagamentos online',
    'online payments',
    'pagos en l\xEDnea',
  ],
  pix: [/\bpix\b/, 'pagamento por Pix', 'Pix payments', 'pago por Pix'],
  form: [/\b(?:formularios?|forms?)\b/, 'formul\xE1rios', 'forms', 'formularios'],
  delivery: [/\b(?:delivery|entregas?|domicilio)\b/, 'entregas', 'delivery', 'entregas'],
  menu: [/\b(?:cardapio|menus?)\b/, 'card\xE1pio digital', 'a digital menu', 'un men\xFA digital'],
  chatOrders: [
    /\b(?:pedidos?|orders?)\s+(?:pelo|no|por|via|pelo meu|through|on)\s+(?:whats(?:[ -]?app)?|zap)\b/,
    'pedidos pelo WhatsApp',
    'orders via WhatsApp',
    'pedidos por WhatsApp',
  ],
  leads: [
    /\b(?:leads?|captacao de clientes|captar clientes|captar contatos|captar contactos)\b/,
    'capta\xE7\xE3o de clientes',
    'lead generation',
    'captaci\xF3n de clientes',
  ],
}
var quote =
  /\b(?:orcamentos?|orcamneto|cotacao|(?:quanto|qto) (?:fica|custa|sai|(?:(?:o )?matheus |ele |voce )?cobr[a-z]*)|(?:cobra|cobram|cobraria|fica|sai|e) (?:(?:mt|mto|muito|mais|bem|muy) )?caro|cobra (?:mt|mto|muito)|quotes?|estimate|how much|is (?:he |it |that )?(?:very |too )?expensive|presupuestos?|cotizacion|cuanto (?:cuesta|cobra)|es (?:muy )?caro)\b/
var requests = {
  cost: [
    new RegExp(
      quote.source + '|' + /\b(?:custos?|valor(?:es)?|precos?|costs?|price|pricing|precios?)\b/.source,
    ),
  ],
  time: [
    /\b(?:prazos?|quanto tempo|demora|deadline|timeline|how long|timeframe|plazos?|cuanto tiempo|tarda)\b/,
  ],
}
var dictionary = {
  ...projects,
  ...sectors,
  ...features,
  ...requests,
}
var web = ['site', 'landing', 'store']
var projectTerms = Object.values(projects)
var detailTerms = [...Object.values(sectors), ...Object.values(features)]
function normalize(message) {
  const text = message
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/\S*@\S+|(?:https?:\/\/|www\.)\S+|\b\w+\.[a-z]{2,}\S*/g, ' ')
    .replace(/\bzap(?:[ -]?zap)\b/g, 'zap')
    .replace(/\s+/g, ' ')
    .trim()
  if (
    /\b(?:sass|saaz)\b/.test(text) &&
    !/\b(?:css|scss|estilos?|styles?|preprocessador|preprocessor)\b/.test(text) &&
    /\b(?:um|un|a|an|quero|queria|preciso|criar|crear|quiero|need|want|build|para|pra|for|medicos?|doctors?)\b/.test(
      text,
    )
  )
    return text.replace(/\b(?:sass|saaz)\b/g, 'saas')
  return text
}
var wants =
  /\b(?:queria|quero|preciso|gostaria|pretendo|pensando em|me interessa|tenho interesse|contratar|criar|montar|desenvolver|fazer um|meu projeto|minha empresa|pro meu|pra minha|para minha|para meu|para mim|quiero|quisiera|me gustaria|necesito|para mi|crear|desarrollar|i need|i want|we need|we want|like to|looking for|build|for my|for our|my project)\b/
var draftLink =
  /\b(?:(?:manda|me da|gera|me passa|pode mandar|quero|envia) (?:o |um )?(?:link|rascunho|resumo)|(?:send|give) me (?:a |the )?link|enviame el enlace)\s*[!?.]*$/
var editDraft =
  /\b(?:adicion\w*|coloc\w*|inclu\w*|acrescent\w*|poe|bota|atualiz\w*|add|include|update|agreg\w*|anad\w*|actualiz\w*)\b.{0,80}\b(?:link|mensagem|rascunho|resumo|draft|message|enlace|mensaje|borrador|(?:no|pro) (?:whats(?:[ -]?app)?|zap))\b/
var sendToWhatsapp =
  /\b(?:mandar?|enviar?|envi[ae]|manda|passa|abrir?|abre|gerar?|gera|monta|prepara)\s+(?:(?:o |a |um |uma )?(?:link|mensagem|pedido|resumo|rascunho) )?(?:pro |pra |para |no |pelo |do |de |via )?(?:o |meu |seu )?(?:whats(?:[ -]?app)?|zap)\b/
var meeting =
  /\b(?:(?:agendar|marcar|agendarmos|quero|schedule|book|programar) (?:uma? |a |una? )?(?:reuniao|conversa|call|meeting|reunion)(?: com (?:o )?matheus)?|entrar em contato|falar com (?:o )?matheus|contact matheus|hablar con matheus)\b/
var contact =
  /\b(?:(?:link|numero|contato|contacto|contact|number|me passa|me manda|me da|falar|chamar|chama|conversar|hablar|talk|reach|send me).{0,30}(?:whats(?:[ -]?app)?|zap|matheus)|(?:seu|teu|your|tu|su) (?:whats(?:app)?|zap|email|e-mail|telefone|phone|contato)|(?:zap|whatsapp) (?:do|de) (?:matheus|bacochina))\b/
var resetProject =
  /\b(?:outro projeto|novo projeto|another project|different project|new project|otro proyecto|nuevo proyecto)\b/
var correction =
  /\b(?:na verdade|quis dizer|corrigindo|trocar por|mudei de ideia|melhor (?:um|uma)|em vez de|en realidad|quise decir|actually|i meant|instead)\b/
var projectNoun =
  /\b(?:projeto|proyecto|project|mvp|solucao|solution|solucion|produto digital|digital product)\b/
var estimate = new RegExp(
  quote.source +
    '|' +
    /\b(?:prazos?|timeline|deadline|plazos?|qual (?:e )?o (?:preco|valor|custo))\b/.source,
)
function aboutStudies(message) {
  const text = normalize(message)
  if (
    /\b(?:quais cursos (?:ele|voce|o matheus|fez)|que cursos (?:ele|voce|o matheus|fez|hizo)|what courses did|cursos (?:dele|do matheus))\b/.test(
      text,
    )
  )
    return true
  if (
    wants.test(text) &&
    !/\b(?:matheus|bacochina|formacao dele|sua formacao|his education|su formacion|onde estudou)\b/.test(
      text,
    )
  )
    return false
  return /\b(?:formacao|formacion|education|estudou|estudaste|estudi[oó]|studied|study|studies|estudios|tecnologo|faculdade|degree|graduacao|academic background|diploma|curso tecnico|jogos digitais|digital games|juegos digitales|quais cursos|que cursos (?:ele|voce|fez|hizo)|cursos (?:do matheus|dele|que fez)|what courses)\b/.test(
    text,
  )
}
var capability =
  /\b(?:(?:(?:voce|voces|o matheus|ele) )?(?:faz(?:em)?|cria(?:m)?|desenvolve(?:m)?|consegue(?:m)? (?:criar|desenvolver|fazer))|can you (?:make|build|develop)|puedes (?:crear|desarrollar))\b/
function serviceRequest(text) {
  return (
    capability.test(text) &&
    projectTerms.some(([pattern]) => pattern.test(text)) &&
    detailTerms.some(([pattern]) => pattern.test(text))
  )
}
function informational(text) {
  if (
    aboutStudies(text) ||
    /\b(?:joguinhos?|como jogar|como jogo|como (?:eu )?pulo|joystick|(?:pedido|order) #?42|onde esta meu pedido|where is my order|donde esta mi pedido)\b/.test(
      text,
    )
  )
    return true
  if (/\b(?:contratar|hire|contratarte|entrar em contato)\b/.test(text)) return false
  if (!wants.test(text) && !estimate.test(text) && /\b(?:portfolio|bacochina (?:ai|ia))\b/.test(text))
    return true
  if (
    /\b(?:jogos?|demo|simulacao|simulacion|games?|juegos?|experimento|demonstracao|simulation)\b/.test(
      text,
    ) &&
    !/\b(?:quero (?:criar |fazer )?um jogo|desenvolver um jogo|build a game|crear un juego)\b/.test(text)
  )
    return true
  const [intro] = text.split(/,|\bcomo funciona\b/)
  if (intro !== text && wants.test(intro) && projectTerms.some(([re]) => re.test(intro))) return false
  if (
    /\b(?:o que (?:e|significa)|oq e|qual a diferenca|what (?:is|are|does)|what['’]s|que es|que significa|como funciona|how does|me explica)\b/.test(
      text,
    ) &&
    !estimate.test(text)
  )
    return true
  if (serviceRequest(text)) return false
  if (
    !wants.test(text) &&
    !estimate.test(text) &&
    /\b(?:app|site|website|pagina|plataforma|saas|sistema|bot|api|servicos?|portfolio|chat|matheus|voce|catalogo|produtos?|you|he|tu|el)\b/.test(
      text,
    ) &&
    /\b(?:como |que (?:tipo|tecnologia)|quem |por que |usa |voce (?:faz|cria|trabalha)|o matheus |a ia |qual |quais |how |does |what |which |who |cual |quien |explica )/.test(
      text,
    )
  )
    return true
  return (
    !wants.test(text) &&
    !estimate.test(text) &&
    /\b(?:quem e|quem (?:e )?voce|seu site|esse site|nesse site|deste site|this site|este sitio|your website|qual tecnologia|quais servicos|que servicos|servicos (?:do|de)|privacidade|meus dados|my data|mis datos|salva (?:a|as)|meu pedido|rastreio|where is|what services)\b/.test(
      text,
    )
  )
}
function cleanContact(text) {
  const message = editDraft.test(text)
    ? text
        .replace(/\b(?:esse|este|aquele|meu|o) pedido\b/g, '')
        .replace(/\b(?:no|pro) (?:whats(?:[ -]?app)?|zap)\b/g, '')
    : text
  return message
    .replace(
      /\b(?:rascunho|mensagem|link|resumo|borrador|enlace|mensaje) (?:d[oe]|n[oa]|pro|para o|de|del) (?:whats(?:[ -]?app)?|zap)\b/g,
      '',
    )
    .replace(/\bwhats(?:[ -]?app)? (?:draft|link|message)\b/g, '')
    .replace(sendToWhatsapp, '')
    .replace(meeting, '')
    .replace(/\bbacochina (?:ia|ai)\b/g, '')
    .replace(
      /\b(?:seu|teu|your|tu|su) (?:numero de )?(?:whats(?:app)?|zap)|\b(?:whats(?:app)?|zap) (?:do|de) matheus\b/g,
      '',
    )
    .replace(
      /\b(?:me (?:passa|manda|da)|quero (?:falar|conversar)|falar com (?:o )?matheus|link|numero|contato|send me|hablar con matheus)\b.{0,20}?\b(?:whats(?:app)?|zap)\b/g,
      '',
    )
}
function hasIn(ids, dictionary2) {
  return ids.some((id) => Object.hasOwn(dictionary2, id))
}
function validTopics(value) {
  return (
    Array.isArray(value) &&
    value.length <= Object.keys(dictionary).length &&
    value.every((id) => typeof id === 'string' && Object.hasOwn(dictionary, id)) &&
    new Set(value).size === value.length
  )
}
function collectTopics(previous, raw, lang) {
  const text = cleanContact(raw)
  const topics = new Set(resetProject.test(raw) ? [] : previous)
  const mentioned = new Set()
  const negative =
    lang === 'pt'
      ? /\b(?:nao|sem|dispenso|remover|retirar|tirar|tira|excluir|em vez de)\b/
      : lang === 'es'
        ? /\b(?:no|sin|quitar|eliminar|en vez de)\b/
        : /\b(?:no|not|without|remove|drop|don['’]t|instead of)\b/
  for (const sentence of text.split(/[.;!?\n]+/)) {
    if (informational(sentence.trim())) continue
    let replaced = false
    for (const part of sentence.split(
      /,|\b(?:mas|pero|but|e sim|sino|instead i|agora|ahora|e com|e quero|and with|y con)\b|(?=\b(?:sem|sin|without|nao quero|no quiero|don['’]t want|em vez de|en vez de|instead of)\b)/,
    )) {
      const remove = negative.test(part)
      const matches = Object.keys(dictionary).filter((id) => dictionary[id][0].test(part))
      if (!remove && !replaced && correction.test(raw) && hasIn(matches, projects)) {
        for (const key of Object.keys(projects)) topics.delete(key)
        replaced = true
      }
      for (const id of matches) {
        if (remove) {
          topics.delete(id)
          continue
        }
        if (
          id === 'cost' &&
          /\b(?:catalogo|produtos?|products?|productos?|precos (?:das? |de )?roupas|(?:com|exibir|mostrar) (?:os )?precos)\b/.test(
            part,
          ) &&
          !quote.test(part)
        )
          continue
        if (
          id === 'delivery' &&
          /\b(?:prazo de entrega|plazo de entrega|delivery (?:time|date))\b/.test(part)
        )
          continue
        if (
          id === 'whatsapp' &&
          contact.test(part) &&
          !/\b(?:integrar|integrate|bot|pedidos?)\b/.test(part)
        )
          continue
        if (id === 'sizes' && matches.includes('sizeGuide')) continue
        if (id === 'payments' && matches.includes('pix')) continue
        mentioned.add(id)
        if (topics.has(id)) continue
        if (Object.hasOwn(sectors, id)) for (const name of Object.keys(sectors)) topics.delete(name)
        if (web.includes(id)) for (const name of web) topics.delete(name)
        if (id === 'saas') {
          topics.delete('platform')
          topics.delete('system')
        }
        if ((id === 'system' || id === 'platform') && topics.has('saas')) continue
        topics.add(id)
      }
    }
  }
  if (!topics.has('orders') || !topics.has('whatsapp')) topics.delete('chatOrders')
  return {
    next: [...topics],
    mentioned,
  }
}
var phrases = {
  pt: {
    column: 1,
    hello: 'Oi, Matheus! Queria falar sobre ',
    fallback: 'um projeto',
    for: ' para ',
    details: 'Tenho interesse em ',
    estimate: [
      'Voc\xEA pode me passar um or\xE7amento?',
      'Qual seria o prazo?',
      'Voc\xEA pode estimar o valor e o prazo?',
    ],
  },
  en: {
    column: 2,
    hello: 'Hi Matheus! I\u2019d like to discuss ',
    fallback: 'a project',
    for: ' for ',
    details: 'I\u2019m interested in ',
    estimate: [
      'Could you send me a quote?',
      'How long would it take?',
      'Could you estimate the cost and timeline?',
    ],
  },
  es: {
    column: 3,
    hello: '\xA1Hola, Matheus! Me gustar\xEDa hablar sobre ',
    fallback: 'un proyecto',
    for: ' para ',
    details: 'Me interesa saber m\xE1s sobre ',
    estimate: [
      '\xBFPodr\xEDas darme un presupuesto?',
      '\xBFCu\xE1nto tiempo llevar\xEDa?',
      '\xBFPodr\xEDas estimar el costo y el plazo?',
    ],
  },
}
function showBrief(topics, message, ongoing = false) {
  const text = normalize(message)
  if (/\b(?:e-?mail|telefone|phone)\b/.test(text) && !hasIn(topics, projects)) return false
  if (informational(text) && !text.split(/[.!?;]/).some((s) => wants.test(s) && !informational(s)))
    return false
  if (
    draftLink.test(text) ||
    meeting.test(text) ||
    sendToWhatsapp.test(text) ||
    contact.test(text) ||
    /\b(?:me chama|quero falar com (?:o )?matheus|falar com (?:o )?matheus|link do zap|contact matheus|hablar con matheus)\b/.test(
      text,
    )
  )
    return true
  if (estimate.test(text) || hasIn(topics, requests)) return true
  if (
    hasIn(topics, projects) ||
    hasIn(topics, sectors) ||
    (topics.includes('ai') && topics.includes('support'))
  )
    return true
  return (
    (wants.test(text) &&
      (topics.length > 0 ||
        projectNoun.test(text) ||
        /\b(?:um|uma|un|una|an?|para|pra|for|fazer|criar|automatizar)\b/.test(text))) ||
    (ongoing && topics.length > 0)
  )
}
var messages = {
  pt: {
    clarify: 'O que voc\xEA quer que o projeto fa\xE7a? Pode me contar em uma frase.',
    ready: 'Preparei a mensagem para o Matheus. Confira abaixo antes de enviar.',
    included: 'Esse pedido j\xE1 est\xE1 na mensagem do WhatsApp.',
    update: 'Atualizei a mensagem do WhatsApp com o seu pedido.',
    contact: 'Abra o WhatsApp para revisar a mensagem e falar com o Matheus.',
    cost: 'O pre\xE7o varia conforme as funcionalidades. J\xE1 inclu\xED o pedido de or\xE7amento na mensagem.',
    time: 'O prazo depende do escopo. Inclu\xED essa pergunta na mensagem.',
    both: 'O valor e o prazo dependem do escopo. Inclu\xED as duas perguntas na mensagem.',
  },
  en: {
    clarify: 'What would you like your project to do? A short description is enough.',
    ready: 'I drafted your message to Matheus. Review it below before sending.',
    included: 'That request is already in your WhatsApp message.',
    update: 'I updated your message. You can review it and send it on WhatsApp.',
    contact: 'Open WhatsApp to review your message and talk to Matheus.',
    cost: 'The price depends on the scope. I included a request for a quote.',
    time: 'The timeline depends on the scope. I included that question in the message.',
    both: 'The cost and timeline depend on the scope. I included both questions in the message.',
  },
  es: {
    clarify: '\xBFQu\xE9 quieres lograr con tu proyecto? Puedes cont\xE1rmelo en una frase.',
    ready: 'Prepar\xE9 tu mensaje para Matheus. Rev\xEDsalo antes de enviarlo.',
    included: 'Ese pedido ya est\xE1 en el mensaje de WhatsApp.',
    update: 'Actualic\xE9 tu mensaje. Puedes revisarlo y enviarlo por WhatsApp.',
    contact: 'Abre WhatsApp para revisar tu mensaje y hablar con Matheus.',
    cost: 'El precio depende del alcance. Inclu\xED la solicitud de presupuesto en el mensaje.',
    time: 'El plazo depende del alcance. Inclu\xED tu pregunta en el mensaje.',
    both: 'El precio y el plazo dependen del alcance. Inclu\xED las dos preguntas en el mensaje.',
  },
}
function projectTurn(previous, message, lang) {
  const text = normalize(message)
  const prior = resetProject.test(text) ? [] : previous
  const { next, mentioned } = collectTopics(prior, text, lang)
  const brief = showBrief(next, message, prior.length > 0)
  if (!brief)
    return {
      topics: prior,
      brief: false,
    }
  const changed = next.length !== prior.length || next.some((id) => !prior.includes(id))
  const topics = changed ? next : prior
  const isContact =
    draftLink.test(text) ||
    meeting.test(text) ||
    sendToWhatsapp.test(text) ||
    (contact.test(text) && !/\b(?:e-?mail|telefone|phone)\b/.test(text))
  const costs = mentioned.has('cost') && next.includes('cost')
  const timing = mentioned.has('time') && next.includes('time')
  const t = messages[lang]
  const result = {
    topics,
    brief: true,
  }
  const question =
    capability.test(text) ||
    /\b(?:e-?mail|telefone|phone)\b/.test(text) ||
    /\b(?:como (?:posso|poderia|seria|faco|funciona)|quais?|o que|porque|por que|vale a pena|recomenda|sugere|pode explicar|da pra|e possivel|consegue|posso|tem como|voces? (?:faz|cria|trabalha)|does|can|could|how do|how would|what|which|why|recommend|como puedo|como seria|puedes?|se puede|que recomiendas)\b/.test(
      text,
    )
  if (!next.length && !isContact && !question)
    return {
      ...result,
      reply: t.clarify,
    }
  const editing = editDraft.test(text)
  if ((question || informational(text)) && !isContact && !editing && !costs && !timing) return result
  if (costs || timing) result.reply = costs && timing ? t.both : costs ? t.cost : t.time
  else if (editing && next.length) result.reply = changed ? t.update : t.contact
  else if (isContact) result.reply = t.contact
  else if (changed) result.reply = prior.length ? t.update : t.ready
  else if (next.some((id) => mentioned.has(id))) result.reply = t.included
  return result
}
function whatsappText(lang, topics = []) {
  const t = phrases[lang]
  const list = new Intl.ListFormat(lang)
  const names = (group) =>
    topics.filter((key) => Object.hasOwn(group, key)).map((key) => group[key][t.column])
  const main = names(projects)
  const aiSupport = !main.length && topics.includes('ai') && topics.includes('support')
  if (aiSupport) {
    main.push(
      {
        pt: 'um assistente de IA para atendimento',
        en: 'an AI customer support assistant',
        es: 'un asistente de IA para atenci\xF3n al cliente',
      }[lang],
    )
  }
  let [sector] = names(sectors)
  if (
    topics.includes('clothes') &&
    main.length === 1 &&
    (topics.includes('site') || topics.includes('store'))
  ) {
    main[0] = topics.includes('store')
      ? {
          pt: 'uma loja virtual de roupas',
          en: 'an online clothing store',
          es: 'una tienda de ropa en l\xEDnea',
        }[lang]
      : {
          pt: 'um site de roupas',
          en: 'a clothing website',
          es: 'una p\xE1gina web de ropa',
        }[lang]
    sector = null
  }
  const details = topics
    .filter((key) => Object.hasOwn(features, key))
    .filter((key) => !aiSupport || !['ai', 'support'].includes(key))
    .filter((key) => !topics.includes('chatOrders') || (key !== 'orders' && key !== 'whatsapp'))
    .filter((key) => key !== 'payments' || !topics.includes('pix'))
    .map((key) => features[key][t.column])
  const request = Number(topics.includes('cost')) + 2 * Number(topics.includes('time'))
  const subject = list.format(main.slice(-3)) || t.fallback
  const sentences = [
    (main.length && topics.includes('saas')
      ? {
          pt: 'Oi, Matheus! Quero desenvolver ',
          en: 'Hi Matheus! I\u2019d like to build ',
          es: '\xA1Hola, Matheus! Quiero desarrollar ',
        }[lang]
      : t.hello) +
      subject +
      (sector ? t.for + sector : '') +
      '.',
    details.length && t.details + list.format(details) + '.',
    request
      ? t.estimate[request - 1]
      : main.length || sector
        ? {
            pt: 'Como podemos come\xE7ar?',
            en: 'How can we get started?',
            es: '\xBFC\xF3mo podemos empezar?',
          }[lang]
        : '',
  ]
  return sentences.filter(Boolean).join(' ')
}
function whatsappLink(lang, topics = []) {
  return identity.whatsapp + '?text=' + encodeURIComponent(whatsappText(lang, topics))
}
export { aboutStudies, validTopics, projectTurn, whatsappText, whatsappLink, showBrief, normalize }

export function projectTopics(previous, message, lang) {
  return collectTopics(previous, normalize(message), lang).next
}
