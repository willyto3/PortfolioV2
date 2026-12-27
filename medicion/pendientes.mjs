import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import { createRequire } from 'node:module'
import puppeteer from 'puppeteer-core'
const AXE = fs.readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8')
const N = process.env.NOMBRE, raiz = path.resolve(process.env.DIST ?? '.')
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' }
http.createServer((q, r) => {
  let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p === '/') p = '/index.html'
  const f = path.join(raiz, p)
  if (!fs.existsSync(f)) { r.writeHead(404); return r.end() }
  r.writeHead(200, { 'content-type': TIPOS[path.extname(f)] ?? 'application/octet-stream' }); r.end(fs.readFileSync(f))
}).listen(4173)
const base = process.env.URL_BASE ?? 'http://localhost:4173', RUTAS = ['/', '/experiencia', '/estudios', '/herramientas', '/proyectos']
const url = r => process.env.URL_BASE ? `${base}/?v=${process.env.GITHUB_RUN_ID}#${r}` : `${base}/#${r}`
const esp = ms => new Promise(r => setTimeout(r, ms))
const di = (...a) => console.log('##', N, ...a.map(x => typeof x === 'string' ? x : JSON.stringify(x)))
const nav = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const abrir = async (r, { w = 1366, h = 768, d = 1, idioma = 'es', tema = 'light', sinImg = false, guardado = true, quieto = true } = {}) => {
  const ctx = await nav.createBrowserContext(), p = await ctx.newPage()
  p.errores = []
  p.on('console', m => ['error', 'warn'].includes(m.type()) && p.errores.push(m.text().slice(0, 200))); p.on('pageerror', e => p.errores.push(String(e)))
  await p.setViewport({ width: w, height: h, deviceScaleFactor: d, isMobile: w < 900, hasTouch: w < 900 })
  await p.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: tema }, ...(quieto ? [{ name: 'prefers-reduced-motion', value: 'reduce' }] : [])])
  if (guardado) await p.evaluateOnNewDocument((language, mode) => { if (!localStorage.getItem('cv')) localStorage.setItem('cv', JSON.stringify({ state: { mode, language }, version: 1 })) }, idioma, tema)
  if (sinImg) { await p.setRequestInterception(true); p.on('request', q => q.resourceType() === 'image' ? q.abort() : q.continue()) }
  await p.goto(url(r), { waitUntil: 'networkidle0' })
  await p.evaluate(async () => { await document.fonts.ready; for (let y = 0; y < document.body.scrollHeight; y += 300) { scrollTo(0, y); await new Promise(z => setTimeout(z, 25)) } scrollTo(0, 0) })
  await esp(350)
  p.cerrar = () => ctx.close()
  return p
}
const P = process.env.PARTE.split(':'), quiere = n => P[0] === n
const paso = async (n, f) => { if (!quiere(n)) return; try { await f() } catch (e) { di(n, 'ERROR', String(e.stack).slice(0, 400)) } }
const foto = async (p, n, o = {}) => { const b = await p.screenshot({ type: 'webp', quality: 78, encoding: 'base64', ...o }); for (let i = 0; i < b.length; i += 8000) console.log(`IMG ${N}-${n} ${b.slice(i, i + 8000)}`) }
const idiomaA = (p, c) => p.evaluate(c => [...document.querySelectorAll('header button')].find(b => b.lang === c).click(), c)

await paso('portada', async () => {
  for (const [w, h] of [[320, 640], [390, 844], [412, 915], [600, 960], [768, 1024], [900, 1200], [1024, 768], [1200, 900], [1366, 768], [1920, 1080]]) {
    const p = await abrir('/', { w, h })
    const m = () => p.evaluate(() => { const c = document.querySelector('main .MuiPaper-root').getBoundingClientRect(); const b = document.querySelector('main .MuiButton-root').getBoundingClientRect(); const chips = [...document.querySelectorAll('main .MuiChip-root')].filter(e => getComputedStyle(e).visibility !== 'hidden' && e.getBoundingClientRect().width).map(e => Math.round(e.getBoundingClientRect().width)); return { vista: [innerWidth, document.documentElement.scrollWidth], lineas: [...document.querySelectorAll('main p.MuiTypography-body1')].filter(e => getComputedStyle(e).visibility !== 'hidden' && e.offsetHeight).map(e => e.offsetHeight), tarjeta: Math.round(c.top), alto: Math.round(c.height), boton: Math.round(b.top), chips } })
    const es = await m(); await idiomaA(p, 'en'); await esp(500); const en = await m()
    di('PORTADA', `${w}x${h}`, 'salto tarjeta', en.tarjeta - es.tarjeta, 'boton', en.boton - es.boton, 'es', es, 'en', en)
    await p.cerrar()
  }
})
await paso('logos', async () => {
  for (const r of RUTAS.slice(1).filter(x => x === P[1])) for (const w of [390, 700, 1024, 1366, 1920]) {
    const alt = []
    for (const sinImg of [true, false]) { const p = await abrir(r, { w, h: 900, sinImg }); alt.push(await p.evaluate(() => [...document.querySelectorAll('main .MuiCard-root')].map(e => Math.round(e.getBoundingClientRect().height)))); await p.cerrar() }
    di('LOGOS', r, w, 'crecen', alt[0].map((a, i) => alt[1][i] - a).join(','), 'suma', alt[1].reduce((a, b) => a + b, 0))
  }
})
await paso('rutas', async () => {
  for (const r of ['/experiencia', '/experiencia/', '/PROYECTOS', '/', '/no-existe', '/no-existe/']) {
    const p = await abrir(r)
    di('RUTA', r, await p.evaluate(() => ({ titulo: document.title, robots: document.querySelector('meta[name=robots]').content.slice(0, 8), actual: [...document.querySelectorAll('header nav [aria-current]')].map(e => e.textContent), recorrido: [...document.querySelectorAll('main nav a')].map(e => e.textContent), enlace404: [...document.querySelectorAll('main a')].map(e => e.getAttribute('href')).slice(0, 2), h1: document.querySelector('main h1')?.innerText })))
    if (r === '/no-existe') { await p.evaluate(() => document.querySelector('main .MuiButton-root').click()); await esp(500); di('RUTA 404 boton', await p.evaluate(() => location.hash + ' ' + document.title)) }
    await p.cerrar()
  }
})
await paso('nombres', async () => {
  for (const idioma of ['es', 'en']) {
    const p = await abrir('/herramientas', { idioma })
    di('PIE', idioma, await p.evaluate(() => [...document.querySelectorAll('footer a')].map(e => e.getAttribute('aria-label'))), 'alts', await p.evaluate(() => [...document.querySelectorAll('main img')].map(e => e.alt)))
    await p.cerrar()
  }
})
await paso('boton', async () => {
  for (const w of [320, 360, 375, 390, 412, 500, 600, 700, 768, 900, 1024, 1200, 1280, 1366, 1536, 1920]) for (const idioma of ['es', 'en']) {
    const p = await abrir('/proyectos', { w, h: 900, idioma })
    di('BOTON', w, idioma, await p.evaluate(() => { const b = document.querySelector('main .MuiCard-root .MuiButton-root'), c = b.closest('.MuiCard-root'), h = c.querySelector('h3'); const R = e => e.getBoundingClientRect(), r = document.createRange(); r.selectNodeContents(h); const n = R(r), x = R(b), k = R(c); return { desborde: document.documentElement.scrollWidth - innerWidth, tarjeta: Math.round(k.width), alLado: x.top < n.bottom && x.left >= n.right, hueco: Math.round(x.left - n.right), derecha: Math.round(k.right - x.right), textoDer: Math.round(k.right - R([...c.querySelectorAll('p')].at(-1)).right), lineasNombre: r.getClientRects().length, boton: [Math.round(x.width), Math.round(x.height)], cuantos: document.querySelectorAll('main .MuiCard-root .MuiButton-root').length } }), p.errores)
    await p.cerrar()
  }
  for (const [w, d, tema] of [[1366, 1.5, "light"], [1920, 1, "dark"], [1024, 1.5, "light"], [390, 2, "light"], [320, 2, 'dark']]) for (const idioma of ['es', 'en']) {
    const p = await abrir('/proyectos', { w, h: 900, d, idioma, tema }); await p.evaluate(AXE)
    di('AXE', w, tema, idioma, await p.evaluate(async () => (await axe.run()).violations.map(z => z.id)))
    await p.evaluate(() => { const c = document.querySelector('main .MuiCard-root .MuiButton-root').closest('.MuiCard-root'); c.dataset.f = 1; scrollTo(0, c.getBoundingClientRect().top + scrollY - 100) }); await esp(300)
    await foto(p, `proyecto-${w}-${tema}-${idioma}`); await p.cerrar()
  }
})
await paso('letra', async () => {
  for (const r of ['/estudios', '/herramientas', '/proyectos', '/']) {
    const p = await abrir(r, { tema: 'dark' })
    di('LETRA', r, await p.evaluate(() => { const s = e => e && getComputedStyle(e); const c = document.querySelector('main .MuiCard-root, main .MuiPaper-elevation2'); return { titulo: s(document.querySelector('.MuiCard-root h3'))?.fontWeight, boton: s(document.querySelector('main .MuiButton-root'))?.fontWeight, esquema: s(document.documentElement).colorScheme, tarjeta: [s(c)?.backgroundColor, s(c)?.backgroundImage], barra: [s(document.querySelector('header')).backgroundColor, s(document.querySelector('header')).backgroundImage] } }))
    await p.cerrar()
  }
})
await paso('ancho', async () => {
  for (const w of [1366, 1536, 1920, 2560]) { const p = await abrir('/experiencia', { w, h: 1080 }); di('ANCHO', w, await p.evaluate(() => { const c = document.querySelector('main .MuiCard-root').getBoundingClientRect(); const t = Math.max(...[...document.querySelectorAll('main .MuiCard-root')[0].querySelectorAll('li span')].map(e => e.getBoundingClientRect().right)); return { izq: Math.round(c.left), ancho: Math.round(c.width), vacio: Math.round(c.right - t), vaciopct: Math.round(100 * (c.right - t) / c.width) } })); await p.cerrar() }
})
await paso('secciones', async () => {
  for (const r of ['/estudios', '/herramientas', '/proyectos']) for (const w of [320, 360, 390, 412, 500, 600, 768, 844, 899, 900, 1024, 1366, 1920]) {
    const p = await abrir(r, { w, h: 900 })
    di('SECCIONES', r, w, await p.evaluate(() => { const c = [...document.querySelectorAll('main .MuiCard-root')].map(e => e.getBoundingClientRect()); return { izq: Math.round(Math.min(...c.map(b => b.left))), der: Math.round(document.documentElement.clientWidth - Math.max(...c.map(b => b.right))), ancho: Math.round(c[0].width), cols: new Set(c.map(b => Math.round(b.left))).size, pagina: document.documentElement.scrollWidth, alto: document.documentElement.scrollHeight } }))
    await p.cerrar()
  }
})
await paso('red', async () => {
  const med = a => a.sort((x, y) => x - y)[Math.floor(a.length / 2)]
  for (const r of ['/', '/estudios']) {
    const lcp = [], fotoIni = [], paso2 = []; let extra
    for (let k = 0; k < 5; k++) {
      const ctx = await nav.createBrowserContext(), p = await ctx.newPage(), avisos = [], pedidos = []
      p.on('console', m => ['error', 'warn'].includes(m.type()) && avisos.push(m.text().slice(0, 160)))
      p.on('request', q => pedidos.push(q.url().split('/').pop()))
      await p.setViewport({ width: 390, height: 844, isMobile: true })
      const c = await p.createCDPSession(); await c.send('Network.enable')
      await c.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 }); await c.send('Emulation.setCPUThrottlingRate', { rate: 4 })
      await p.evaluateOnNewDocument(() => { new PerformanceObserver(l => { window.lcp = l.getEntries().at(-1) }).observe({ type: 'largest-contentful-paint', buffered: true }) })
      await p.goto(url(r), { waitUntil: 'load' }); await esp(5000)
      const m = await p.evaluate(() => ({ lcp: Math.round(window.lcp?.startTime), que: window.lcp?.element?.tagName, foto: Math.round(performance.getEntriesByName(location.origin + '/WillyNegro.webp')[0]?.startTime ?? -1) }))
      lcp.push(m.lcp); fotoIni.push(m.foto)
      const t = await p.evaluate(async () => { const a = performance.now(); let giro = false; location.hash = '#/proyectos'; while (!document.querySelector('main .MuiCard-root h3')?.textContent.match(/Metrol|Measure|Laborat/)) { giro ||= !!document.querySelector('main .MuiCircularProgress-root'); await new Promise(requestAnimationFrame) } return [Math.round(performance.now() - a), giro] })
      paso2.push(t[0]); extra = { que: m.que, giro: t[1], avisos, chunks: pedidos.filter(x => /\.js$/.test(x)).length, foto: pedidos.filter(x => x.startsWith('Willy')).length }
      await ctx.close()
    }
    di('RED', r, 'LCP', med(lcp), lcp, 'inicio foto', med(fotoIni), 'pasar a Proyectos ms', med(paso2), extra)
  }
})
await paso('imprimir', async () => {
  for (const r of RUTAS) for (const [tema, idioma, baja] of [['dark', 'es', true], ['dark', 'en', false]]) {
    const ctx = await nav.createBrowserContext(), p = baja ? await abrir(r, { tema, idioma }) : await ctx.newPage()
    if (!baja) { await p.setViewport({ width: 1366, height: 768 }); await p.evaluateOnNewDocument((language, mode) => localStorage.setItem('cv', JSON.stringify({ state: { mode, language }, version: 1 })), idioma, tema); await p.goto(url(r), { waitUntil: 'networkidle0' }) }
    const b = Buffer.from(await p.pdf({ format: 'Letter', preferCSSPageSize: false })).toString('base64')
    for (let i = 0; i < b.length; i += 8000) console.log(`PDF ${N}-${r === '/' ? 'inicio' : r.slice(1)}-${idioma} ${b.slice(i, i + 8000)}`)
    di('IMPRIMIR', r, idioma, 'pdf', b.length, 'tras imprimir', await p.evaluate(() => getComputedStyle(document.body).backgroundColor))
    await ctx.close()
  }
})
await paso('idioma', async () => {
  for (const [nombre, idiomas, ua] of [['ingles', ['en-US', 'en']], ['espanol', ['es-CO', 'en']], ['portugues', ['pt-BR', 'en']], ['frances', ['fr-FR']], ['google', ['en-US'], 'Mozilla/5.0 (Linux; Android 6.0.1) AppleWebKit/537.36 Chrome/143.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)']]) {
    const ctx = await nav.createBrowserContext(), p = await ctx.newPage()
    const c = await p.createCDPSession()
    await c.send('Emulation.setUserAgentOverride', { userAgent: ua ?? await nav.userAgent(), acceptLanguage: idiomas.join(',') })
    await p.goto(url('/'), { waitUntil: 'networkidle0' })
    di('IDIOMA', nombre, await p.evaluate(() => ({ lang: document.documentElement.lang, titulo: document.title, nav: navigator.languages, guardado: localStorage.getItem('cv') })))
    if (nombre === 'ingles') { await idiomaA(p, 'es'); await esp(300); await p.reload({ waitUntil: 'networkidle0' }); di('IDIOMA elegido es y recargado', await p.evaluate(() => document.documentElement.lang)) }
    await ctx.close()
  }
})
await paso('texto', async () => {
  for (const r of RUTAS) for (const w of [390, 1366, 1536, 1920, 2560]) {
    const p = await abrir(r, { w, h: 900 })
    di('TEXTO', r, w, await p.evaluate(() => { const m = {}; for (const e of document.querySelectorAll('main p, main span, main li')) { const t = [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim(); if (t.length < 40 || getComputedStyle(e).visibility === 'hidden') continue; const k = getComputedStyle(e).fontSize; m[k] = (m[k] ?? 0) + 1 } return { m, pie: [...document.querySelectorAll('footer a span')].filter(e => e.offsetWidth).map(e => getComputedStyle(e).fontSize).join(), lugar: [...document.querySelectorAll('main .MuiCard-root p')].slice(0, 4).map(e => getComputedStyle(e).fontSize).join(), alto: document.documentElement.scrollHeight } }))
    await p.cerrar()
  }
})
await paso('axe', async () => {
  let n = 0
  for (const r of [...RUTAS, '/no-existe'].filter(x => !P[1] || x === P[1])) for (const idioma of ['es', 'en']) for (const tema of ['light', 'dark']) for (const [w, h] of [[390, 844], [1366, 768]]) {
    const p = await abrir(r, { w, h, idioma, tema }); await p.evaluate(AXE)
    const x = await p.evaluate(() => axe.run(document, { rules: { 'target-size': { enabled: true } } })); n++
    const v = x.violations.map(z => [z.id, z.nodes.length, z.nodes[0].html.slice(0, 160)]), cd = x.incomplete.filter(z => z.id === 'color-contrast').flatMap(z => z.nodes).map(q => q.html.replace(/class="[^"]*"/, '').slice(0, 70) + ' ' + q.any[0]?.data?.messageKey)
    const peor = x.passes.flatMap(z => z.nodes.flatMap(q => q.any.map(a => a.data?.contrastRatio))).filter(Boolean).sort((a, b) => a - b)[0]
    if (v.length || p.errores.length || cd.length) di('AXE', r, idioma, tema, w, 'fallas', v, 'contraste sin medir', cd, 'errores', p.errores)
    if (r !== '/no-existe') di('CONTRASTE', r, idioma, tema, w, 'peor', peor ?? '-')
    await p.cerrar()
  }
  di('AXE combinaciones', n)
})
await paso('desborde', async () => {
  let malos = 0, n = 0
  for (const r of [...RUTAS, '/no-existe'].filter(x => !P[1] || x === P[1])) for (const idioma of ['es', 'en']) for (const [w, h] of [[320, 640], [390, 844], [412, 915], [500, 900], [600, 900], [844, 390], [1024, 768], [1200, 800], [1366, 768], [1920, 1080]]) {
    const p = await abrir(r, { w, h, idioma }); n++
    const m = await p.evaluate(() => { const w = document.documentElement.clientWidth, l = []; if (document.documentElement.scrollWidth > w) l.push('pagina ' + document.documentElement.scrollWidth); for (const e of document.querySelectorAll('body *')) { const c = getComputedStyle(e); if (c.visibility === 'hidden' || c.display === 'none' || e.closest('.MuiDrawer-root')) continue; const b = e.getBoundingClientRect(); if (b.width && b.left > -9000 && (b.right > w + 1 || b.left < -1)) l.push(e.tagName + ' ' + e.textContent.slice(0, 30)); if (e.matches('.MuiButton-root') && b.height > 60) l.push('boton partido ' + e.textContent) } return l.slice(0, 5) })
    if (m.length) { malos++; di('DESBORDE', r, idioma, w, m) }
    await p.cerrar()
  }
  di('DESBORDE combinaciones', n, 'con problema', malos)
})
await paso('cajon', async () => {
  for (const tema of ['light', 'dark']) for (const idioma of ['es', 'en']) {
    const p = await abrir('/estudios', { w: 390, h: 844, d: 1.5, tema, idioma })
    await p.tap('header button'); await esp(500); await p.evaluate(AXE)
    di('CAJON', tema, idioma, await p.evaluate(async () => { const x = await axe.run(); const a = document.querySelector('.MuiDrawer-paper [aria-current]'), s = getComputedStyle(a); const c = axe.commons.color; return { fallas: x.violations.map(z => z.id), actual: a.textContent, fondo: s.backgroundColor, color: s.color, peso: getComputedStyle(a.querySelector('p, span')).fontWeight, peor: x.passes.flatMap(z => z.nodes.flatMap(q => q.any.map(w => w.data?.contrastRatio))).filter(Boolean).sort((m, n) => m - n)[0] } }))
    if ((tema === 'dark') === (idioma === 'es')) await foto(p, `cajon-390-${tema}-${idioma}`)
    await p.cerrar()
  }
})
await paso('tema', async () => {
  const p = await abrir('/', { tema: 'light', guardado: false })
  const f = () => p.evaluate(() => getComputedStyle(document.body).backgroundColor + ' ' + document.documentElement.lang + ' ' + localStorage.getItem('cv'))
  di('TEMA inicio claro', await f()); await idiomaA(p, 'en'); await esp(300); di('TEMA tras EN', await f())
  await p.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }]); await p.reload({ waitUntil: 'networkidle0' }); di('TEMA recargado con sistema oscuro', await f())
  await p.evaluate(() => [...document.querySelectorAll('header button')].filter(b => b.offsetParent).slice(-1)[0].click()); await esp(300); di('TEMA tras pulsar boton', await f())
  await p.reload({ waitUntil: 'networkidle0' }); di('TEMA recargado, elegido', await f()); await p.cerrar()
})
const FOTOS = [['/', 1366, 768, 1, 'es', 'light'], ['/', 1920, 1080, 1, 'es', 'dark'], ['/', 390, 844, 1.5, 'es', 'light'], ['/experiencia', 1366, 768, 1, 'es', 'light'], ['/experiencia', 1920, 1080, 1, 'es', 'dark'], ['/experiencia', 390, 844, 1.5, 'es', 'light'], ['/estudios', 1366, 768, 1, 'es', 'light'], ['/estudios', 390, 844, 1.5, 'es', 'light'], ['/herramientas', 1366, 768, 1, 'es', 'light'], ['/proyectos', 1366, 768, 1, 'en', 'dark'], ['/proyectos', 390, 844, 1.5, 'es', 'light']]
await paso('final', async () => { for (const [w, h, d] of [[1366, 768, 1], [390, 844, 1.5]]) { const p = await abrir('/estudios', { w, h, d }); await p.evaluate(() => scrollTo(0, document.body.scrollHeight)); await esp(400); await foto(p, `estudios-final-${w}`); await p.cerrar() } })
for (const [r, w, h, d, idioma, tema] of FOTOS) await paso('foto', async () => { const p = await abrir(r, { w, h, d, idioma, tema }); await foto(p, `${r === '/' ? 'inicio' : r.slice(1)}-${w}-${tema}-${idioma}`); await p.cerrar() })
if (N === 'despues') await paso('readme', async () => { const p = await abrir('/', { w: 1280, h: 820 }); await foto(p, 'README', { quality: 82 }); await p.cerrar() })
await nav.close(); process.exit(0)
