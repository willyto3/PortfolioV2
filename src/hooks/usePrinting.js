import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'

// Verdadero mientras el navegador prepara la impresion. flushSync porque la hoja
// se arma nada mas terminar beforeprint: un cambio en cola llegaria tarde.
export const usePrinting = () => {
  const [printing, setPrinting] = useState(false)

  useEffect(() => {
    const start = () => flushSync(() => setPrinting(true))
    const end = () => setPrinting(false)
    window.addEventListener('beforeprint', start)
    window.addEventListener('afterprint', end)
    return () => {
      window.removeEventListener('beforeprint', start)
      window.removeEventListener('afterprint', end)
    }
  }, [])

  return printing
}
