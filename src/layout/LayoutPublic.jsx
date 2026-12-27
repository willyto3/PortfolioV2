// Importacion de Outlet de React Router
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
// Importamos useMemo de React
import { Suspense, useEffect, useMemo, useRef } from 'react'
// Importamos CssBaseLine, Theme Provider y createTheme de mui Material
import { Box, CircularProgress, CssBaseline, ThemeProvider, createTheme } from '@mui/material'
// Importamos themeSettings del arhivo theme
import NavBar from '../components/NavBar'
import { themeSettings } from '../theme'
import Footer, { RESERVA_FOOTER } from '../components/Footer'
import PrintHeader from '../components/PrintHeader'
import Recorrido from '../components/Recorrido'
// ? IMPORTACION DE MODULOS
import { useCVStore } from '../store/store'
import { useMetadatosRuta } from '../hooks/useMetadatosRuta'
import { usePrinting } from '../hooks/usePrinting'
import { useTransicionIdioma } from '../hooks/useTransicionIdioma'
import { useT } from '../locales/useT'
// Importacion de Componentes

const LayoutPublic = () => {
  const t = useT()
  // Con router de hash, dejar que el enlace navegue a #contenido abria la 404:
  // el router lo lee como una ruta. Se mueve el foco sin tocar la direccion.
  const contenidoRef = useRef(null)
  const saltarAlContenido = event => {
    event.preventDefault()
    contenidoRef.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }
  // Al cambiar de pagina el foco pasa al contenido nuevo. Antes se quedaba en el
  // enlace pulsado: con «Siguiente», al pie de una pagina que ya se veia desde
  // arriba, y con el cajon del telefono, en el boton del menu.
  const { pathname } = useLocation()
  const rutaAnteriorRef = useRef(pathname)
  useEffect(() => {
    if (rutaAnteriorRef.current === pathname) return
    rutaAnteriorRef.current = pathname
    contenidoRef.current?.focus({ preventScroll: true })
  }, [pathname])
  // Se hace uso de la Store
  const chosenMode = useCVStore(state => state.mode)
  // En papel siempre va el tema claro
  const mode = usePrinting() ? 'light' : chosenMode
  const theme = useMemo(() => createTheme(themeSettings(mode)), [mode])
  // title, description, canonical, og:* y <html lang> segun la ruta y el idioma
  useMetadatosRuta()
  // Fundido corto del texto al cambiar de idioma
  useTransicionIdioma()
  return (
    <ThemeProvider theme={theme}>
      {/* enableColorScheme: la barra de desplazamiento sigue el tema */}
      <CssBaseline enableColorScheme />
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', '@media print': { display: 'block', minHeight: 0 } }}>
        {/* Oculto hasta recibir foco por tabulacion: evita recorrer el menu
            entero en cada pagina antes de llegar al contenido */}
        <Box
          component='a'
          href='#contenido'
          onClick={saltarAlContenido}
          sx={{
            position: 'absolute',
            left: '-9999px',
            zIndex: theme => theme.zIndex.tooltip,
            p: '0.75rem 1rem',
            backgroundColor: 'background.paper',
            color: 'primary.main',
            fontWeight: 'bold',
            textDecoration: 'none',
            '&:focus': { left: '0.5rem', top: '0.5rem' },
          }}
        >
          {t.nav.aria.saltarContenido}
        </Box>

        <NavBar />
        <PrintHeader />
        {/* pb reserva la altura del footer donde es fijo y no ocupa sitio en el flujo */}
        <Box
          component='main'
          id='contenido'
          ref={contenidoRef}
          tabIndex={-1}
          sx={{ flex: 1, display: 'flex', flexDirection: 'column', pb: RESERVA_FOOTER, outline: 'none', '@media print': { pb: 0 } }}
        >
          <Suspense
            fallback={
              // Alto de pantalla completa: con menos, el pie se veia mientras
              // cargaba la pagina y bajaba de golpe al llegar el contenido
              <Box sx={{ flex: 1, display: 'grid', placeItems: 'center', p: '4rem', minHeight: '100vh' }}>
                <CircularProgress color='primary' aria-label={t.nav.aria.cargando} />
              </Box>
            }
          >
            <Outlet />
            <Recorrido />
          </Suspense>
        </Box>
        <Footer />
      </Box>
      {/* Sin esto, el boton de pie de pagina abria la siguiente pagina a mitad
          de scroll en lugar de arriba */}
      <ScrollRestoration />
    </ThemeProvider>
  )
}
export default LayoutPublic
