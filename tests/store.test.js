import test from 'node:test'
import assert from 'node:assert/strict'

// Cada visita carga la store de nuevo, con lo que dejo guardado la anterior y el
// tema que tenga el sistema en ese momento.
let visits = 0
const visit = async ({ stored, system }) => {
  const data = new Map(stored ? [['cv', stored]] : [])
  const localStorage = {
    getItem: key => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
    removeItem: key => data.delete(key),
  }
  globalThis.window = {
    localStorage,
    matchMedia: () => ({ matches: system === 'light' }),
  }
  Object.defineProperty(globalThis, 'localStorage', { value: localStorage, configurable: true, writable: true })
  const { useCVStore } = await import(`../src/store/store.js?visit=${visits += 1}`)
  return { store: useCVStore, stored: () => data.get('cv') }
}

test('cambiar de idioma no fija el tema: sigue el del sistema', async () => {
  const first = await visit({ system: 'light' })
  first.store.getState().setLanguage('en')
  const second = await visit({ stored: first.stored(), system: 'dark' })
  assert.equal(second.store.getState().language, 'en')
  assert.equal(second.store.getState().mode, 'dark')
})

test('el tema elegido con el boton se conserva aunque cambie el del sistema', async () => {
  const first = await visit({ system: 'dark' })
  first.store.getState().setMode()
  first.store.getState().setLanguage('en')
  const second = await visit({ stored: first.stored(), system: 'dark' })
  assert.equal(second.store.getState().mode, 'light')
  assert.equal(second.store.getState().language, 'en')
})

test('quien ya tenia tema e idioma guardados no los pierde', async () => {
  const stored = JSON.stringify({ state: { mode: 'light', language: 'en' }, version: 1 })
  const { store } = await visit({ stored, system: 'dark' })
  assert.equal(store.getState().mode, 'light')
  assert.equal(store.getState().language, 'en')
})
