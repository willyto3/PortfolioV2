// Los mismos que locales/index.js; no se importan de alli para que la store no
// dependa de todos los textos.
export const SUPPORTED_LANGUAGES = ['es', 'en']
const DEFAULT_LANGUAGE = 'es'

// El robot de Google abre la pagina con el navegador en ingles: sin esto,
// indexaria la version en ingles en la unica direccion que tiene el sitio.
const CRAWLER = /bot|crawl|spider|slurp|google-inspectiontool/i

// Idioma de la primera visita: el primero de los que prefiere el navegador que
// tenga el sitio. Desde que el visitante elige uno, manda el guardado.
export const browserLanguage = () => {
  const { userAgent = '', languages, language } = globalThis.navigator ?? {}
  if (CRAWLER.test(userAgent)) return DEFAULT_LANGUAGE
  const preferred = languages?.length ? languages : [language ?? '']
  return (
    preferred
      .map(code => code.toLowerCase().split('-')[0])
      .find(code => SUPPORTED_LANGUAGES.includes(code)) ?? DEFAULT_LANGUAGE
  )
}
