<p align="center">
  <a href="https://bacochina.dev/">
    <img src="public/identity/logo.svg" width="180" alt="Bacochina">
  </a>
</p>

<h1 align="center">Bacochina.dev</h1>

<p align="center">
  O portfólio jogável de Matheus Bacochina<br>
  Design UI/UX, desenvolvimento full stack e automação com IA
</p>

<p align="center">
  <a href="https://bacochina.dev/pt/"><strong>Visitar o portfólio</strong></a>
  &nbsp;·&nbsp;
  <a href="https://bacochina.dev/en/">English</a>
  &nbsp;·&nbsp;
  <a href="https://bacochina.dev/es/">Español</a>
</p>

<a href="https://bacochina.dev/pt/#worlds">
  <img src="public/cover/wide.webp" alt="Cenário em pixel art do portfólio de Matheus Bacochina" width="100%">
</a>

Quatro cenários em pixel art mostram design de interface, front-end, back-end e automação. O portfólio também tem uma travessia com transição do dia para a noite e um assistente que prepara um rascunho de WhatsApp a partir da conversa.

## Desenvolvimento

Use Node.js 22.12 ou mais recente.

```bash
git clone https://github.com/Bacochina1/bacochina.dev.git
cd bacochina.dev
npm ci
npm run dev
```

O Vite recarrega os componentes e a folha de estilos conforme você edita. Acesse [localhost:5173/pt/](http://localhost:5173/pt/) para português ou use `/en/` e `/es/`.

## Build e prévia

```bash
npm test
npm run build
npm run preview
```

O build gera o site em `dist/`, com HTML pré-renderizado na raiz e nos três idiomas. A prévia em [localhost:8787](http://localhost:8787/) usa o Wrangler para servir o build e executar o Worker. Nela, a biblioteca e o rascunho determinístico do chat funcionam localmente. Respostas que usam o modelo exigem uma sessão do Wrangler com a conta Cloudflare selecionada e acesso ao Workers AI.

O arquivo [`wrangler.jsonc`](wrangler.jsonc) declara os domínios e bindings do Worker. Para gerar URLs canônicas e o sitemap durante o build, defina a variável de ambiente `SITE_URL` como `https://bacochina.dev`.

## Onde editar

| Quero mudar | Arquivo ou pasta |
| --- | --- |
| Textos, serviços e idiomas | [`src/content.js`](src/content.js) e [`src/journey.js`](src/journey.js) |
| Página e identidade visual | [`src/main.jsx`](src/main.jsx) e [`src/style.css`](src/style.css) |
| Cenas, controles e personagem | [`src/Stage.jsx`](src/Stage.jsx), [`src/engine.js`](src/engine.js) e [`src/actor.js`](src/actor.js) |
| Chat e mensagem de WhatsApp | [`src/Assistant.jsx`](src/Assistant.jsx), [`src/handoff.js`](src/handoff.js) e [`worker/chat.js`](worker/chat.js) |
| Artes e áudio | [`public/`](public/) |

As trilhas são originais e foram criadas com Gemini/Lyria. O efeito de teclado usa uma gravação de handygaber sob CC0. [Crédito do efeito](https://freesound.org/people/handygaber/sounds/499773/).
