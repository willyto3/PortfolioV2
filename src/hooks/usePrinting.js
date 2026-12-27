import { useSyncExternalStore } from 'react'

let printing = false

const subscribe = onChange => {
  const start = () => { printing = true; onChange() }
  const end = () => { printing = false; onChange() }
  window.addEventListener('beforeprint', start)
  window.addEventListener('afterprint', end)
  return () => {
    window.removeEventListener('beforeprint', start)
    window.removeEventListener('afterprint', end)
  }
}
const getSnapshot = () => printing

// Verdadero mientras el navegador prepara la impresion. useSyncExternalStore y
// no un estado: React lo pinta nada mas terminar beforeprint, antes de que el
// navegador arme la hoja. Con un estado el cambio puede llegar tarde.
export const usePrinting = () => useSyncExternalStore(subscribe, getSnapshot)
