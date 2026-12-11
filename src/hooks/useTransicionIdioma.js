import { useLayoutEffect, useRef } from 'react'

import { useCVStore } from '../store/store'

const DURACION_MS = 200

// Al cambiar de idioma el texto nuevo aparece con un fundido corto en lugar
// de un cambio brusco. Se anima el color y no la opacidad: asi las fotos y
// los logos no parpadean, solo las letras. Se usa la API de animaciones del
// navegador y no una clase CSS, porque una animacion por CSS reemplazaria las
// que ya tengan los elementos (el giro de carga o la onda de los botones).
// useLayoutEffect corre antes de pintar, asi que el texto nuevo nunca llega a
// verse un instante sin fundido. Quien pide menos movimiento ve el cambio
// directo.
export const useTransicionIdioma = () => {
  const language = useCVStore(state => state.language)
  const idiomaAnteriorRef = useRef(language)

  useLayoutEffect(() => {
    if (idiomaAnteriorRef.current === language) return
    idiomaAnteriorRef.current = language
    if (typeof window === 'undefined' || !document.body.animate) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

    // Solo los elementos que tienen texto propio: los demas heredan el color
    // animado de su padre.
    const conTexto = [...document.body.querySelectorAll('*')].filter(el =>
      [...el.childNodes].some(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim()),
    )
    conTexto.forEach(el => {
      const color = getComputedStyle(el).color
      el.animate([{ color: 'transparent' }, { color }], {
        duration: DURACION_MS,
        easing: 'ease-out',
      })
    })
  }, [language])
}
