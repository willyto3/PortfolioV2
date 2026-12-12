import { useLayoutEffect, useRef } from 'react'
import { useCVStore } from '../store/store'

// Igual que el menu (TRANSICION_MENU_MS en NavBar)
const TRANSICION_MS = 250

// Para botones que miden lo que su texto: al cambiar de idioma cada hijo
// directo de `ref` pasa del ancho viejo al nuevo con una transicion, para que
// no brinque. Tras cada pintado se guardan los anchos; si cambio el idioma y
// `clave` sigue igual (misma pagina), se anima del ancho guardado al nuevo.
// Sin animacion para quien pide menos movimiento.
export const useAnchosSuaves = (ref, clave) => {
  const language = useCVStore(state => state.language)
  const medidaRef = useRef(null)

  useLayoutEffect(() => {
    const hijos = [...(ref.current?.children ?? [])]
    const anchos = hijos.map(el => el.getBoundingClientRect().width)
    const previa = medidaRef.current
    medidaRef.current = { language, clave, anchos }
    if (!previa || previa.language === language || previa.clave !== clave) return
    if (previa.anchos.length !== anchos.length || !hijos[0]?.animate) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    hijos.forEach((el, n) => {
      if (Math.abs(anchos[n] - previa.anchos[n]) < 1) return
      el.animate(
        [
          { width: `${previa.anchos[n]}px`, overflow: 'hidden' },
          { width: `${anchos[n]}px`, overflow: 'hidden' }
        ],
        { duration: TRANSICION_MS, easing: 'ease-in-out' }
      )
    })
  })
}
