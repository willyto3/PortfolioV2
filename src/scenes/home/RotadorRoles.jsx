import { useEffect, useRef, useState } from 'react'
import { Box, Fade, useTheme } from '@mui/material'
import Typography from '@mui/material/Typography'

import { useT } from '../../locales/useT'
import { locales } from '../../locales'

const INTERVAL_MS = 5000
// El ciclo gasta dos fundidos: uno para salir y otro para entrar, con el cambio
// de texto en el punto de opacidad cero. A 800ms eso dejaba el rol en
// transicion 1,6s de cada 5 -un tercio del tiempo- y con un instante en blanco
// en el elemento mas visible de la portada. A 350ms baja a 0,7s.
const FADE_MS = 350

// Los roles de todos los idiomas, sin repetir: la reserva de alto mide el mas
// largo de cualquiera, asi que cambiar de idioma tampoco mueve la portada.
const TODOS_LOS_ROLES = [...new Set(Object.values(locales).flatMap(loc => loc.home.roles))]

// Quien pide menos movimiento ve el primer rol fijo: la rotacion automatica es
// justo el tipo de cambio que provoca mareo o distrae en lectura con dificultad.
const usaMenosMovimiento = () => {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function RotadorRoles() {
  const t = useT()
  const theme = useTheme()
  const primary = theme.palette.primary.main

  const items = t.home.roles
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(true)
  const [pausado, setPausado] = useState(false)
  const [menosMovimiento, setMenosMovimiento] = useState(usaMenosMovimiento)

  // La preferencia puede cambiar en caliente desde el sistema operativo
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const alCambiar = evento => setMenosMovimiento(evento.matches)
    mq.addEventListener('change', alCambiar)
    return () => mq.removeEventListener('change', alCambiar)
  }, [])

  // El idioma puede traer una lista mas corta. Se acota al leer en vez de
  // corregirlo con un efecto, que provocaria un render en cascada.
  const indiceSeguro = index < items.length ? index : 0

  const fadeRef = useRef(null)

  useEffect(() => {
    if (items.length <= 1 || pausado || menosMovimiento) return

    const id = setInterval(() => {
      setVisible(false)
      // Se guarda en una ref para poder cancelarlo: sin esto, desmontar o
      // pausar durante los 800 ms del fundido dejaba un temporizador suelto.
      fadeRef.current = setTimeout(() => {
        setIndex(i => (i + 1) % items.length)
        setVisible(true)
      }, FADE_MS)
    }, INTERVAL_MS)

    return () => {
      clearInterval(id)
      clearTimeout(fadeRef.current)
    }
  }, [items.length, pausado, menosMovimiento])

  // Al pausar en mitad de un fundido el texto debe reaparecer. Es estado
  // derivado, no un efecto: pausado y menosMovimiento mandan sobre visible.
  const mostrar = visible || pausado || menosMovimiento

  // Estilo comun del rol visible y de las copias ocultas que reservan el alto:
  // si difieren en algo, la reserva deja de medir lo mismo que se ve.
  const estiloRol = {
    color: primary,
    lineHeight: 1.2,
    m: 0,
    gridArea: '1 / 1',
    textAlign: { xs: 'center', md: 'left' },
  }

  return (
    <Box
      // Todos los roles se apilan en la misma celda de la grilla: los que no
      // se ven quedan con visibility hidden, asi que la caja siempre mide lo
      // que mide el rol mas largo a ese ancho, sea una linea o dos. Antes se
      // reservaba un alto fijo (52px), y a unos 960px de ventana, con la foto
      // al lado, "Automatizacion e Inteligencia de Datos" ocupaba dos lineas
      // (unos 80px) y la bio y los botones brincaban cada cinco segundos.
      sx={{
        py: '0.25rem',
        display: 'grid',
        alignItems: 'center',
      }}
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={() => setPausado(false)}
    >
      {TODOS_LOS_ROLES.map(rol =>
        rol === items[indiceSeguro] ? null : (
          <Typography
            key={rol}
            variant='h2'
            component='p'
            aria-hidden='true'
            sx={{
              fontSize: 'clamp(1.25rem, 3.5vw, 2.5rem)',
              fontWeight: 'bold',
              ...estiloRol,
              visibility: 'hidden'
            }}>
            {rol}
          </Typography>
        ),
      )}
      <Fade in={mostrar} timeout={menosMovimiento ? 0 : FADE_MS}>
        <Typography
          variant='h2'
          component='p'
          sx={{
            fontSize: 'clamp(1.25rem, 3.5vw, 2.5rem)',
            fontWeight: 'bold',
            ...estiloRol
          }}>
          {items[indiceSeguro]}
        </Typography>
      </Fade>
    </Box>
  )
}
