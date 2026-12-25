import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import zlib from 'node:zlib'
import { createRequire } from 'node:module'
import puppeteer from 'puppeteer-core'
import lighthouse, { desktopConfig } from 'lighthouse'

const require = createRequire(import.meta.url)
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8')
const { NOMBRE, DIST, URL_BASE, PARTE } = process.env
const hacer = x => PARTE.split('+').includes(x)
const SALIDA = 'salida'
fs.mkdirSync(`${SALIDA}/capturas`, { recursive: true })
const TODAS = ['/', '/experiencia', '/estudios', '/herramientas', '/proyectos']
const RUTAS = process.env.RUTA ? [process.env.RUTA] : TODAS
const nom = r => (r === '/' ? 'inicio' : r.slice(1))
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' }

let base = URL_BASE
if (DIST) {
  const raiz = path.resolve(DIST)
  const cache = new Map()
  const s = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname)
    if (p === '/') p = '/index.html'
    const f = path.join(raiz, p)
    if (!f.startsWith(raiz) || !fs.existsSync(f)) { res.writeHead(404); return res.end('Not Found') }
    const ext = path.extname(f)
    const h = { 'content-type': TIPOS[ext] ?? 'application/octet-stream', 'cache-control': 'public, max-age=0, s-maxage=300' }
    let c = cache.get(f)
    if (!c) {
      const crudo = fs.readFileSync(f)
      const comprimible = ['.html', '.js', '.css', '.svg', '.xml', '.txt'].includes(ext)
      c = { b: comprimible ? zlib.brotliCompressSync(crudo, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 } }) : crudo, br: comprimible }
      cache.set(f, c)
    }
    if (c.br) h['content-encoding'] = 'br'
    h['content-length'] = c.b.length
    res.writeHead(200, h); res.end(c.b)
  })
  await new Promise(r => s.listen(4173, r))
  base = 'http://localhost:4173'
}
const url = r => `${base}/${r === '/' ? '' : '#' + r}`
const espera = ms => new Promise(r => setTimeout(r, ms))
const navegador = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--remote-debugging-port=9222'] })
const out = { nombre: NOMBRE, base, chrome: await navegador.version() }
const di = (...a) => console.log('##', ...a)

// 1. Lighthouse: mediana de 3 en telefono y en computador
const mediana = l => [...l].sort((a, b) => a - b)[Math.floor(l.length / 2)]
out.lighthouse = []
for (const modo of ['telefono', 'computador']) {
  if (!hacer('lh')) break
  for (const r of RUTAS) {
    const n = 3
    const corridas = []
    for (let i = 0; i < n; i++) {
      const x = await lighthouse(url(r), { port: 9222, logLevel: 'error', output: 'json' }, modo === 'computador' ? desktopConfig : undefined)
      corridas.push(x.lhr)
      if (i === 0) fs.writeFileSync(`${SALIDA}/lh-${modo}-${nom(r)}.json`, x.report)
    }
    const a = k => mediana(corridas.map(c => c.audits[k]?.numericValue ?? 0))
    const c = corridas[0]
    const fila = {
      modo, ruta: r, n, version: c.lighthouseVersion,
      notas: Object.fromEntries(Object.keys(c.categories).map(k => [k, Math.round(100 * mediana(corridas.map(z => z.categories[k].score ?? 0)))])),
      FCP: Math.round(a('first-contentful-paint')), LCP: Math.round(a('largest-contentful-paint')), TBT: Math.round(a('total-blocking-time')), CLS: +a('cumulative-layout-shift').toFixed(4), SI: Math.round(a('speed-index')),
      kB: Math.round(a('total-byte-weight') / 1024),
      fallas: Object.values(c.audits).filter(z => z.score !== null && z.score < 0.9 && z.scoreDisplayMode !== 'informative').map(z => `${z.id}=${z.score}${z.displayValue ? ` (${z.displayValue})` : ''}`),
    }
    out.lighthouse.push(fila)
    di('LH', JSON.stringify(fila))
    const corto = z => JSON.stringify(z, (k, v) => (['node', 'subItems', 'items', 'details', 'snippet', 'nodeLabel', 'score', 'selector', 'cause', 'value', 'duration', 'subpart', 'label'].includes(k) || k === '' || /^\d+$/.test(k) ? v : undefined)).slice(0, 1800)
    di('LCP', r, modo, corto(c.audits['lcp-breakdown-insight']?.details), 'CLS', corto(c.audits['cls-culprits-insight']?.details ?? c.audits['layout-shifts']?.details))
    if (i0(r, modo)) {
      for (const it of c.audits['network-requests']?.details?.items ?? []) di('RED', r, it.resourceType, it.transferSize, it.url, `cc=${it.protocol}`)
    }
  }
}
function i0(r, modo) { return modo === 'telefono' && (r === '/' || r === '/experiencia') }

// 2. Pagina por pagina
const VISTAS = { t320: [320, 640, 2], t390: [390, 844, 2], h844: [844, 390, 2], z200: [683, 384, 2], pc: [1366, 768, 1] }
const abrir = async (r, { vista = 'pc', idioma = 'es', tema = 'light', quieto = true } = {}) => {
  const ctx = await navegador.createBrowserContext()
  const p = await ctx.newPage()
  p.errores = []
  p.on('console', m => m.type() === 'error' && p.errores.push(m.text()))
  p.on('pageerror', e => p.errores.push(String(e)))
  const [w, h, d] = VISTAS[vista]
  await p.setViewport({ width: w, height: h, deviceScaleFactor: d, isMobile: vista[0] === 't' || vista[0] === 'h', hasTouch: vista[0] === 't' || vista[0] === 'h' })
  await p.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: tema }, ...(quieto ? [{ name: 'prefers-reduced-motion', value: 'reduce' }] : [])])
  await p.evaluateOnNewDocument((language, mode) => { if (!localStorage.getItem('cv')) localStorage.setItem('cv', JSON.stringify({ state: { mode, language }, version: 1 })) }, idioma, tema)
  await p.goto(url(r), { waitUntil: 'networkidle0', timeout: 60000 })
  await p.evaluate(() => document.fonts.ready)
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise(z => setTimeout(z, 30)) } scrollTo(0, 0) })
  await espera(400)
  p.cerrar = () => ctx.close()
  return p
}
const desborde = () => {
  const w = document.documentElement.clientWidth
  const malos = []
  for (const e of document.querySelectorAll('body *')) {
    const cs = getComputedStyle(e)
    if (cs.visibility === 'hidden' || cs.display === 'none' || e.closest('.MuiDrawer-root')) continue
    const b = e.getBoundingClientRect()
    if (b.width && b.left > -9000 && (b.right > w + 1 || b.left < -1)) malos.push(`${e.tagName}.${String(e.className.baseVal ?? e.className).split(' ').slice(-1)} ${Math.round(b.left)}..${Math.round(b.right)} "${e.textContent.slice(0, 30)}"`)
    else if (['hidden', 'clip'].includes(cs.overflowX) && e.scrollWidth > e.clientWidth + 1 && e.textContent.trim() && e.clientWidth > 1) malos.push(`CORTADO ${e.tagName} ${e.clientWidth}<${e.scrollWidth} "${e.textContent.slice(0, 40)}"`)
  }
  return { ancho: w, pagina: document.documentElement.scrollWidth, malos: malos.slice(0, 12) }
}
out.axe = []
if (hacer('axe')) for (const r of [...RUTAS, ...(RUTAS[0] === '/' ? ['/no-existe'] : [])]) for (const idioma of ['es', 'en']) for (const tema of ['light', 'dark']) for (const vista of ['t390', 'pc']) {
  const p = await abrir(r, { idioma, tema, vista })
  await p.evaluate(AXE)
  const x = await p.evaluate(() => axe.run(document, { rules: { 'target-size': { enabled: true } } }))
  const v = x.violations.map(z => ({ id: z.id, impacto: z.impact, tags: z.tags.filter(t => /wcag|best/.test(t)).join(','), n: z.nodes.length, ej: z.nodes.slice(0, 3).map(q => ({ html: q.html.slice(0, 200), que: q.failureSummary.slice(0, 300) })) }))
  const dudas = x.incomplete.map(z => `${z.id}:${z.nodes.length}`)
  out.axe.push({ r, idioma, tema, vista, v, dudas, ok: x.passes.length, errores: p.errores, v_axe: x.testEngine.version })
  di('AXE', r, idioma, tema, vista, 'fallas', JSON.stringify(v), 'dudas', dudas.join(' '), 'ok', x.passes.length, p.errores.length ? JSON.stringify(p.errores) : '')
  await p.cerrar()
}
// 3. Reflujo: 320, 390, telefono horizontal y zoom 200 % sobre 1366
out.reflujo = []
if (hacer('axe')) for (const r of RUTAS) for (const idioma of ['es', 'en']) for (const vista of Object.keys(VISTAS)) {
  const p = await abrir(r, { idioma, vista })
  const d = await p.evaluate(desborde)
  await p.addStyleTag({ content: '*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}' })
  const e = await p.evaluate(desborde)
  out.reflujo.push({ r, idioma, vista, d, e })
  di('REFLUJO', r, idioma, vista, JSON.stringify(d), 'ESPACIADO', JSON.stringify(e))
  await p.cerrar()
  if (idioma === 'es') for (const tema of vista === 'pc' || vista === 't390' ? ['light', 'dark'] : ['light']) {
    const q = await abrir(r, { idioma, vista, tema })
    await q.screenshot({ path: `${SALIDA}/capturas/${nom(r)}-${vista}-${tema}.png`, fullPage: true })
    if (vista !== 'pc') await q.screenshot({ path: `${SALIDA}/capturas/${nom(r)}-${vista}-${tema}-pantalla.png` })
    await q.cerrar()
  }
}
// Contraste en oscuro: MUI pinta un degradado parejo sobre las superficies y axe
// no sabe calcularlo. Se cambia por el color plano equivalente y se vuelve a medir.
const CONTRASTE = (p) => p.evaluate(async () => {
  const num = s => (s.match(/[\d.]+/g) ?? []).map(Number)
  let n = 0
  for (const e of document.querySelectorAll('*')) {
    const c = getComputedStyle(e)
    const g = c.backgroundImage.match(/^linear-gradient\((rgba?\([^)]+\)), \1\)$/)
    if (!g) continue
    const f = num(c.backgroundColor), [r, gg, b, a = 1] = num(g[1])
    e.style.setProperty('background-color', `rgb(${[r, gg, b].map((v, i) => Math.round(v * a + f[i] * (1 - a))).join(',')})`, 'important')
    e.style.setProperty('background-image', 'none', 'important'); n++
  }
  await new Promise(z => setTimeout(z, 400))
  const x = await axe.run(document, { runOnly: ['color-contrast'] })
  const peor = x.passes.flatMap(z => z.nodes.flatMap(q => q.any.map(w => w.data?.contrastRatio))).filter(Boolean).sort((a, b) => a - b)[0]
  return { superficies: n, fallas: x.violations.flatMap(z => z.nodes.map(q => q.html.slice(0, 120) + JSON.stringify(q.any[0]?.data?.contrastRatio))), bien: x.passes[0]?.nodes.length ?? 0, dudas: x.incomplete.flatMap(z => z.nodes.map(q => q.html.slice(0, 100) + ' ' + q.any[0]?.data?.messageKey)).slice(0, 5), peor }
})
if (hacer('uso')) for (const r of RUTAS) for (const tema of ['light', 'dark']) for (const vista of ['t390', 'pc']) {
  const p = await abrir(r, { tema, vista })
  await p.evaluate(AXE)
  di('CONTRASTE', r, tema, vista, JSON.stringify(await CONTRASTE(p)))
  await p.cerrar()
}
// Capturas al registro, en base64, porque los artefactos no se pueden bajar
if (hacer('uso')) for (const [r, vista, tema] of [['/', 't390', 'light'], ['/', 'pc', 'dark'], ['/experiencia', 'pc', 'light'], ['/experiencia', 't390', 'dark'], ['/estudios', 'pc', 'light'], ['/herramientas', 'z200', 'light'], ['/proyectos', 't320', 'light']]) {
  const p = await abrir(r, { vista, tema })
  const b = await p.screenshot({ type: 'webp', quality: 70, encoding: 'base64' })
  const n = `${nom(r)}-${vista}-${tema}`
  for (let i = 0; i < b.length; i += 8000) console.log(`IMG ${n} ${b.slice(i, i + 8000)}`)
  await p.cerrar()
}
// 4. Movimiento reducido
if (hacer('uso')) {
  for (const quieto of [true, false]) {
    const p = await abrir('/', { quieto })
    const rol = () => p.evaluate(() => [...document.querySelectorAll('main p')].filter(e => getComputedStyle(e).visibility !== 'hidden').slice(1, 2).map(e => e.textContent)[0])
    const a = await rol(); await espera(7000); const b = await rol()
    const estilos = await p.evaluate(() => ({ corriendo: document.getAnimations().filter(z => z.playState === 'running').length }))
    di('MOVIMIENTO', quieto ? 'reducido' : 'normal', JSON.stringify({ a, b, cambia: a !== b, ...estilos }))
    await p.cerrar()
  }
  const p = await abrir('/experiencia', { quieto: true })
  di('MOVIMIENTO transiciones', JSON.stringify(await p.evaluate(() => {
    const c = {}
    for (const e of document.querySelectorAll('body *')) { const s = getComputedStyle(e); if (s.transitionDuration.split(',').some(z => parseFloat(z) > 0)) { const k = `${s.transitionProperty} ${s.transitionDuration}`; c[k] = (c[k] ?? 0) + 1 } }
    return c
  })))
  const t = await p.$('.MuiCard-root'); await t.hover(); await espera(500)
  di('MOVIMIENTO tarjeta', await p.evaluate(e => getComputedStyle(e).transform, t))
  await p.cerrar()
}
// 5. Teclado: orden de foco, y donde queda al cambiar de pagina
const foco = p => p.evaluate(() => { const e = document.activeElement; const b = e.getBoundingClientRect(); const s = getComputedStyle(e); return { q: `${e.tagName}#${e.id} ${(e.getAttribute('aria-label') ?? e.textContent).slice(0, 50)}`, y: Math.round(b.top), alto: Math.round(b.height), anillo: `${s.outlineStyle} ${s.outlineWidth}`, tapado: (() => { const m = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return m ? !(e.contains(m) || m.contains(e)) : 'fuera' })() } })
if (hacer('uso')) for (const r of RUTAS) {
  const p = await abrir(r)
  const l = []
  for (let i = 0; i < 25; i++) { await p.keyboard.press('Tab'); const f = await foco(p); if (f.q.startsWith('BODY')) break; l.push(f) }
  di('TECLADO', r, JSON.stringify(l))
  await p.cerrar()
}
if (hacer('uso')) {
  const p = await abrir('/experiencia')
  await p.focus('main nav a:last-child'); await p.keyboard.press('Enter'); await espera(1500)
  di('FOCO tras Siguiente', await p.evaluate(() => location.hash + ' y=' + scrollY + ' ' + document.title), JSON.stringify(await foco(p)))
  await p.cerrar()
  const q = await abrir('/', { vista: 't390' })
  await q.tap('header button'); await espera(600)
  await q.evaluate(AXE)
  di('CAJON axe', JSON.stringify((await q.evaluate(() => axe.run())).violations.map(z => [z.id, z.nodes.map(n => n.html.slice(0, 150))])))
  { const b = await q.screenshot({ type: 'webp', quality: 70, encoding: 'base64' }); for (let i = 0; i < b.length; i += 8000) console.log(`IMG cajon-t390 ${b.slice(i, i + 8000)}`) }
  await q.tap('.MuiDrawer-paper nav li:nth-child(2) a'); await espera(1500)
  di('FOCO tras cajon', JSON.stringify(await foco(q)))
  await q.cerrar()
}
// 6. Lo que recibe un lector de pantalla
if (hacer('uso')) for (const r of RUTAS) {
  const p = await abrir(r)
  const a = await p.accessibility.snapshot({ interestingOnly: true })
  fs.writeFileSync(`${SALIDA}/arbol-${nom(r)}.json`, JSON.stringify(a, null, 1))
  const l = []
  const rec = (n, k) => { l.push(`${' '.repeat(k)}${n.role}: ${(n.name ?? '').slice(0, 90)}${n.level ? ` (h${n.level})` : ''}`); n.children?.forEach(c => rec(c, k + 1)) }
  rec(a, 0)
  di('ARBOL', r, '\n' + l.slice(0, 70).join('\n'))
  await p.cerrar()
}
fs.writeFileSync(`${SALIDA}/medidas.json`, JSON.stringify(out, null, 1))
await navegador.close()
process.exit(0)
