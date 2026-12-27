import { useEffect, useState } from 'react'
import { Box, Fade, useMediaQuery, useTheme } from '@mui/material'
import Typography from '@mui/material/Typography'

import { useT } from '../../locales/useT'
import { locales } from '../../locales'

const VISIBLE_MS = 5000
// Un fundido para salir y otro para entrar, con el cambio de texto en el punto
// de opacidad cero. Mas largo dejaba el rol a medio ver demasiado tiempo.
const FADE_MS = 350

// Los roles de todos los idiomas, sin repetir: la reserva de alto mide el mas
// largo de cualquiera, asi que cambiar de idioma tampoco mueve la portada.
const TODOS_LOS_ROLES = [...new Set(Object.values(locales).flatMap(loc => loc.home.roles))]

// El rol que cambia cada 5 s. Sin boton de pausa, por decision de Willy (ver
// docs/decisiones.md): solo lo detienen el raton encima y el movimiento reducido.
export function RotadorRoles() {
  const t = useT()
  const theme = useTheme()
  const primary = theme.palette.primary.main
  // Quien pide menos movimiento ve el primer rol fijo
  const menosMovimiento = useMediaQuery('(prefers-reduced-motion: reduce)', { noSsr: true })

  const items = t.home.roles
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(true)
  const [encima, setEncima] = useState(false)
  const detenido = encima || menosMovimiento

  // Un paso por efecto: esperar y ocultar, o cambiar el texto y mostrar. Si se
  // detiene a mitad de un fundido, al reanudar sigue desde ese mismo paso.
  useEffect(() => {
    if (detenido) return
    const id = setTimeout(
      () => {
        if (!visible) setIndex(i => (i + 1) % items.length)
        setVisible(!visible)
      },
      visible ? VISIBLE_MS : FADE_MS,
    )
    return () => clearTimeout(id)
  }, [detenido, visible, items.length])

  const rolActual = menosMovimiento ? items[0] : items[index % items.length]

  // Comun al rol visible y a las copias ocultas que reservan el alto: si
  // difieren en algo, la reserva deja de medir lo mismo que se ve.
  const estiloRol = {
    fontSize: 'clamp(1.25rem, 3.5vw, 2.5rem)',
    fontWeight: 'bold',
    color: primary,
    m: 0,
    gridArea: '1 / 1',
  }

  return (
    <Box
      // Todos los roles se apilan en la misma celda: los que no se ven quedan
      // con visibility hidden y la caja mide siempre lo que el mas largo, sea
      // una linea o dos. Asi la presentacion y los botones no se mueven.
      sx={{ display: 'grid', alignItems: 'center' }}
      // Solo raton: un toque tambien dispara el evento y dejaria el rol
      // detenido sin razon a la vista.
      onPointerEnter={e => e.pointerType === 'mouse' && setEncima(true)}
      onPointerLeave={() => setEncima(false)}
    >
      {TODOS_LOS_ROLES.map(rol =>
        rol === rolActual ? null : (
          <Typography
            key={rol}
            variant='h2'
            component='p'
            aria-hidden='true'
            sx={{ ...estiloRol, visibility: 'hidden' }}
          >
            {rol}
          </Typography>
        ),
      )}
      <Fade in={visible || detenido} timeout={menosMovimiento ? 0 : FADE_MS}>
        <Typography
          variant='h2'
          component='p'
          // En papel sale entero aunque se imprima en medio de un fundido
          sx={{ ...estiloRol, '@media print': { opacity: '1 !important', visibility: 'visible !important' } }}
        >
          {rolActual}
        </Typography>
      </Fade>
    </Box>
  )
}
