var letters = {
  A: [14, 17, 17, 31, 17, 17, 17],
  B: [30, 17, 17, 30, 17, 17, 30],
  C: [15, 16, 16, 16, 16, 16, 15],
  D: [30, 17, 17, 17, 17, 17, 30],
  E: [31, 16, 16, 30, 16, 16, 31],
  F: [31, 16, 16, 30, 16, 16, 16],
  G: [15, 16, 16, 19, 17, 17, 15],
  H: [17, 17, 17, 31, 17, 17, 17],
  I: [14, 4, 4, 4, 4, 4, 14],
  J: [7, 2, 2, 2, 2, 18, 12],
  K: [17, 18, 20, 24, 20, 18, 17],
  L: [16, 16, 16, 16, 16, 16, 31],
  M: [17, 27, 21, 21, 17, 17, 17],
  N: [17, 17, 25, 21, 19, 17, 17],
  O: [14, 17, 17, 17, 17, 17, 14],
  P: [30, 17, 17, 30, 16, 16, 16],
  Q: [14, 17, 17, 17, 21, 18, 13],
  R: [30, 17, 17, 30, 20, 18, 17],
  S: [15, 16, 16, 14, 1, 1, 30],
  T: [31, 4, 4, 4, 4, 4, 4],
  U: [17, 17, 17, 17, 17, 17, 14],
  V: [17, 17, 17, 17, 17, 10, 4],
  W: [17, 17, 17, 21, 21, 21, 10],
  X: [17, 17, 10, 4, 10, 17, 17],
  Y: [17, 17, 10, 4, 4, 4, 4],
  Z: [31, 1, 2, 4, 8, 16, 31],
  '?': [14, 17, 1, 2, 4, 0, 4],
  '!': [4, 4, 4, 4, 4, 0, 4],
  '.': [0, 0, 0, 0, 0, 0, 4],
  '¿': [4, 0, 4, 8, 16, 17, 14],
}
var examples = {
  pt: {
    titles: [`Desenho a vitrine.`, `Crio a loja online.`, `A IA tira dúvidas.`, `Automatizo a venda.`],
    headline: [`SEU`, `SITE`],
    open: `VER TÊNIS`,
    request: `FALAR COM IA`,
    ask: `TEM TAMANHO 42?`,
    answer: `SIM, TEMOS!`,
    buy: `COMPRAR`,
    item: `TÊNIS 42`,
    pay: `PAGAR COM PIX`,
    paid: `PIX APROVADO`,
    sale: `NOVA VENDA!`,
    confirmed: `PEDIDO CONFIRMADO`,
    actions: [
      `Desenhar o tênis`,
      `Criar o botão`,
      `Abrir a loja`,
      `Colorir o tênis`,
      `Adicionar a IA`,
      `Perguntar à IA`,
      `Conferir o estoque`,
      `Ver a resposta`,
      `Ir para o carrinho`,
      `Simular o Pix`,
      `Confirmar o pedido`,
    ],
  },
  en: {
    titles: [`I design the store.`, `I build the shop.`, `AI answers questions.`, `I automate sales.`],
    headline: [`YOUR`, `SITE`],
    open: `VIEW SHOES`,
    request: `ASK AI`,
    ask: `GOT SIZE 42?`,
    answer: `YES, WE DO!`,
    buy: `BUY NOW`,
    item: `SHOES 42`,
    pay: `PAY BY CARD`,
    paid: `PAYMENT APPROVED`,
    sale: `NEW SALE!`,
    confirmed: `ORDER CONFIRMED`,
    actions: [
      `Draw the shoe`,
      `Create the button`,
      `Open the shop`,
      `Color the shoe`,
      `Add AI`,
      `Ask AI`,
      `Check stock`,
      `See the reply`,
      `View cart`,
      `Simulate payment`,
      `Confirm the order`,
    ],
  },
  es: {
    titles: [`Diseño la tienda.`, `Creo la tienda web.`, `La IA responde.`, `Automatizo la venta.`],
    headline: [`TU`, `WEB`],
    open: `VER CALZADO`,
    request: `CONSULTAR IA`,
    ask: `¿HAY TALLA 42?`,
    answer: `¡SÍ, TENEMOS!`,
    buy: `COMPRAR`,
    item: `TALLA 42`,
    pay: `PAGAR CON TARJETA`,
    paid: `PAGO APROBADO`,
    sale: `¡NUEVA VENTA!`,
    confirmed: `PEDIDO CONFIRMADO`,
    actions: [
      `Dibujar el calzado`,
      `Crear el botón`,
      `Abrir la tienda`,
      `Dar color al calzado`,
      `Añadir la IA`,
      `Preguntar a la IA`,
      `Consultar el stock`,
      `Ver la respuesta`,
      `Ver el carrito`,
      `Simular el pago`,
      `Confirmar el pedido`,
    ],
  },
}
Object.assign(letters, {
  1: [4, 12, 4, 4, 4, 4, 14],
  2: [14, 17, 1, 2, 4, 8, 31],
  4: [2, 6, 10, 18, 31, 2, 2],
  ',': [0, 0, 0, 0, 0, 4, 8],
})
letters[`¡`] = [4, 0, 4, 4, 4, 4, 4]
letters[`-`] = [0, 0, 0, 14, 0, 0, 0]
var cl = `#192e2b`
var ll = `#fffae6`
var ul = `#2e5e42`
var dl = `#7baf54`
var fl = `#ffbf38`
var pl = `#da553f`
var ml = (e) => Math.max(0, Math.floor((e - 1) / 3))
var hl = 174
var gl = 99
var _l = [
  `             kkkk`,
  `            krrrhk`,
  `  kkk      krhhhrk`,
  ` krhhkkkkkkrwwwwrk`,
  ` krrrhwwwkkkrwwrrkk`,
  ` kddrrrkkwwwkkkkwwkk`,
  `  kbbbddrrrkkrrkwwrkk`,
  `  kwwkkbbddrrrkkrrwwkk`,
  `  kwrrrkkbbddrrrkkrrwwkk`,
  `  krrrrwwkkbbddrrrkkrrrkk`,
  `  kdrrwwwwwwkkbddrrrrrrrrkk`,
  ` kbbdwwwwkkwwwkkbddrrrhhhrrkk`,
  ` kbbbddkkrrddwwwkkbddwwwwwwwwkk`,
  ` krbbddrrrrrrddwwwkkbddwwwwwwwkk`,
  ` krrdrrrrrrrrrrddwwwkkbddddddddk`,
  `kwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwk`,
  `kwwkkkwwwwwwwwwwwwwwwwwwwwwwwwwk`,
  `kyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyk`,
  ` kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk`,
].flatMap((e, t) => Array.from(e.matchAll(/([a-z])\1*/g), (e) => [e.index, t, e[0].length, e[1]]))
var vl = {
  k: cl,
  r: `#f56940`,
  h: `#ffa065`,
  d: `#bb402e`,
  b: `#36516f`,
  w: `#fffcea`,
  y: `#e8ae62`,
}
var yl = {
  k: `#555e62`,
  r: `#e6e7df`,
  h: `#fffefa`,
  d: `#c4ccc5`,
  b: `#8a9698`,
  w: `#fffefa`,
  y: `#d5d3c7`,
}
function drawPocket(e, t, n, r) {
  let i = examples[r] || examples.en,
    a = (t, n, r, i, a) => {
      e.fillStyle = a
      e.fillRect(Math.round(t), Math.round(n), r, i)
    },
    o = (e, t, n, r = cl, i = 1) => {
      let o = t - Math.floor(((e.length * 6 - 1) * i) / 2)
      for (let t of e) {
        ;/[ÁÉÍÓÚÊ]/.test(t) &&
          (a(o + i * 3, n - 2 * i, i, i, r),
          t === `Ê` && (a(o + i, n - 2 * i, i, i, r), a(o + i * 2, n - 3 * i, i, i, r)))
        letters[t.normalize(`NFD`)[0]]?.forEach((e, t) => {
          for (let s = 0; s < 5; s++) e & (16 >> s) && a(o + s * i, n + t * i, i, i, r)
        })
        o += 6 * i
      }
    },
    s = (e, t, n, r, i, o = 2) => {
      a(e + o, t, n - 2 * o, r, i)
      a(e, t + o, n, r - 2 * o, i)
      o > 1 && a(e + 1, t + 1, n - 2, r - 2, i)
    },
    c = (e, t, n = fl) => {
      a(e, t - 3, 1, 7, n)
      a(e - 3, t, 7, 1, n)
      a(e - 1, t - 1, 3, 3, n)
      a(e, t, 1, 1, ll)
    },
    l = (e, t) => {
      s(e, t, 23, 4, `#fff7e1`)
      s(e + 4, t - 3, 13, 5, `#fffbeb`)
      s(e + 8, t - 5, 7, 4, `#fffdef`)
    },
    u = (e, t) => {
      ;[
        `1`,
        `11`,
        `121`,
        `1221`,
        `12221`,
        `122221`,
        `1222221`,
        `12221111`,
        `12121`,
        `11.121`,
        `1..121`,
        `....1`,
      ].forEach((n, r) =>
        [...n].forEach((n, i) => {
          n !== `.` && a(e + i, t + r, 1, 1, n === `1` ? cl : ll)
        }),
      )
    },
    d = ml(t),
    f = t - d * 3
  e.clearRect(0, 0, hl, gl)
  s(3, 4, 171, 95, `#1d2d3177`, 4)
  s(0, 0, 171, 95, cl, 4)
  s(2, 2, 167, 91, ll, 3)
  a(3, 3, 165, 11, [`#e4dbcb`, `#afdb9d`, `#b8cdea`, `#f9ce77`][d])
  a(2, 14, 167, 2, cl)
  for (let e = 0; e < 3; e++) {
    s(7 + e * 8, 6, 5, 5, cl, 1)
    a(8 + e * 8, 7, 3, 3, [pl, fl, dl][e])
  }
  s(48, 6, 76, 5, `#fffbed`, 1)
  a(150, 9, 5, 1, cl)
  for (let e = 0; e < 5; e++) {
    a(159 + e, 6 + e, 1, 1, cl)
    a(163 - e, 6 + e, 1, 1, cl)
  }
  e.save()
  e.beginPath()
  e.rect(3, 16, 165, 76)
  e.clip()
  let p = (e, t, n, r = vl) => {
      for (let [i, o, s, c] of _l) a(e + i * n, t + o * n, s * n, n, r[c])
    },
    m = (e, t) => {
      s(e, t, 22, 22, cl, 5)
      s(e + 2, t + 2, 18, 18, `#278256`, 4)
      for (let n = 0; n < 5; n++) a(e + 4 + n, t + 10 + n, 3, 3, ll)
      for (let n = 0; n < 9; n++) a(e + 8 + n, t + 14 - n, 3, 3, ll)
    },
    h = (e, t, n, r, i) => {
      s(t, n + 2, r, 17, cl, 3)
      s(t, n, r, 17, i, 3)
      o(e, t + Math.floor(r / 2), n + 5, ll)
    },
    g = Math.round(1.5 * Math.sin(n * 2.6))
  if (d <= 1) {
    let e = d === 0,
      t = !e && f >= 2,
      r = e ? yl.k : ul
    if ((a(3, 16, 165, 76, e ? `#fffdfa` : `#fff2d7`), e)) {
      for (let e = 5; e < 168; e += 6) for (let t = 18; t < 92; t += 6) a(e, t, 1, 1, `#dbded6`)
      for (let e = 95; e < 163; e += 5) {
        a(e, 25, 3, 1, yl.b)
        a(e, 78, 3, 1, yl.b)
      }
      for (let e = 25; e < 79; e += 5) {
        a(93, e, 1, 3, yl.b)
        a(164, e, 1, 3, yl.b)
      }
    } else {
      a(90, 16, 78, 76, `#95dacf`)
      s(105, 21, 49, 48, `#ffdc82`, 12)
      l(93 + 4 * Math.sin(n * 0.8), 38)
      l(144 + 5 * Math.sin(n * 0.6), 28)
      for (let e = 90; e < 168; e += 2) {
        let t = Math.round(69 + 5 * Math.cos(e / 9))
        a(e, t, 2, 92 - t, `#63aa88`)
      }
      a(90, 81, 78, 11, `#34755a`)
    }
    if (
      (o(i.headline[0], 46, 22, r, 2),
      o(i.headline[1], 46, 39, r, 2),
      (!e || f >= 2) &&
        (s(105, 70, 49, 5, e ? `#d6d6ca` : `#337957`, 2),
        p(97, 28 + (e ? 0 : g), 2, t ? vl : yl),
        t && (c(100, 26 + g, ll), c(157, 43 - g, ll), c(149, 73 + g))),
      !e || f === 3)
    ) {
      if ((h(!e && f === 3 ? i.request : i.open, 6, 61, 81, r), e))
        for (let e of [4, 84])
          for (let t of [59, 76]) {
            a(e, t, 5, 5, r)
            a(e + 1, t + 1, 3, 3, ll)
          }
      ;(e || f === 3) && u(69 + g, 74 - g)
    }
  } else if (d === 2) {
    a(3, 16, 165, 76, `#e5f2ee`)
    s(51, 21, 112, 19, `#264c39`, 4)
    a(154, 38, 6, 4, `#264c39`)
    o(i.ask, 107, 27, ll)
    p(10, 20, 1)
    let e = 63 + g
    s(8, e - 3, 39, 12, cl)
    a(26, e - 18, 2, 12, ul)
    s(17, e - 20, 9, 6, dl)
    s(27, e - 23, 10, 7, ul)
    a(29, e - 22, 6, 3, dl)
    s(11, e - 13, 33, 29, cl, 4)
    s(13, e - 11, 29, 25, `#fffced`, 4)
    s(15, e - 7, 25, 16, cl, 3)
    for (let t of [20, 32]) a(t, e - 2, 3, Math.sin(n * 2) > 0.97 ? 1 : 6, `#b9f1b7`)
    if ((s(16, e + 17, 23, 25, cl), s(18, e + 19, 19, 23, ll), a(22, e + 22, 11, 3, fl), f > 1)) {
      if ((s(52, 45, f === 2 ? 46 : 89, 18, ll, 4), a(49, 53, 6, 4, ll), f === 2))
        for (let e = 0; e < 3; e++) s(64 + e * 9, 52 + Math.sin(n * 5 + e) * 2, 4, 4, ul)
      else {
        o(i.answer, 96, 51)
        h(i.buy, 53, 67, 86, ul)
        u(127 + g, 78)
        c(151, 50 + g)
      }
    }
  } else {
    let e = f === 3
    if ((a(3, 16, 165, 76, e ? `#e3f2ce` : `#fff1d3`), e)) {
      for (let e = 0; e < 6; e++) c(35 + e * 19, 27 + ((e * 37) % 35) + g, e % 2 ? fl : dl)
      s(54, 23, 55, 36, `#a83e2b`, 2)
      a(56, 25, 51, 32, `#fa8153`)
      s(51, 21, 61, 9, cl, 2)
      a(53, 23, 57, 5, `#ffbc55`)
      p(64, 34, 1)
      m(96, 40 + g)
      o(i.sale, 86, 65, ul, 2)
      o(i.confirmed, 86, 83)
    } else {
      s(12, 22, 148, 38, `#e2bc81`, 4)
      s(12, 21, 148, 37, ll, 4)
      p(22, 30, 1)
      o(i.item, 107, 33, cl, 2)
      f === 1
        ? (h(i.pay, 21, 65, 130, ul), u(137 + g, 76))
        : (m(21, 64 + g), o(i.paid, 103, 71, ul), c(152, 63 + g))
    }
  }
  e.restore()
}
function drawNotebook(e, t, n) {
  let r = e.displayCount ?? e.count
  if (!r) return null
  let i = r <= 2 ? 0 : Math.floor(t * 12),
    a = n + `-` + r + `-` + i
  e.screen ||
    ((e.screen = document.createElement(`canvas`)), (e.screen.width = hl), (e.screen.height = gl))
  e.lastFrame !== a && (drawPocket(e.screen.getContext(`2d`), r, i / 12, n), (e.lastFrame = a))
  return e.screen
}
export { drawNotebook, ml, letters, examples }
