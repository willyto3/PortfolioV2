import { useLayoutEffect, useRef } from 'react'
import { useCVStore } from '../store/store'

// Igual que el menu (TRANSICION_MENU_MS en NavBar)
const TRANSICION_MS = 250

// Para botones que miden lo que su texto: al cambiar de idioma cada hijo
// directo de `ref` pasa del ancho viejo al nuevo con una transicion, para que
// no brinque. Sin animacion para quien pide menos movimiento.
//
// El ancho viejo se mide justo antes del cambio, como hace el menu: zustand
// avisa a sus suscriptores al cambiar el idioma, antes de que React pinte el
// texto nuevo. Antes se guardaba la medida del render anterior, que en Inicio
// es el de la carga de la pagina: si la fuente aun no habia cargado o la
// ventana cambio de ancho, la animacion arrancaba de un ancho que no era.
// Durante la animacion el texto no parte linea: si el boton arranca mas
// angosto que su texto, partirlo lo volvia el doble de alto. offsetWidth da el
// ancho de maqueta, que es el mismo que se anima.
export const useAnchosSuaves = (ref, clave) => {
  const language = useCVStore(state => state.language)
  const previaRef = useRef(null)

  useLayoutEffect(
    () =>
      useCVStore.subscribe((estado, anterior) => {
        if (estado.language === anterior.language) return
        const hijos = [...(ref.current?.children ?? [])]
        previaRef.current = { clave, anchos: hijos.map(el => el.offsetWidth) }
      }),
    [ref, clave]
  )

  useLayoutEffect(() => {
    const previa = previaRef.current
    previaRef.current = null
    if (!previa || previa.clave !== clave) return
    const hijos = [...(ref.current?.children ?? [])]
    if (previa.anchos.length !== hijos.length || !hijos[0]?.animate) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    hijos.forEach((el, n) => {
      const viejo = previa.anchos[n]
      const nuevo = el.offsetWidth
      if (!viejo || !nuevo || Math.abs(nuevo - viejo) < 1) return
      el.style.whiteSpace = 'nowrap'
      el.style.overflow = 'hidden'
      const animacion = el.animate(
        [{ width: `${viejo}px` }, { width: `${nuevo}px` }],
        { duration: TRANSICION_MS, easing: 'ease-in-out' }
      )
      const limpiar = () => {
        el.style.whiteSpace = ''
        el.style.overflow = ''
      }
      animacion.onfinish = limpiar
      animacion.oncancel = limpiar
    })
  }, [language, clave, ref])
}
