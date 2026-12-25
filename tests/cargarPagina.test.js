import test from 'node:test'
import assert from 'node:assert/strict'

import { cargarPagina } from '../src/router/cargarPagina.js'

// Un navegador minimo: solo lo que usa cargarPagina
const preparar = ({ servidor, marca = null, bloqueado = false }) => {
  const datos = new Map(marca ? [['cv-recarga', marca]] : [])
  const estado = { recargas: 0, datos }
  const abrir = () => { if (bloqueado) throw new Error('almacenamiento bloqueado') }
  globalThis.window = {
    sessionStorage: {
      getItem: k => { abrir(); return datos.get(k) ?? null },
      setItem: (k, v) => { abrir(); datos.set(k, v) },
      removeItem: k => { abrir(); datos.delete(k) },
    },
    location: { reload: () => { estado.recargas += 1 } },
  }
  globalThis.fetch = async () => {
    if (servidor === 'sin red') throw new TypeError('Failed to fetch')
    return { ok: servidor === 'responde' }
  }
  return estado
}

const falla = async () => { throw new TypeError('Failed to fetch dynamically imported module') }
const turnos = () => new Promise(r => setTimeout(r, 10))

test('una pagina que llega se entrega y borra la marca de recarga', async () => {
  const estado = preparar({ servidor: 'responde', marca: '1' })
  const modulo = { default: 'Pagina' }
  assert.equal(await cargarPagina(async () => modulo)(), modulo)
  assert.equal(estado.datos.size, 0)
  assert.equal(estado.recargas, 0)
})

test('si el archivo ya no existe pero el servidor responde, recarga una vez', async () => {
  const estado = preparar({ servidor: 'responde' })
  let termino = false
  cargarPagina(falla)().then(() => { termino = true }, () => { termino = true })
  await turnos()
  assert.equal(estado.recargas, 1)
  assert.equal(termino, false, 'debe seguir cargando hasta que la recarga reemplace la pagina')
})

test('si ya se recargo una vez, no entra en bucle: lanza el fallo', async () => {
  const estado = preparar({ servidor: 'responde', marca: '1' })
  await assert.rejects(cargarPagina(falla)(), TypeError)
  assert.equal(estado.recargas, 0)
})

test('sin conexion no recarga: lanza el fallo para que salga «Reintentar»', async () => {
  const estado = preparar({ servidor: 'sin red' })
  await assert.rejects(cargarPagina(falla)(), TypeError)
  assert.equal(estado.recargas, 0)
  assert.equal(estado.datos.size, 0)
})

test('con el almacenamiento bloqueado no recarga sola, pero la pagina carga', async () => {
  const estado = preparar({ servidor: 'responde', bloqueado: true })
  await assert.rejects(cargarPagina(falla)(), TypeError)
  assert.equal(estado.recargas, 0)
  assert.equal(await cargarPagina(async () => 'ok')(), 'ok')
})
