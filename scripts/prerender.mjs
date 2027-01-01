// Vite has already fingerprinted scripts and CSS. All locales reuse that bundle.
// Render the real page at build time so hydration keeps the hero DOM and its animation clock.
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'
import { characterVersion } from '../src/assets.js'
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { copy, identity, languages, worlds } from '../src/content.js'

const output = new URL('../dist/', import.meta.url)
const template = await readFile(new URL('index.html', output), 'utf8')
const locales = Object.keys(languages)
const routes = ['', ...locales]
const ogLocale = { pt: 'pt_BR', en: 'en_US', es: 'es_ES' }
const imageAlt = {
  pt: 'Abertura do portfólio de Bacochina com um desenvolvedor trabalhando ao ar livre sob uma árvore.',
  en: 'The opening of Bacochina’s portfolio, showing a developer working outdoors under a tree.',
  es: 'Portada del portafolio de Bacochina con un desarrollador trabajando al aire libre bajo un árbol.',
}
const site = publicSite(process.env.SITE_URL?.trim())
const html = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
const json = (data) => JSON.stringify(data).replaceAll('<', '\\u003c')
const pageUrl = (route) => new URL(route ? route + '/' : './', site).href

// Reuse the exact files referenced by Vite’s stylesheet, including their hash.
// Preloading a source URL or a different CORS mode can fetch a font twice.
const files = await readdir(new URL('assets/', output))
const headerFont = files.filter((file) => /^hanken-grotesk-latin-wght-normal-[\w-]+\.woff2$/.test(file))
if (headerFont.length !== 1) throw Error('Fonte de abertura não identificada')
const preloads = [
  '<link rel="preload" as="image" href="./cover/phone.webp" fetchpriority="high" media="(max-width: 690px) and (orientation: portrait)">',
  '<link rel="preload" as="image" href="./cover/tablet.webp" fetchpriority="high" media="(690px < width <= 1024px), (max-width: 690px) and (orientation: landscape)">',
  '<link rel="preload" as="image" href="./cover/wide.webp" fetchpriority="high" media="(width > 1024px)">',
  `<link rel="preload" as="font" type="font/woff2" href="./assets/${html(headerFont[0])}" crossorigin="anonymous">`,
].join('\n  ')

function publicSite(value) {
  if (!value) return null
  const url = URL.canParse(value) && new URL(value)
  if (
    !url ||
    !/^https?:\/\//i.test(value) ||
    !url.hostname ||
    url.username ||
    url.password ||
    /[?#\\\s]/.test(value)
  ) {
    console.warn('SITE_URL inválida. URLs absolutas omitidas.')
    return null
  }
  if (!url.pathname.endsWith('/')) url.pathname += '/'
  return url
}

function metadata(c, lang, route, services) {
  const page = site ? pageUrl(route) : undefined
  const home = site ? pageUrl('') : undefined
  const name = identity.name || 'Matheus Bacochina'
  const id = (home || '') + '#matheus-bacochina'
  const person = {
    '@context': 'https://schema.org',
    '@id': id,
    '@type': 'Person',
    name,
    alternateName: 'Bacochina',
    description: c.description,
    email: identity.email,
    telephone: '+' + identity.phone.replace(/\D/g, ''),
    contactPoint: { '@type': 'ContactPoint', url: identity.whatsapp, contactType: 'WhatsApp' },
    url: home,
    // These are the site's translations. Do not infer language fluency.
    mainEntityOfPage: {
      '@type': 'ProfilePage',
      '@id': page ? page + '#profile' : '#profile',
      mainEntity: { '@id': id },
      inLanguage: c.lang,
      url: page,
      isPartOf: {
        '@type': 'WebSite',
        '@id': (home || '') + '#website',
        name: 'Bacochina',
        url: home,
        inLanguage: locales.map((code) => copy[code].lang),
      },
    },
    makesOffer: services.map(([label, description], i) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: worlds[i]?.name ?? label, description },
    })),
  }
  const title = html(c.seoTitle)
  const description = html(c.description)
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    '<meta name="author" content="' + html(name) + '">',
    '<meta property="og:type" content="profile">',
    '<meta property="og:site_name" content="Bacochina">',
    `<meta property="og:locale" content="${ogLocale[lang]}">`,
    ...locales
      .filter((code) => code !== lang)
      .map((code) => `<meta property="og:locale:alternate" content="${ogLocale[code]}">`),
    `<meta property="profile:first_name" content="${html(name.split(' ')[0])}">`,
    `<meta property="profile:last_name" content="${html(name.split(' ').at(-1))}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${title}">`,
    `<meta name="twitter:description" content="${description}">`,
    `<script id="person-schema" type="application/ld+json">${json(person)}</script>`,
  ]
  if (site) {
    const image = html(new URL(`social/bacochina-${lang}.jpg?v=${characterVersion}`, site).href)
    const alt = html(imageAlt[lang])
    tags.push(
      `<meta property="og:url" content="${html(page)}">`,
      `<meta property="og:image" content="${image}">`,
      '<meta property="og:image:type" content="image/jpeg">',
      '<meta property="og:image:width" content="1200">',
      '<meta property="og:image:height" content="630">',
      `<meta property="og:image:alt" content="${alt}">`,
      `<meta name="twitter:image" content="${image}">`,
      `<meta name="twitter:image:alt" content="${alt}">`,
      `<link rel="canonical" href="${html(page)}">`,
      ...[...locales, ''].map(
        (code) =>
          `<link rel="alternate" hreflang="${copy[code]?.lang || 'x-default'}" href="${html(pageUrl(code))}">`,
      ),
    )
  }
  return tags.join('\n  ')
}

// Vite resolves JSX, CSS and the same inline icons as the client build.
const year = new Date().getFullYear()
async function renderPages() {
  const server = await createServer({
    configFile: false,
    appType: 'custom',
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  try {
    const { App } = await server.ssrLoadModule('/src/main.jsx')
    return routes.map((route) => renderToString(createElement(App, { route, year })))
  } finally {
    await server.close()
  }
}
const pages = await renderPages()
const style = `<style>
    picture.hero{position:absolute;inset:0 0 auto;display:block;pointer-events:none}
    picture.hero img{width:100%;height:100%;object-fit:cover;display:block}
    picture.hero + #root .hero,picture.hero + #root .hero .stage.meadow{background:transparent}
  </style>`

for (const [i, route] of routes.entries()) {
  const lang = route || 'pt'
  const c = copy[lang]
  const services = [
    ...worlds.map(({ name }, i) => {
      const [label, text] = c.list[i]
      return [label === name ? name : name + ' · ' + label, text]
    }),
    ...c.services,
  ]
  if (!c.description || !c.seoTitle || c.services.length !== 2 || c.list.length !== worlds.length) {
    throw Error('Conteúdo localizado incompleto para ' + lang)
  }
  const document = template
    .replace(
      '<html lang="pt-BR" data-locale="auto">',
      `<html lang="${c.lang}" data-locale="${route || 'auto'}">`,
    )
    .replace(/<script id="dev-locale">[\s\S]*?<\/script>/, route ? '<base href="../">' : '')
    .replace(/<meta name="viewport"[^>]*>/, (tag) => tag + '\n  ' + preloads)
    .replace(/<title>[^<]*<\/title>/, style)
    .replace(/<meta name="description"[^>]*>/, () => metadata(c, lang, route, services))
    .replace(
      '<div id="root"></div>',
      () => `<picture class="hero" aria-hidden="true">
      <source media="(max-width: 690px) and (orientation: portrait)" srcset="./cover/phone.webp">
      <source media="(max-width: 1024px)" srcset="./cover/tablet.webp">
      <img width="1366" height="779" fetchpriority="high" src="./cover/wide.webp" alt="">
    </picture><div id="root" data-year="${year}">${pages[i]}</div>
    <noscript><p class="wrap">${locales.map(code =>
      `<a href="./${code}/" hreflang="${copy[code].lang}">${html(languages[code])}</a>`
    ).join(' · ')}</p></noscript>`,
    )
  if (
    !document.includes('<main><section id="home"') ||
    !document.includes(preloads) ||
    !document.includes('id="person-schema"') ||
    (route && !document.includes('<base href="../">'))
  )
    throw Error('Modelo de HTML inesperado')
  const dir = new URL(route ? route + '/' : './', output)
  await mkdir(dir, { recursive: true })
  await writeFile(new URL('index.html', dir), document)
}
// Keep one source of hreflang links in each <head>. The sitemap only lists
// crawlable canonical pages. No artificial modification dates or priorities.
if (site) {
  const urls = routes.map((route) => `  <url><loc>${html(pageUrl(route))}</loc></url>`)
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')
  await writeFile(new URL('sitemap.xml', output), xml)
}
const robots = ['User-agent: *', 'Allow: /', 'Disallow: /api/']
if (site) robots.push('', 'Sitemap: ' + new URL('sitemap.xml', site).href)
await writeFile(new URL('robots.txt', output), robots.join('\n') + '\n')
console.log('HTML estático gerado na raiz e em ' + locales.join(', '))
