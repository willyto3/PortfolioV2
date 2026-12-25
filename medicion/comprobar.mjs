import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import puppeteer from 'puppeteer-core'

const raiz = path.resolve(process.env.DIST)
fs.mkdirSync('salida', { recursive: true })
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' }
// fallos: cuantas veces mas da 404 cada trozo pedido (Infinity = siempre)
const fallos = new Map()
http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname)
  if (p === '/') p = '/index.html'
  const f = path.join(raiz, p)
  const trozo = [...fallos.keys()].find(k => p.includes(k))
  if (trozo && fallos.get(trozo) > 0) { fallos.set(trozo, fallos.get(trozo) - 1); res.writeHead(404); return res.end('Not Found') }
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end('Not Found') }
  res.writeHead(200, { 'content-type': TIPOS[path.extname(f)] ?? 'application/octet-stream', 'cache-control': 'no-store' })
  res.end(fs.readFileSync(f))
}).listen(4173)
const base = 'http://localhost:4173'
const trozos = fs.readdirSync(path.join(raiz, 'assets'))
console.log('## trozos', trozos.join(' '))
const espera = ms => new Promise(r => setTimeout(r, ms))
const nav = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const di = (...a) => console.log('##', process.env.NOMBRE, ...a.map(x => typeof x === 'string' ? x : JSON.stringify(x)))

const nueva = async (ancho, alto) => {
  const ctx = await nav.createBrowserContext()
  const pag = await ctx.newPage()
  await pag.setViewport({ width: ancho, height: alto })
  pag.cargas = 0
  pag.on('load', () => { pag.cargas += 1 })
  return pag
}
const estado = pag => pag.evaluate(() => ({
  titulo: document.title,
  h1: document.querySelector('h1')?.innerText,
  alerta: document.querySelector('[role=alert]')?.innerText,
  barra: !!document.querySelector('header'),
  pie: !!document.querySelector('footer'),
  boton: [...document.querySelectorAll('main button, #root button')].map(b => b.innerText).filter(Boolean).slice(-1)[0],
}))
const ir = (pag, ruta) => pag.evaluate(r => { location.hash = r }, ruta)
const pulsar = (pag, texto) => pag.evaluate(t => { const b = [...document.querySelectorAll('button')].find(x => x.innerText.trim().toLowerCase() === t.toLowerCase()); b?.click(); return !!b }, texto)
const paso = async (nombre, f) => { try { await f() } catch (e) { di(nombre, 'ERROR', String(e).slice(0, 300)) } }

// 1. Menu abierto y ventana mas ancha
await paso('menu', async () => {
  const pag = await nueva(1100, 800)
  await pag.goto(`${base}/#/experiencia`, { waitUntil: 'networkidle0' })
  await pag.click('header button[aria-label]')
  await espera(600)
  const ver = () => pag.evaluate(async () => {
    window.scrollTo(0, 0); window.scrollBy(0, 400); await new Promise(r => setTimeout(r, 100))
    const papel = document.querySelector('.MuiDrawer-paper')
    return { ancho: innerWidth, overflow: getComputedStyle(document.body).overflow, raizOculta: document.querySelector('#root').getAttribute('aria-hidden'), baja: scrollY, cajon: papel ? getComputedStyle(papel).visibility : null, enlacesVisibles: papel ? papel.getBoundingClientRect().left : null }
  })
  di('menu abierto', await ver())
  await pag.setViewport({ width: 1366, height: 800 }); await espera(600)
  di('menu tras ensanchar', await ver())
  await pag.setViewport({ width: 1100, height: 800 }); await espera(600)
  di('menu al volver a 1100', await ver())
  await pag.evaluate(() => scrollTo(0, 0))
  await pag.click('header button[aria-label]'); await espera(600)
  di('menu se abre otra vez', await ver())
  await pag.close()
})

const trozo = n => trozos.find(t => t.endsWith('.js') && t.toLowerCase().startsWith(n)) ?? 'NO-HAY'
// Los trozos se llaman index-xxxx.js: se averigua cual pide cada pagina
const delRuta = async ruta => {
  const pag = await nueva(1366, 800)
  await pag.goto(base, { waitUntil: 'networkidle0' })
  const pedidos = []
  pag.on('request', r => { if (r.url().endsWith('.js')) pedidos.push(path.basename(r.url())) })
  await ir(pag, ruta); await espera(1200)
  await pag.close()
  return pedidos[0]
}
const T = await delRuta('/estudios')
di('trozo de estudios', T ?? trozo('estudios'))

// 2a. Falla una vez, como tras una publicacion: se recupera sola
await paso('falla una vez', async () => {
  const pag = await nueva(1366, 800)
  await pag.goto(base, { waitUntil: 'networkidle0' })
  fallos.set(T, 1)
  await ir(pag, '/estudios'); await espera(3000)
  di('falla una vez', { cargas: pag.cargas, ...(await estado(pag)) })
  await pag.close()
})
// 2b. Falla siempre: una sola recarga y aviso; al volver el archivo, Reintentar
await paso('falla siempre', async () => {
  const pag = await nueva(1366, 800)
  await pag.goto(base, { waitUntil: 'networkidle0' })
  fallos.set(T, Infinity)
  await ir(pag, '/estudios'); await espera(3500)
  di('falla siempre', { cargas: pag.cargas, ...(await estado(pag)) })
  await pag.screenshot({ path: 'salida/aviso-1366.png' })
  await ir(pag, '/herramientas'); await espera(1500)
  di('otra pagina tras el fallo', { cargas: pag.cargas, ...(await estado(pag)) })
  await ir(pag, '/estudios'); await espera(2500)
  di('vuelve a la que fallo', { cargas: pag.cargas, ...(await estado(pag)) })
  fallos.clear()
  di('pulsa Reintentar', await pulsar(pag, 'Reintentar')); await espera(2500)
  di('tras Reintentar', { cargas: pag.cargas, ...(await estado(pag)) })
  await pag.close()
})
fallos.clear()
// 2c. Sin red
await paso('sin red', async () => {
  const pag = await nueva(390, 844)
  await pag.goto(base, { waitUntil: 'networkidle0' })
  await pag.setOfflineMode(true)
  await ir(pag, '/estudios'); await espera(2500)
  di('sin red', { cargas: pag.cargas, ...(await estado(pag)) })
  await pag.screenshot({ path: 'salida/sin-red-390.png' })
  await pag.setOfflineMode(false)
  await pulsar(pag, 'Reintentar'); await espera(2500)
  di('vuelve la red y Reintentar', { cargas: pag.cargas, ...(await estado(pag)) })
  await pag.close()
})
// 3. Texto, viñetas y desbordes
await paso('texto', async () => {
  for (const ancho of [320, 390, 768, 1366, 1920]) for (const idioma of ['es', 'en']) {
    const pag = await nueva(ancho, 900)
    await pag.evaluateOnNewDocument(l => localStorage.setItem('cv', JSON.stringify({ state: { mode: 'light', language: l }, version: 0 })), idioma)
    await pag.goto(base, { waitUntil: 'networkidle0' })
    for (const r of ['/estudios', '/herramientas', '/proyectos']) {
      await ir(pag, r); await espera(900)
      const m = await pag.evaluate(() => {
        const px = e => parseFloat(getComputedStyle(e).fontSize)
        const cuerpo = [...document.querySelectorAll('main .MuiCardContent-root')].flatMap(c => [...c.querySelectorAll('p, li span')].filter(e => e.innerText.trim())).map(px)
        const chips = [...document.querySelectorAll('main .MuiChip-label')].map(px)
        const desvio = [...document.querySelectorAll('main .MuiCardContent-root li')].map(li => {
          const s = li.querySelector('svg').getBoundingClientRect(); const t = li.querySelector('.MuiListItemText-primary')
          const lh = parseFloat(getComputedStyle(t).lineHeight); return Math.abs(s.top + s.height / 2 - (t.getBoundingClientRect().top + lh / 2))
        })
        const f = l => l.length ? [Math.min(...l), Math.max(...l)].map(x => +x.toFixed(2)) : null
        return { cuerpo: f(cuerpo), chips: f(chips), desvioVineta: f(desvio), desborde: document.documentElement.scrollWidth - innerWidth }
      })
      di('texto', ancho, idioma, r, m)
      if (idioma === 'es' && (ancho === 390 || ancho === 1366)) await pag.screenshot({ path: `salida/${r.slice(1)}-${ancho}.png`, fullPage: ancho === 390 })
    }
    await pag.close()
  }
})
// 4. Lo que lee quien genera la vista previa
await paso('compartir', async () => {
  const html = await (await fetch(base)).text()
  const img = html.match(/og:image" content="([^"]+)/)[1]
  const r = await fetch(base + new URL(img).pathname)
  di('compartir', img, r.status, r.headers.get('content-type'), (await r.arrayBuffer()).byteLength)
})
if (process.env.NOMBRE === 'arreglos-con-68') {
  for (const [ancho, alto, ruta, y, modo] of [[390, 844, '/estudios', 700, 'light'], [390, 844, '/herramientas', 500, 'dark'], [390, 844, '/proyectos', 1700, 'light'], [1366, 768, '/herramientas', 0, 'light']]) {
    const pag = await nueva(ancho, alto)
    await pag.evaluateOnNewDocument(m => localStorage.setItem('cv', JSON.stringify({ state: { mode: m, language: 'es' }, version: 0 })), modo)
    await pag.goto(`${base}/#${ruta}`, { waitUntil: 'networkidle0' })
    await pag.evaluate(d => scrollTo(0, d), y); await espera(900)
    fs.writeFileSync(`salida/v-${ruta.slice(1)}-${ancho}.jpg`, await pag.screenshot({ type: 'jpeg', quality: 60 }))
    await pag.close()
  }
  for (const f of ['v-estudios-390.jpg', 'v-herramientas-390.jpg', 'v-proyectos-390.jpg', 'v-herramientas-1366.jpg', 'aviso-1366.png', 'sin-red-390.png']) console.log('@@', f, fs.readFileSync(`salida/${f}`).toString('base64'))
}
await nav.close()
process.exit(0)
