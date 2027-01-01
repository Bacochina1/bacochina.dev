<p align="center">
  <a href="https://bacochina.dev/">
    <img src="site/identity/logo.svg" width="180" alt="Bacochina">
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
  <img src="site/cover/wide.webp" alt="Cenário em pixel art do portfólio de Matheus Bacochina" width="100%">
</a>

## O portfólio

Quatro cenários em pixel art transformam design de interface, front-end, back-end e automação em pequenas experiências jogáveis. O site também tem uma travessia com transição do dia para a noite e um assistente que responde sobre o portfólio e prepara uma mensagem de WhatsApp a partir da conversa.

O frontend publicado usa React, Vite e Canvas. O Worker da Cloudflare serve o site e responde pelas APIs de assistente e biblioteca, com Workers AI e um Durable Object para o orçamento de uso do chat.

## Rodar localmente

Com Node.js 22 ou mais recente e npm:

```sh
git clone https://github.com/Bacochina1/bacochina.dev.git
cd bacochina.dev
npx wrangler@4.177.0 dev --local
```

Abra [http://localhost:8787/pt/](http://localhost:8787/pt/). O Wrangler serve os arquivos e executa o Worker. O modo local executa a biblioteca e os fluxos do chat que dispensam o modelo. Para usar o modelo em desenvolvimento, execute o Wrangler sem o argumento de modo local, com sua conta Cloudflare selecionada e acesso ao Workers AI. A rota da biblioteca está disponível em [http://localhost:8787/api/library/moon](http://localhost:8787/api/library/moon).

## Estrutura

| Caminho | Conteúdo |
| --- | --- |
| [`site/`](site/) | Frontend compilado, três idiomas, sprites, cenários, fontes e áudio. |
| [`worker/index.js`](worker/index.js) | Bundle do Worker recuperado da Cloudflare. |
| [`wrangler.jsonc`](wrangler.jsonc) | Bindings do Worker e configuração da prévia local. |
| [`recovered-source/`](recovered-source/) | Arquivos editáveis e testes recuperados do backup local. |
| [`licenses/`](licenses/) | Licenças das bibliotecas e fontes incorporadas ao site. |

## Origem desta cópia

O site foi recuperado de [bacochina.dev](https://bacochina.dev/) e o Worker da versão `49e198de-57a6-4750-9cf6-7bde796c66f5`, em produção desde 22 de dezembro de 2026. A cópia local do HTML omite o script de analytics injetado pela Cloudflare.

O backup preservou parte dos arquivos editáveis. O projeto Vite completo e o mapa de código-fonte do frontend seguem indisponíveis, por isso a prévia usa o JavaScript e o CSS compilados de produção. Os testes em `recovered-source/` dependem dos módulos do projeto original.

As trilhas originais do site foram criadas com Gemini/Lyria. O efeito de teclado usa a gravação [Corsair K95 com switches Cherry Red, de handygaber](https://freesound.org/people/handygaber/sounds/499773/), sob CC0.
