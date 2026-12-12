import { useLayoutEffect, useRef } from 'react'
import { Link as RouterLink, useLocation } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import { useTheme } from '@mui/material'
import { useT } from '../locales/useT'
import { useCVStore } from '../store/store'

// Igual que el menu (TRANSICION_MENU_MS en NavBar)
const TRANSICION_MS = 250

// Botones al pie de cada pagina para recorrer el portafolio en el orden del
// menu. Inicio ya trae su propio boton hacia Experiencia, asi que aqui se
// omite; la ultima pagina cierra el recorrido con el boton de contacto.
// Cada boton tiene el ancho de su texto en el idioma actual. Al cambiar de
// idioma pasa del ancho viejo al nuevo con la misma transicion que el menu,
// para que no brinque. Sin animacion para quien pide menos movimiento.
const Recorrido = () => {
  const t = useT()
  const theme = useTheme()
  const { pathname } = useLocation()
  const language = useCVStore(state => state.language)
  const navRef = useRef(null)
  const medidaRef = useRef(null)

  // Tras cada pintado se guardan los anchos; si cambio el idioma en la misma
  // pagina, cada boton se anima del ancho guardado al nuevo.
  useLayoutEffect(() => {
    const botones = [...(navRef.current?.children ?? [])]
    const anchos = botones.map(el => el.getBoundingClientRect().width)
    const previa = medidaRef.current
    medidaRef.current = { language, pathname, anchos }
    if (!previa || previa.language === language || previa.pathname !== pathname) return
    if (previa.anchos.length !== anchos.length || !botones[0]?.animate) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    botones.forEach((el, n) => {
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

  const paginas = t.nav.items
  const i = paginas.findIndex(p => p.ruta === pathname)
  if (i <= 0) return null

  const anterior = paginas[i - 1]
  const siguiente = paginas[i + 1]
  const textos = t.nav.recorrido

  return (
    <Box
      ref={navRef}
      component='nav'
      aria-label={textos.aria}
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '0.75rem',
        px: '1rem',
        pb: '2rem'
      }}>
      <Button
        variant='outlined'
        size='large'
        component={RouterLink}
        to={anterior.ruta}
        startIcon={<ArrowBackIcon />}
        // Borde a opacidad plena: el 50% de MUI no llega al 3:1 de WCAG 1.4.11
        sx={{ borderColor: theme.palette.primary.main }}
      >
        {`${textos.anterior}: ${anterior.label}`}
      </Button>

      {siguiente ? (
        <Button
          variant='contained'
          size='large'
          component={RouterLink}
          to={siguiente.ruta}
          endIcon={<ArrowForwardIcon />}
        >
          {`${textos.siguiente}: ${siguiente.label}`}
        </Button>
      ) : (
        <Button
          variant='contained'
          size='large'
          component='a'
          href={t.contacto.whatsapp}
          target='_blank'
          rel='noopener noreferrer'
          aria-label={t.home.cta.contactarAria}
          startIcon={<WhatsAppIcon />}
        >
          {t.home.cta.contactar}
        </Button>
      )}
    </Box>
  )
}
export default Recorrido
