import { journey } from '../src/journey.js'
import { education, identity, copy } from '../src/content.js'
function fact(id, primary, related, pt2, en2, es2) {
  return {
    id,
    primary: primary.split(' '),
    related: related.split(' '),
    text: {
      pt: pt2,
      en: en2,
      es: es2,
    },
  }
}
var { pt, en, es } = journey
function training(lang) {
  const [systems, games] = education
  const period = (course) => course[lang] + ' (' + course.start + '\u2013' + course.end + ')'
  if (lang === 'pt') return 'Matheus Bacochina fez o ' + period(systems) + ' e o ' + period(games) + '.'
  if (lang === 'es')
    return (
      'Los estudios de Matheus Bacochina incluyen el ' + period(systems) + ' y el ' + period(games) + '.'
    )
  return (
    'Matheus Bacochina\u2019s studies included the ' +
    period(systems) +
    ' and the ' +
    period(games) +
    '.'
  )
}
var contact2 = identity.phone + ' \xB7 ' + identity.email
var facts = [
  fact(
    'profile',
    'profile services developer sales full',
    'business design web app custom automation ai',
    'Matheus Bacochina \xE9 designer UI/UX e desenvolvedor full stack. Cria sites de vendas, aplicativos, sistemas sob medida, integra\xE7\xF5es e automa\xE7\xF5es de atendimento com IA. Primeiro procura entender como os clientes chegam e quais tarefas tomam tempo da equipe.',
    'Matheus Bacochina is a UI/UX designer and full-stack developer. He builds sales websites, apps, custom software, integrations and AI automations. He starts by understanding how customers find a business and which tasks take up the team\u2019s time.',
    'Matheus Bacochina es dise\xF1ador UI/UX y desarrollador full stack. Crea webs de ventas, aplicaciones, sistemas a medida, integraciones y automatizaciones con IA. Primero busca entender c\xF3mo llegan los clientes y qu\xE9 tareas le quitan tiempo al equipo.',
  ),
  fact(
    'scope',
    'quote deadline hire cost',
    'contact budget business',
    'O portf\xF3lio n\xE3o publica tabela de pre\xE7os nem prazo fixo. Para or\xE7amento e prazo, o visitante explica pelo WhatsApp de Matheus o que precisa melhorar e o que j\xE1 usa. O escopo depende desses detalhes. O chat n\xE3o fecha contratos nem envia solicita\xE7\xF5es.',
    'The portfolio gives no fixed price or timeline. For a quote or a deadline, visitors can tell Matheus on WhatsApp what needs to improve and what they use today. The scope depends on those details. The chat cannot hire him or send a request.',
    'El portafolio no publica tarifas ni plazos fijos. Para pedir presupuesto y plazo, la persona puede contarle a Matheus por WhatsApp qu\xE9 necesita mejorar y qu\xE9 usa hoy. El alcance depende de esos detalles. El chat no contrata ni env\xEDa solicitudes.',
  ),
  fact(
    'contact',
    'contact phone email',
    'whatsapp hire',
    '\u201CFalar com Matheus\u201D ou \u201CAbrir no WhatsApp\u201D abre um rascunho no WhatsApp com os temas do projeto identificados no chat. Voc\xEA revisa e decide se envia. No rodap\xE9, \u201C' +
      copy.pt.quote +
      '\u201D abre o WhatsApp direto. Contato oficial \xB7 ' +
      contact2,
    '\u201CTalk to Matheus\u201D or \u201COpen WhatsApp\u201D opens a WhatsApp draft based on project topics mentioned in chat. You review it and decide whether to send it. \u201C' +
      copy.en.quote +
      '\u201D in the footer opens WhatsApp directly. Official contact \xB7 ' +
      contact2,
    '\u201CHablar con Matheus\u201D o \u201CAbrir WhatsApp\u201D abre un borrador en WhatsApp con los temas del proyecto mencionados en el chat. Lo revisas y decides si lo env\xEDas. \u201C' +
      copy.es.quote +
      '\u201D al pie abre WhatsApp directamente. Contacto oficial \xB7 ' +
      contact2,
  ),
  fact(
    'work',
    'portfolio demo clients game',
    'profile projects services',
    'Os quatro jogos s\xE3o independentes. No ateli\xEA, voc\xEA usa cores para trabalhar a interface (UI/UX). Em Costa Azul, monta um site (front-end). Na biblioteca, o back-end consulta o cat\xE1logo e voc\xEA responde ao cliente. Na loja, voc\xEA segue a seta at\xE9 o rob\xF4 e pede \xE0 IA um aviso de entrega. S\xE3o exemplos fict\xEDcios e n\xE3o comprovam entregas a clientes.',
    'Play the four demos in any order. Use color to design an interface in the studio (UI/UX). Build a site in Blue Coast (front-end). At the library, the back end checks the catalog and you reply to a customer. Follow the arrow to the store robot and ask the AI for a delivery alert. These fictional examples do not document client work.',
    'Puedes abrir los cuatro juegos en cualquier orden. En el taller dise\xF1as una interfaz con colores (UI/UX). En Costa Azul creas una web (front-end). En la biblioteca, el back-end consulta el cat\xE1logo y t\xFA respondes al cliente. En la tienda sigues la flecha hasta el robot y pides a la IA un aviso de entrega. Son ejemplos ficticios y no acreditan trabajos para clientes.',
  ),
  fact(
    'design',
    'ux design button paint gallery',
    'game jump',
    'UI/UX ajuda as pessoas a entender o que fazer na tela. No ateli\xEA, toque nas tintas ou pule para pegar as tr\xEAs cores (' +
      pt.labels.ux.join(', ') +
      '). Elas colorem a cena e o painel, que mostra como texto, tamanho e cor orientam o toque. O bot\xE3o passa de \u201COK\u201D a \u201C' +
      pt.see +
      '\u201D, deixando claro o que vai abrir. Toque nele para ver as obras.',
    'UI/UX helps people understand what to do on a screen. In the studio, tap or jump to collect the paints (' +
      en.labels.ux.join(', ') +
      '). Each adds color to the scene and the panel, which shows how wording, size and color guide a tap. The button changes from \u201COK\u201D to \u201C' +
      en.see +
      '\u201D to show what opens. Tap it to see the artwork.',
    'El dise\xF1o UI/UX ayuda a entender qu\xE9 hacer en la pantalla. En el taller, toca las pinturas o salta para recoger los tres colores (' +
      es.labels.ux.join(', ') +
      '). Cada uno da color al escenario y al panel, que muestra c\xF3mo el texto, el tama\xF1o y el color gu\xEDan el toque. El bot\xF3n pasa de \xABOK\xBB a \xAB' +
      es.see +
      '\xBB para indicar qu\xE9 se abrir\xE1. T\xF3calo para ver las obras.',
  ),
  fact(
    'front',
    'front coast lighting photo',
    'button night web sketch',
    'Matheus usa o front-end para transformar um projeto visual em uma p\xE1gina interativa. Em ' +
      pt.title +
      ', toque na paisagem pixelada ou em \u201C' +
      pt.start +
      '\u201D. A p\xE1gina se monta automaticamente com imagem, texto e link. \u201C' +
      pt.night +
      '\u201D acende as luzes da cidade e \u201C' +
      pt.day +
      '\u201D devolve a luz do dia.',
    'Matheus turns visual designs into interactive web pages through front-end development. In ' +
      en.title +
      ', tap the pixelated landscape or \u201C' +
      en.start +
      '\u201D. The page automatically assembles an image, text and a link. \u201C' +
      en.night +
      '\u201D lights up the town. \u201C' +
      en.day +
      '\u201D restores daylight.',
    'En el front-end, Matheus transforma un dise\xF1o en una p\xE1gina interactiva. En ' +
      es.title +
      ', toca el paisaje pixelado o \xAB' +
      es.start +
      '\xBB. La p\xE1gina se arma autom\xE1ticamente con imagen, texto y enlace. \xAB' +
      es.night +
      '\xBB enciende las luces de la ciudad y \xAB' +
      es.day +
      '\xBB devuelve la luz del d\xEDa.',
  ),
  fact(
    'back',
    'back library book',
    'data search game catalog',
    `Na biblioteca, um cliente pergunta \u201C${pt.library.question}\u201D Toque em \u201C${pt.library.check}\u201D. O personagem vai \xE0 estante e a API do back-end consulta o cat\xE1logo. Quando o livro aparecer, toque em \u201C${pt.library.send}\u201D. Ele volta ao balc\xE3o e o cliente recebe a resposta \u201C${pt.library.reply}\u201D O HTML offline usa os mesmos dados fict\xEDcios. A cena n\xE3o envia mensagens externas nem faz empr\xE9stimos reais.`,
    `In the library, a customer asks \u201C${en.library.question}\u201D Tap \u201C${en.library.check}\u201D. The character walks to the shelf and the back-end API checks the catalog. When the book appears, tap \u201C${en.library.send}\u201D. The character returns to the desk and the customer gets the reply \u201C${en.library.reply}\u201D The offline HTML uses the same fictional data. The game sends no external messages and makes no real loans.`,
    `En la biblioteca, un cliente pregunta \xAB${es.library.question}\xBB Toca \xAB${es.library.check}\xBB. El personaje va a la estanter\xEDa y la API del back-end consulta el cat\xE1logo. Cuando aparezca el libro, pulsa \xAB${es.library.send}\xBB. El personaje vuelve al mostrador y el cliente recibe la respuesta \xAB${es.library.reply}\xBB El HTML sin conexi\xF3n usa los mismos datos ficticios. El juego no env\xEDa mensajes externos ni hace pr\xE9stamos reales.`,
  ),
  fact(
    'simulation',
    'simulation tracking robot',
    'ai support demo',
    `Em \u201C${pt.simulation}\u201D, toque em \u201C${copy.pt.play}\u201D. Siga a seta at\xE9 o rob\xF4 da loja ou toque em \u201C${pt.order.approach}\u201D. A conversa abre quando voc\xEA chega. Toque em \u201C${pt.order.question}\u201D para a IA rastrear o pedido #42. Ela responde \u201C${pt.order.answer}\u201D Toque em \u201C${pt.order.notify}\u201D para receber o aviso \u201C${pt.order.delivered}\u201D A simula\xE7\xE3o \xE9 local e usa dados fict\xEDcios. Nenhuma mensagem \xE9 enviada.`,
    `In \u201C${en.simulation}\u201D, tap \u201C${copy.en.play}\u201D. Follow the arrow to the store robot or tap \u201C${en.order.approach}\u201D. The chat opens when you arrive. Tap \u201C${en.order.question}\u201D to have the AI track order #42. It replies \u201C${en.order.answer}\u201D Tap \u201C${en.order.notify}\u201D for the alert \u201C${en.order.delivered}\u201D This local simulation uses fictional data and sends no messages.`,
    `En \xAB${es.simulation}\xBB, pulsa \xAB${copy.es.play}\xBB. Sigue la flecha hasta el robot de la tienda o toca \xAB${es.order.approach}\xBB. El chat se abre al llegar. Toca \xAB${es.order.question}\xBB para que la IA rastree el pedido #42. Responde \xAB${es.order.answer}\xBB Pulsa \xAB${es.order.notify}\xBB para recibir el aviso \xAB${es.order.delivered}\xBB La simulaci\xF3n es local y usa datos ficticios. No se env\xEDan mensajes.`,
  ),
  fact(
    'notebook',
    'notebook code workflow',
    'front back demo',
    'No jogo de front-end, o c\xF3digo no notebook ilustra como a p\xE1gina ganha imagem, texto e link. Na biblioteca, o sistema confere o cat\xE1logo antes de voc\xEA responder ao cliente. Na loja, aproxime-se do rob\xF4 para perguntar sobre um pedido e pedir um aviso de entrega.',
    'The front-end game illustrates how code adds an image, text and a link to a page. At the library, the system checks the catalog before you reply to the customer. In the store, walk up to the robot to ask about an order and request a delivery alert.',
    'En el juego de front-end, el c\xF3digo del port\xE1til ilustra c\xF3mo se a\xF1aden una imagen, texto y un enlace a la p\xE1gina. En la biblioteca, el sistema consulta el cat\xE1logo antes de que le respondas al cliente. En la tienda, ac\xE9rcate al robot para preguntar por un pedido y pedir un aviso de entrega.',
  ),
  fact(
    'hero',
    'hero showcase typing',
    'notebook sketch automation shop',
    `Na abertura, \u201C${copy.pt.start}\u201D come\xE7a a montagem de \u201CSeu site\u201D, uma loja de t\xEAnis. S\xE3o 12 cliques, toques ou teclas, contando o primeiro. A vitrine aparece sobre as montanhas com \u201CVer t\xEAnis\u201D. Em \u201CFalar com IA\u201D, o cliente pergunta \u201CTem tamanho 42?\u201D e a IA confirma que tem em estoque. A op\xE7\xE3o \u201CPagar com Pix\u201D simula uma compra. A loja recebe o aviso \u201CNova venda!\u201D. N\xE3o h\xE1 cobran\xE7a nem pedido real.`,
    `In the opening scene, \u201C${copy.en.start}\u201D starts building \u201CYour site\u201D, a sneaker store. It takes 12 clicks, taps or keystrokes, including the first one. The shop appears above the mountains with \u201CView shoes\u201D. Under \u201CAsk AI\u201D, the customer asks \u201CGot size 42?\u201D and the AI confirms it's in stock. \u201CPay by card\u201D simulates a purchase and the store gets a \u201CNew sale!\u201D alert. No order is placed or payment taken.`,
    `En la apertura, \xAB${copy.es.start}\xBB inicia la creaci\xF3n de \xABTu web\xBB, una tienda de zapatillas. Son 12 clics, toques o pulsaciones, contando el primero. La tienda aparece sobre las monta\xF1as con \xABVer calzado\xBB. En \xABConsultar IA\xBB, el cliente pregunta \xAB\xBFHay talla 42?\xBB y la IA confirma que queda ese n\xFAmero. \xABPagar con tarjeta\xBB simula una compra y la tienda recibe el aviso \xAB\xA1Nueva venta!\xBB. No se realiza ning\xFAn pedido ni cobro real.`,
  ),
  fact(
    'bridge',
    'bridge cycle samba',
    'night dance walking lighting',
    'Na ponte final, caminhar ou correr em qualquer dire\xE7\xE3o acumula dist\xE2ncia. A luz passa do entardecer \xE0 noite, \xE0 alvorada e ao dia em um ciclo cont\xEDnuo, mesmo ao voltar. Parado, o personagem samba de perfil, de casaco, com a luz da cena. N\xE3o h\xE1 lanternas para coletar.',
    'On the final bridge, walking or running in either direction advances the light from sunset to night, dawn and day in a repeating cycle. Even walking back counts. At rest the character dances samba in profile, wearing a coat lit by the scene. There are no lanterns to collect.',
    'En el puente final, caminar o correr en cualquier direcci\xF3n hace avanzar la luz del atardecer a la noche, al amanecer y al d\xEDa en un ciclo continuo. Volver tambi\xE9n cuenta. Quieto, el personaje baila samba de perfil con abrigo y la luz de la escena. No hay faroles que recoger.',
  ),
  fact(
    'dance',
    'dance idle rhythm',
    'samba bridge motion sprites',
    'Nas capas, o personagem desenha, gira um cubo m\xE1gico, l\xEA um livro na biblioteca e anota no tablet antes de ir at\xE9 o rob\xF4 da loja em IA aplicada. Ele s\xF3 dan\xE7a na ponte, com samba de perfil e casaco sob a luz que muda ao longo do dia. Caminhar interrompe o samba. Movimento reduzido desativa a anima\xE7\xE3o.',
    'On the covers, the character draws, turns a puzzle cube, reads a book in the library and takes notes on a tablet before walking to the store robot in Applied AI. He only dances on the bridge, where his coat catches the changing light. Walking interrupts the samba. Reduced motion disables the animation.',
    'En las portadas, el personaje dibuja, gira un cubo m\xE1gico, lee un libro en la biblioteca y toma notas antes de acercarse al robot de la tienda en IA aplicada. Solo baila samba en el puente, con la luz del d\xEDa sobre su abrigo. Caminar interrumpe el baile. El movimiento reducido desactiva la animaci\xF3n.',
  ),
  fact(
    'controls',
    'keyboard walking jump controls',
    'game bridge',
    'No computador, abra a cena, use \u2190 e \u2192 ou A e D para andar e segure para correr. Pule com Espa\xE7o, \u2191 ou W e saia com Esc. Na ponte tamb\xE9m d\xE1 para manter o mouse ou dedo pressionado na metade esquerda ou direita para seguir nessa dire\xE7\xE3o.',
    'On desktop, open the scene and walk with \u2190 and \u2192 or A and D. Hold to run, jump with Space, \u2191 or W and exit with Esc. On the bridge, you can also hold the mouse button or a finger on the left or right half to move that way.',
    'En el ordenador, abre la escena y camina con \u2190 y \u2192 o A y D. Mant\xE9n pulsado para correr, salta con Espacio, \u2191 o W y sal con Esc. En el puente tambi\xE9n puedes mantener pulsado el lado izquierdo o derecho para avanzar en esa direcci\xF3n.',
  ),
  fact(
    'mobile',
    'mobile joystick touch',
    'game controls jump walking',
    'Os quatro jogos funcionam com o celular em p\xE9. Toque em \u201C' +
      copy.pt.start +
      '\u201D. O joystick fica no centro da borda inferior em telas de toque. Arraste pouco para andar, mais para correr, para cima para pular ou para baixo para agachar. O X fecha a cena e devolve a posi\xE7\xE3o de leitura.',
    'All four games support portrait mode. Tap \u201C' +
      copy.en.start +
      '\u201D. The joystick sits at the bottom center on touch devices. Drag a little to walk, farther to run, up to jump or down to crouch. X closes the game and restores your reading position.',
    'Los cuatro juegos funcionan con el m\xF3vil en vertical. Toca \u201C' +
      copy.es.start +
      '\u201D. El joystick aparece abajo en el centro en pantallas t\xE1ctiles. Arrastra poco para caminar, m\xE1s para correr, arriba para saltar o abajo para agacharte. La X te devuelve al punto de lectura.',
  ),
  fact(
    'sound',
    'sound music',
    'bridge night',
    'O volume vai de 0 a 100% e come\xE7a em 5% a cada visita. O alto-falante liga m\xFAsica e efeitos. As trilhas, os efeitos e os toques suaves de teclado no estilo switch Red foram criados com Gemini e Lyria. A ponte e Costa Azul \xE0 noite usam a trilha noturna. A prefer\xEAncia fica no navegador e o \xE1udio pausa com a aba oculta.',
    'Volume ranges from 0 to 100% and starts at 5% on every page load. The speaker toggles music and effects. The music, effects and gentle Red-style keystrokes were created with Gemini and Lyria. The bridge and Blue Coast at night use the nighttime track. The browser remembers the setting and pauses audio in hidden tabs.',
    'El volumen va de 0 a 100% y empieza en 5% al cargar la p\xE1gina. El altavoz activa m\xFAsica y efectos. La m\xFAsica, los efectos y las teclas suaves de estilo Red se crearon con Gemini y Lyria. El puente y Costa Azul de noche usan la pista nocturna. El navegador recuerda la opci\xF3n y pausa el audio al ocultar la pesta\xF1a.',
  ),
  fact(
    'locales',
    'language',
    'mobile',
    'A p\xE1gina usa a prefer\xEAncia salva ou o primeiro idioma compat\xEDvel do navegador. O globo permite escolher portugu\xEAs, ingl\xEAs ou espanhol e voltar ao modo autom\xE1tico. As rotas /pt/, /en/ e /es/ abrem diretamente cada vers\xE3o.',
    'The site uses a saved preference or the first supported browser language. The globe selects Portuguese, English, Spanish or automatic mode. Direct links /pt/, /en/ and /es/ open each version.',
    'La p\xE1gina usa la preferencia guardada o el primer idioma compatible del navegador. El globo permite elegir portugu\xE9s, ingl\xE9s, espa\xF1ol o modo autom\xE1tico. Las rutas /pt/, /en/ y /es/ abren cada versi\xF3n.',
  ),
  fact(
    'stack',
    'technology sprites framework',
    'code portfolio motion',
    'Este portf\xF3lio usa React, JavaScript, CSS e Vite. Canvas desenha os cen\xE1rios em camadas, a paralaxe e os sprites do personagem. Os pain\xE9is e controles ficam em HTML. A API do chat roda em Cloudflare Workers. Essas s\xE3o tecnologias deste site.',
    'This portfolio uses React, JavaScript, CSS and Vite. Canvas draws the layered scenery, parallax and character sprites. HTML provides the panels and controls. The chat API runs on Cloudflare Workers. This describes this website\u2019s stack.',
    'Este portafolio usa React, JavaScript, CSS y Vite. Canvas dibuja los escenarios por capas, el paralaje y los sprites. Los paneles y controles usan HTML. La API del chat se ejecuta en Cloudflare Workers. Son tecnolog\xEDas de este sitio.',
  ),
  fact(
    'assistant',
    'rag chat model',
    'ai data portfolio',
    'O chat Bacochina IA usa RAG para buscar fatos do portf\xF3lio pela pergunta e pelo contexto recente. Combina palavras e vetores BGE-M3 numa base de 23 assuntos. A classifica\xE7\xE3o foi ajustada para recuperar trechos. O Llama 3.3 70B gera a resposta via Cloudflare Workers AI. A demonstra\xE7\xE3o de IA do quarto jogo \xE9 uma simula\xE7\xE3o separada.',
    'Bacochina AI uses RAG to find portfolio facts based on the question and recent conversation. It combines keywords and BGE-M3 vectors across 23 topics. The classifier was tuned to retrieve passages. Llama 3.3 70B produces replies through Cloudflare Workers AI. The AI demo in the fourth game is a separate simulation.',
    'El chat Bacochina IA usa RAG para buscar datos del portafolio seg\xFAn la pregunta y el contexto reciente. Combina palabras y vectores BGE-M3 en una base de 23 temas. Se ajust\xF3 el clasificador para recuperar fragmentos. Llama 3.3 70B genera respuestas mediante Cloudflare Workers AI. El cuarto juego es una simulaci\xF3n independiente.',
  ),
  fact(
    'privacy',
    'privacy history offline limit',
    'chat data',
    'O chat monta rascunhos no navegador. Para responder d\xFAvidas, envia ao servidor a pergunta de at\xE9 240 caracteres, at\xE9 duas trocas anteriores e os temas do projeto. A aplica\xE7\xE3o n\xE3o persiste conversas. Evite dados sens\xEDveis. O arquivo local file:// apenas exibe a pr\xE9via. O rascunho para WhatsApp usa temas predefinidos, sem transcrever o hist\xF3rico. Limpar conversa tamb\xE9m apaga os temas. Se atingir o limite, tente mais tarde.',
    'Drafts are prepared in the browser. To answer questions, the chat sends up to 240 characters, the last two exchanges and the project topics to the server. The app does not store conversations. Avoid sensitive data. A local file:// preview only displays the message. WhatsApp drafts use preset topics without the chat history. Clearing the chat also clears those topics. If the limit is reached, try later.',
    'El navegador prepara el borrador. Para responder preguntas, el chat env\xEDa hasta 240 caracteres, dos intercambios anteriores y los temas del proyecto al servidor. La aplicaci\xF3n no guarda conversaciones. Evita datos sensibles. El archivo local file:// solo muestra la vista previa. El borrador para WhatsApp usa temas predefinidos sin transcribir el historial. Borrar el chat tambi\xE9n elimina esos temas. Si alcanzas el l\xEDmite, int\xE9ntalo m\xE1s tarde.',
  ),
  fact(
    'bot',
    'ai chatbot support stock products tuning',
    'catalog shop price automation',
    'Matheus integra IA a bases de conhecimento e sistemas de atendimento. O RAG consulta documentos da empresa para fundamentar respostas. O fine-tuning ajusta o modelo com exemplos do tom da marca. Um assistente pode consultar pre\xE7os e disponibilidade no cat\xE1logo da loja e registrar pedidos no CRM.',
    'Matheus connects AI to knowledge bases and support systems. RAG retrieves company documents to ground answers. Fine-tuning adapts a model using examples of brand voice. An assistant could check prices and availability in a store catalog and record requests in a CRM.',
    'Matheus conecta la IA a bases de conocimiento y sistemas de atenci\xF3n. RAG consulta documentos de la empresa para fundamentar las respuestas. El fine-tuning ajusta el modelo con ejemplos del tono de la marca. Un asistente podr\xEDa verificar precios y disponibilidad en el cat\xE1logo de una tienda y registrar solicitudes en el CRM.',
  ),
  fact(
    'automation',
    'automation followup leads send',
    'support catalog integration email sales',
    'Servi\xE7o de Matheus \xB7 ' +
      copy.pt.services[1][0] +
      '. Quando algu\xE9m pede o cat\xE1logo, o sistema pode enviar o arquivo por e-mail e registrar o contato para a equipe comercial. Assim a equipe sabe quem pediu o material e pode retomar a conversa. Esse \xE9 um exemplo de automa\xE7\xE3o para empresas.',
    'Service \xB7 ' +
      copy.en.services[1][0] +
      '. When someone asks for a catalog, the system can email the file and record their contact details for sales. The team can see who requested it and follow up. This is an example of business automation.',
    'Servicio \xB7 ' +
      copy.es.services[1][0] +
      '. Cuando alguien pide el cat\xE1logo, el sistema puede enviar el archivo por correo y registrar el contacto para el equipo comercial. As\xED el equipo sabe qui\xE9n pidi\xF3 el material y puede retomar la conversaci\xF3n. Es un ejemplo de automatizaci\xF3n empresarial.',
  ),
  fact(
    'shop',
    'shop retail adapt',
    'products search catalog price sales web',
    'Poss\xEDvel adapta\xE7\xE3o para uma loja. Ao escolher um produto, o cliente veria se ainda h\xE1 unidades dispon\xEDveis. O back-end consultaria o estoque e enviaria o resultado ao site. Esse exemplo \xE9 hipot\xE9tico e depende dos dados da loja.',
    'Possible store adaptation. When a customer picks a product, the back end could check stock and tell the website whether it is available. This hypothetical example depends on the store\u2019s data.',
    'Posible adaptaci\xF3n para una tienda. Cuando el cliente eligiera un producto, el back-end consultar\xEDa el inventario y devolver\xEDa la disponibilidad a la web. Es un ejemplo hipot\xE9tico que depende de los datos de la tienda.',
  ),
  fact(
    'custom',
    'custom app integration business',
    'support web developer automation adapt systems',
    'Matheus desenvolve sites, aplicativos e sistemas sob medida. Integra APIs, bancos de dados e ferramentas de gest\xE3o. Uma possibilidade seria conectar o formul\xE1rio do site ao sistema da equipe. A pessoa faz uma solicita\xE7\xE3o e a equipe v\xEA os dados sem redigit\xE1-los. A integra\xE7\xE3o depende das ferramentas usadas.',
    'Matheus builds websites, apps and custom systems. He integrates APIs, databases and management tools. One possible project would connect a website form to a team\u2019s system. A visitor submits a request and the team sees the details without typing them again. It depends on the tools in use.',
    'Matheus desarrolla webs, aplicaciones y sistemas a medida. Integra API, bases de datos y herramientas de gesti\xF3n. Una posibilidad ser\xEDa conectar el formulario de la web con el sistema del equipo. La persona env\xEDa una solicitud y el equipo ve los datos sin reescribirlos. Depende de las herramientas disponibles.',
  ),
]
export { facts, training }
