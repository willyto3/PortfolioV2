import test from 'node:test'
import assert from 'node:assert/strict'

import { prefetchPages } from '../src/router/prefetchPages.js'

const prepare = ({ readyState = 'complete', saveData = false } = {}) => {
  const state = { idle: [], load: [] }
  Object.defineProperty(globalThis, 'navigator', { value: { connection: { saveData } }, configurable: true })
  globalThis.document = { readyState }
  globalThis.window = {
    requestIdleCallback: callback => state.idle.push(callback),
    addEventListener: (event, callback) => event === 'load' && state.load.push(callback),
  }
  return state
}

test('espera a que la pagina cargue y a que el navegador quede libre', () => {
  const state = prepare({ readyState: 'interactive' })
  let calls = 0
  prefetchPages([async () => { calls += 1 }, async () => { calls += 1 }])
  assert.equal(state.idle.length, 0)
  state.load.forEach(callback => callback())
  assert.equal(calls, 0)
  state.idle.forEach(callback => callback())
  assert.equal(calls, 2)
})

test('con ahorro de datos no descarga nada por adelantado', () => {
  const state = prepare({ saveData: true })
  prefetchPages([async () => assert.fail('no debe descargarse')])
  assert.equal(state.idle.length + state.load.length, 0)
})

test('un fallo de descarga no se propaga', async () => {
  const state = prepare()
  const rejections = []
  const record = error => rejections.push(error)
  process.on('unhandledRejection', record)
  prefetchPages([async () => { throw new TypeError('Failed to fetch') }])
  state.idle.forEach(callback => callback())
  await new Promise(resolve => setTimeout(resolve, 10))
  process.off('unhandledRejection', record)
  assert.deepEqual(rejections, [])
})
