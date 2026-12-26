import test from 'node:test'
import assert from 'node:assert/strict'

import { es } from '../src/locales/es.js'
import { normalizePath } from '../src/router/normalizePath.js'

test('una ruta del menu se reconoce con barra final y con mayusculas', () => {
  for (const { ruta } of es.nav.items) {
    for (const escrita of [ruta, `${ruta}/`, ruta.toUpperCase(), `${ruta.toUpperCase()}//`]) {
      assert.equal(normalizePath(escrita), ruta, escrita)
    }
  }
})

test('una ruta que no existe sigue sin existir', () => {
  for (const escrita of ['/no-existe', '/experiencia/otra', '/experiencias']) {
    assert.equal(es.seo[normalizePath(escrita)], undefined, escrita)
  }
})
