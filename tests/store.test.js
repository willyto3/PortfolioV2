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

const navigators = value =>
  Object.defineProperty(globalThis, 'navigator', { value, configurable: true, writable: true })
const CHROME = 'Mozilla/5.0 (X11; Linux x64) AppleWebKit/537.36 Chrome/143.0 Safari/537.36'

test('la primera visita abre en el idioma del navegador, y en español si no lo tiene', async () => {
  const cases = [
    [['en-US', 'en'], 'en'],
    [['es-CO', 'en'], 'es'],
    [['pt-BR', 'en-US', 'es'], 'en'],
    [['fr-FR'], 'es'],
    [[], 'es'],
  ]
  for (const [languages, expected] of cases) {
    navigators({ userAgent: CHROME, languages })
    const { store } = await visit({ system: 'dark' })
    assert.equal(store.getState().language, expected, languages.join())
  }
})

test('el idioma elegido manda sobre el del navegador', async () => {
  navigators({ userAgent: CHROME, languages: ['en-US'] })
  const first = await visit({ system: 'dark' })
  first.store.getState().setLanguage('es')
  const second = await visit({ stored: first.stored(), system: 'dark' })
  assert.equal(second.store.getState().language, 'es')
})

// Google indexa la unica direccion del sitio con un navegador en ingles
test('un buscador recibe siempre el español', async () => {
  navigators({
    userAgent: 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html) Chrome/143.0 Safari/537.36',
    languages: ['en-US'],
  })
  const { store } = await visit({ system: 'dark' })
  assert.equal(store.getState().language, 'es')
})
