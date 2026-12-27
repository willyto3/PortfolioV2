import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8')
const meta = clave =>
  html.match(new RegExp(`<meta (?:property|name)="${clave}" content="([^"]*)"`))?.[1]

// Ancho y alto de un JPEG, leidos de su cabecera
const medidasJpeg = ruta => {
  const b = fs.readFileSync(ruta)
  assert.equal(b.readUInt16BE(0), 0xffd8, 'no es un JPEG')
  for (let i = 2; i < b.length;) {
    const marcador = b[i + 1]
    if (marcador >= 0xc0 && marcador <= 0xc3) return { alto: b.readUInt16BE(i + 5), ancho: b.readUInt16BE(i + 7) }
    i += 2 + b.readUInt16BE(i + 2)
  }
  return null
}

// Si falta el archivo o las medidas no son las declaradas, la vista previa sale
// sin imagen o recortada, y en el sitio no se nota.
test('la imagen para compartir existe y mide lo que declara index.html', () => {
  const imagen = meta('og:image')
  assert.equal(meta('twitter:image'), imagen)
  const { pathname } = new URL(imagen)
  const { ancho, alto } = medidasJpeg(new URL(`../public${pathname}`, import.meta.url))
  assert.equal(String(ancho), meta('og:image:width'))
  assert.equal(String(alto), meta('og:image:height'))
})

// El iPhone agranda o recorta un icono de otra medida, y si falta pone una captura
test('el icono del iPhone existe y mide 180 x 180', () => {
  const ruta = html.match(/<link rel="apple-touch-icon" href="([^"]*)"/)[1]
  const png = fs.readFileSync(new URL(`../public${ruta}`, import.meta.url))
  assert.equal(png.readUInt32BE(0), 0x89504e47, 'no es un PNG')
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [180, 180])
})
