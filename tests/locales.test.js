import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'

import { es } from '../src/locales/es.js'
import { en } from '../src/locales/en.js'
import { SUPPORTED_LANGUAGES } from '../src/store/browserLanguage.js'

const publicDir = new URL('../public/', import.meta.url)
const locales = { es, en }

// Todas las rutas de clave de un objeto, incluidos los indices de array.
const rutasDeClave = (valor, prefijo = '') => {
  if (Array.isArray(valor)) {
    return valor.flatMap((v, i) => {
      const ruta = `${prefijo}[${i}]`
      return v && typeof v === 'object' ? rutasDeClave(v, ruta) : [ruta]
    })
  }
  if (valor && typeof valor === 'object') {
    return Object.keys(valor).flatMap(k => {
      const ruta = prefijo ? `${prefijo}.${k}` : k
      return valor[k] && typeof valor[k] === 'object' ? rutasDeClave(valor[k], ruta) : [ruta]
    })
  }
  return [prefijo]
}

const duplicados = lista => {
  const vistos = new Set()
  return [...new Set(lista.filter(v => (vistos.has(v) ? true : (vistos.add(v), false))))]
}

// Este es el invariante que mas caro sale romper: una clave presente en un
// idioma y ausente en el otro revienta la pagina que la lee en cuanto alguien
// pulsa el conmutador.
test('es y en exponen exactamente las mismas rutas de clave', () => {
  const soloEs = rutasDeClave(es).filter(r => !new Set(rutasDeClave(en)).has(r))
  const soloEn = rutasDeClave(en).filter(r => !new Set(rutasDeClave(es)).has(r))
  assert.deepEqual(soloEs, [], `claves solo en es.js: ${soloEs.join(', ')}`)
  assert.deepEqual(soloEn, [], `claves solo en en.js: ${soloEn.join(', ')}`)
})

test('cada ruta del menu tiene metadatos seo en ambos idiomas', () => {
  for (const [nombre, loc] of Object.entries(locales)) {
    for (const { ruta } of loc.nav.items) {
      assert.ok(loc.seo[ruta], `${nombre}: falta seo para ${ruta}`)
      assert.ok(loc.seo[ruta].titulo, `${nombre}: ${ruta} sin titulo`)
      assert.ok(loc.seo[ruta].descripcion, `${nombre}: ${ruta} sin descripcion`)
    }
  }
})

test('no hay entradas seo que no correspondan a una ruta del menu', () => {
  for (const [nombre, loc] of Object.entries(locales)) {
    const rutas = new Set(loc.nav.items.map(i => i.ruta))
    const huerfanas = Object.keys(loc.seo).filter(r => !rutas.has(r))
    assert.deepEqual(huerfanas, [], `${nombre}: seo huerfano para ${huerfanas.join(', ')}`)
  }
})

// Los limites estan documentados en GUIA-DEL-REPO.md: por encima, el buscador trunca.
test('los titulos seo no pasan de 60 caracteres y las descripciones de 160', () => {
  const excesos = []
  for (const [nombre, loc] of Object.entries(locales)) {
    for (const [ruta, meta] of Object.entries(loc.seo)) {
      if (meta.titulo.length > 60) excesos.push(`${nombre} ${ruta} titulo ${meta.titulo.length}`)
      if (meta.descripcion.length > 160) excesos.push(`${nombre} ${ruta} descripcion ${meta.descripcion.length}`)
    }
  }
  assert.deepEqual(excesos, [], excesos.join(' | '))
})

test('toda imagen referenciada en los locales existe en public/', () => {
  const archivos = new Set(fs.readdirSync(publicDir))
  const referencias = new Set()
  const recorrer = valor => {
    if (Array.isArray(valor)) return valor.forEach(recorrer)
    if (valor && typeof valor === 'object') return Object.values(valor).forEach(recorrer)
    if (typeof valor === 'string' && /\.(png|jpe?g|webp|svg|gif)$/i.test(valor)) {
      referencias.add(valor.replace(/^\//, ''))
    }
  }
  recorrer(locales)
  const ausentes = [...referencias].filter(r => !archivos.has(r))
  assert.deepEqual(ausentes, [], `referenciadas pero ausentes: ${ausentes.join(', ')}`)
})

// Cada pagina usa un campo distinto como key de React. Un duplicado no rompe
// nada visible, pero descoloca el estado al reordenar o filtrar.
test('las claves de React de cada listado son unicas', () => {
  for (const [nombre, loc] of Object.entries(locales)) {
    const casos = [
      ['experiencia (alt)', loc.experiencia.map(e => e.alt)],
      ['estudios (institucion+estudio)', loc.estudios.tarjetas.map(c => c.institucion + c.estudio)],
      ['herramientas (titulo)', loc.estudios.herramientas.items.map(i => i.titulo)],
      ['proyectos (nombre)', loc.proyectos.items.map(p => p.nombre)],
    ]
    for (const [etiqueta, valores] of casos) {
      const repes = duplicados(valores)
      assert.deepEqual(repes, [], `${nombre} ${etiqueta}: ${repes.join(', ')}`)
    }
  }
})

// La pagina agrupa por orden de aparicion: mover una herramienta en un solo
// idioma cambiaria las secciones al pulsar el conmutador.
test('las herramientas van en el mismo orden y con los mismos anios en ambos idiomas', () => {
  const resumen = loc => loc.estudios.herramientas.items.map(i => `${i.imagen} ${i.anios}`)
  assert.deepEqual(resumen(es), resumen(en))
  assert.equal(es.estudios.herramientas.items[0].titulo, 'Python')
  assert.equal(es.estudios.herramientas.items[1].titulo, 'Power BI')
})

// Con router de hash la unica URL indexable es la raiz. Si algun dia se vuelve
// a rutas reales, este test debe exigir las cinco y el sitemap crecer con ellas.
test('el sitemap declara solo la raiz mientras el router sea de hash', () => {
  const xml = fs.readFileSync(new URL('../public/sitemap.xml', import.meta.url), 'utf8')
  const enElSitemap = [...xml.matchAll(/<loc>([^<]*)<\/loc>/g)].map(m => m[1])
  assert.deepEqual(enElSitemap, ['https://www.willycorzo.com/'])
})

// index.html repite a mano el titulo y la descripcion de la portada, que es lo
// unico que leen las vistas previas y quien no ejecuta JavaScript.
test('index.html lleva el titulo y la descripcion de la portada', () => {
  const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8')
  const meta = clave =>
    html.match(new RegExp(`<meta (?:property|name)="${clave}" content="([^"]*)"`))?.[1]
  const { titulo, descripcion } = es.seo['/']
  assert.equal(html.match(/<title>([^<]*)<\/title>/)[1], titulo)
  for (const clave of ['og:title', 'twitter:title']) assert.equal(meta(clave), titulo, clave)
  for (const clave of ['description', 'og:description', 'twitter:description']) {
    assert.equal(meta(clave), descripcion, clave)
  }
})

// Cada estudio se escribe aparte en schema.org, y la maestria llego a tener dos
// nombres distintos.
test('schema.org nombra los estudios como la pagina de Estudios', () => {
  const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8')
  const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]
  const persona = JSON.parse(json)['@graph'].find(n => n['@type'] === 'Person')
  for (const { name, credentialCategory, recognizedBy } of persona.hasCredential) {
    const tarjeta = es.estudios.tarjetas.find(c => c.institucion === recognizedBy.name)
    assert.equal(credentialCategory, tarjeta.grado)
    assert.ok([tarjeta.estudio, `${tarjeta.grado} en ${tarjeta.estudio}`].includes(name), name)
  }
})

// La lista de idiomas se escribe en tres sitios
test('los idiomas del sitio son los mismos en la store, el menu y los textos', () => {
  const index = fs.readFileSync(new URL('../src/locales/index.js', import.meta.url), 'utf8')
  assert.deepEqual(es.nav.idiomas.map(i => i.codigo), SUPPORTED_LANGUAGES)
  assert.ok(index.includes(`locales = { ${SUPPORTED_LANGUAGES.join(', ')} }`))
})

// Los datos de contacto tambien estan en schema.org y en el texto que se ve sin
// JavaScript.
test('index.html lleva los mismos datos de contacto que los textos', () => {
  const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8')
  const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]
  const persona = JSON.parse(json)['@graph'].find(n => n['@type'] === 'Person')
  const noscript = html.match(/<noscript>([\s\S]*?)<\/noscript>/)[1]
  const { email, telefono, linkedin, github, whatsapp } = es.contacto
  assert.equal(persona.email, email)
  assert.equal(persona.telephone, telefono.replace(/\s/g, ''))
  assert.deepEqual([...persona.sameAs].sort(), [linkedin, github].sort())
  for (const enlace of [`mailto:${email}`, linkedin, github]) {
    assert.ok(noscript.includes(`href="${enlace}"`), `sin JavaScript falta ${enlace}`)
  }
  // El numero de WhatsApp es el mismo telefono, sin el signo mas
  assert.equal(new URL(whatsapp).searchParams.get('phone'), telefono.replace(/\D/g, ''))
  // Entre idiomas solo cambia el mensaje de WhatsApp
  const { whatsapp: whatsappEn, ...restoEn } = en.contacto
  assert.deepEqual(restoEn, { email, telefono, linkedin, github })
  assert.equal(new URL(whatsappEn).searchParams.get('phone'), telefono.replace(/\D/g, ''))
})

// index.html repite el cargo y la empresa actuales para los buscadores, y ya se
// quedo una vez con el empleo anterior.
test('schema.org declara el cargo y la empresa actuales', () => {
  const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8')
  const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]
  const persona = JSON.parse(json)['@graph'].find(n => n['@type'] === 'Person')
  assert.equal(persona.jobTitle, es.experiencia[0].cargo)
  assert.equal(persona.worksFor.name, es.experiencia[0].empresa)
})

// El enlace de WhatsApp lleva un mensaje precargado: si no se traduce, un
// visitante anglofono abre el chat con un texto en español que no escribio.
test('el mensaje precargado de WhatsApp esta traducido', () => {
  assert.notEqual(es.contacto.whatsapp, en.contacto.whatsapp)
})

// Si falta un archivo de fuente el sitio cambia de letra sin dar ningun error.
test('las fuentes que piden index.html e index.css existen en public/', () => {
  const leer = ruta => fs.readFileSync(new URL(ruta, import.meta.url), 'utf8')
  const pedidas = texto => [...texto.matchAll(/["'(](\/fuentes\/[^"')]+)/g)].map(m => m[1])
  const enCss = pedidas(leer('../src/index.css'))
  const enHtml = pedidas(leer('../index.html'))
  assert.ok(enCss.length > 0)
  assert.deepEqual([...enHtml].sort(), [...enCss].sort())
  const ausentes = enCss.filter(r => !fs.existsSync(new URL(`.${r}`, publicDir)))
  assert.deepEqual(ausentes, [], `fuentes ausentes: ${ausentes.join(', ')}`)
})
