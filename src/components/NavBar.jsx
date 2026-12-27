import Close from '@mui/icons-material/Close'
import DarkMode from '@mui/icons-material/DarkMode'
import LightMode from '@mui/icons-material/LightMode'

// ? IMPORTACION DE ELEMENTOS DE DISEÑO
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import Drawer from '@mui/material/Drawer'
import ButtonBase from '@mui/material/ButtonBase'
import IconButton from '@mui/material/IconButton'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import MenuIcon from '@mui/icons-material/Menu'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import { useMediaQuery, useTheme } from '@mui/material'

import { useLayoutEffect, useRef, useState } from 'react'

import { Link as RouterLink } from 'react-router-dom'

import { useCVStore } from '../store/store'
import { useT } from '../locales/useT'
import { useCurrentPath } from '../hooks/useCurrentPath'

const drawerWidth = 280
const TRANSICION_MENU_MS = 250

const NavBar = () => {
  const t = useT()
  const setMode = useCVStore(state => state.setMode)
  const language = useCVStore(state => state.language)
  const setLanguage = useCVStore(state => state.setLanguage)
  const [mobileOpen, setMobileOpen] = useState(false)

  // Al cambiar de idioma cada enlace del menu cambia de ancho ("Herramientas"
  // y "Tools"). Reservar el ancho del idioma mas largo dejaba huecos grandes,
  // asi que el menu se acomoda con una transicion: se miden los anchos justo
  // antes del cambio, y tras pintarlo cada enlace se anima del ancho viejo al
  // nuevo. Sin animacion para quien pide menos movimiento.
  const menuRef = useRef(null)
  const anchosPreviosRef = useRef(null)

  const cambiarIdioma = codigo => {
    if (codigo === language) return
    const enlaces = [...(menuRef.current?.children ?? [])]
    anchosPreviosRef.current = enlaces.map(el => el.getBoundingClientRect().width)
    setLanguage(codigo)
  }

  useLayoutEffect(() => {
    const previos = anchosPreviosRef.current
    anchosPreviosRef.current = null
    const enlaces = [...(menuRef.current?.children ?? [])]
    // Menu oculto (por debajo de lg) o sin medida previa: nada que animar
    if (!previos || previos.length !== enlaces.length || previos.some(a => a === 0)) return
    if (!enlaces[0]?.animate) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    enlaces.forEach((el, i) => {
      const nuevo = el.getBoundingClientRect().width
      if (Math.abs(nuevo - previos[i]) < 1) return
      el.animate([{ width: `${previos[i]}px` }, { width: `${nuevo}px` }], {
        duration: TRANSICION_MENU_MS,
        easing: 'ease-in-out',
      })
    })
  }, [language])

  const handleDrawerToggle = () => {
    setMobileOpen(prevState => !prevState)
  }

  const currentPath = useCurrentPath()
  const theme = useTheme()

  // Desde lg el cajon se oculta por CSS. Si seguia abierto al ensanchar la
  // ventana o girar una tableta, MUI dejaba la pagina sin desplazamiento y
  // oculta para el lector de pantalla, y solo se arreglaba recargando.
  const esEscritorio = useMediaQuery(theme.breakpoints.up('lg'))
  if (esEscritorio && mobileOpen) setMobileOpen(false)

  const dark = theme.palette.neutral.dark
  const principal = theme.palette.primary.main
  const isDark = theme.palette.mode === 'dark'

  // Texto y no banderas: una bandera nombra un pais, no un idioma, y no
  // dejaba claro si marcaba el idioma actual o el de destino. Dos botones con
  // aria-pressed dicen las dos cosas: cual esta activo y cual se puede elegir.
  const langButton = (
    <Box
      role='group'
      aria-label={t.nav.aria.idioma}
      sx={{
        display: 'flex',
        alignItems: 'center'
      }}>
      {t.nav.idiomas.map((idioma, i) => {
        const activo = language === idioma.codigo
        return (
          <Box
            key={idioma.codigo}
            sx={{
              display: 'flex',
              alignItems: 'center'
            }}>
            {i > 0 && (
              <Box component='span' aria-hidden='true' sx={{ color: 'text.secondary', px: '2px' }}>
                |
              </Box>
            )}
            <ButtonBase
              lang={idioma.codigo}
              title={idioma.nombre}
              aria-pressed={activo}
              onClick={() => cambiarIdioma(idioma.codigo)}
              sx={{
                minWidth: 44,
                minHeight: 44,
                borderRadius: 1,
                // ButtonBase no hereda la fuente: un <button> usa la del navegador
                fontFamily: 'inherit',
                fontSize: '0.95rem',
                fontWeight: activo ? 700 : 400,
                color: activo ? principal : 'text.secondary',
                '&:hover': { color: principal },
              }}
            >
              {idioma.corto}
            </ButtonBase>
          </Box>
        )
      })}
    </Box>
  )

  const themeButton = (
    <IconButton
      aria-label={isDark ? t.nav.aria.temaAClaro : t.nav.aria.temaAOscuro}
      title={isDark ? t.nav.aria.temaAClaro : t.nav.aria.temaAOscuro}
      onClick={setMode}
    >
      {isDark ? (
        <LightMode
          sx={{
            color: dark,
            fontSize: '1.5rem',
            '&:hover': { color: principal, cursor: 'pointer' },
          }}
        />
      ) : (
        <DarkMode
          sx={{
            color: dark,
            fontSize: '1.5rem',
            '&:hover': { color: principal, cursor: 'pointer' },
          }}
        />
      )}
    </IconButton>
  )

  const drawer = (
    <Box sx={{ textAlign: 'center' }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          px: 1
        }}>
        <Typography
          component={RouterLink}
          to='/'
          onClick={() => setMobileOpen(false)}
          sx={{
            fontWeight: 'bold',
            fontSize: '1.5rem',
            my: 2,
            ml: 1,
            color: 'inherit',
            textDecoration: 'none',
            '&:hover': { color: principal }
          }}>
          {t.nav.nombre}
        </Typography>
        <IconButton aria-label={t.nav.aria.cerrarMenu} onClick={handleDrawerToggle}>
          <Close sx={{ color: dark }} />
        </IconButton>
      </Box>

      <Divider />

      {/* El nav envuelve la lista: puesto en el propio List le quitaba el ul, y
          un lector de pantalla no contaba los enlaces */}
      <Box component='nav' aria-label={t.nav.aria.navegacion}>
        <List>
          {t.nav.items.map(item => {
            const activo = currentPath === item.ruta
            return (
              <ListItem key={item.ruta} disablePadding>
                <ListItemButton
                  component={RouterLink}
                  to={item.ruta}
                  selected={activo}
                  aria-current={activo ? 'page' : undefined}
                  sx={{
                    textAlign: 'center',
                    // Los colores de los chips: el tono que MUI pone al pasar el
                    // puntero por la opcion marcada dejaba el texto en 4.3:1
                    '&.Mui-selected, &.Mui-selected:hover': {
                      backgroundColor: 'primary.soft',
                      color: 'primary.onSoft',
                    },
                  }}
                  onClick={() => setMobileOpen(false)}
                >
                  <ListItemText>
                    <Typography
                      sx={{
                        fontSize: '1rem',
                        fontWeight: activo ? 700 : 400,
                        textTransform: 'capitalize',
                        '&:hover': { color: principal, cursor: 'pointer' }
                      }}>
                      {item.label}
                    </Typography>
                  </ListItemText>
                </ListItemButton>
              </ListItem>
            )
          })}
        </List>
      </Box>
    </Box>
  )

  return (
    <AppBar
      component='header'
      color='inherit'
      sx={{
        position: 'sticky',
        top: 0,
        // drawer + 1 es el patron de un cajon PERMANENTE bajo una barra
        // completa. Aqui el cajon es temporal y con backdrop, asi que con ese
        // valor la barra se colocaba sobre sus 65px superiores y ocultaba el
        // titulo y el aspa de cerrar del propio cajon. El cajon va encima.
        zIndex: theme => theme.zIndex.appBar,
        backgroundColor: 'background.paper',
        '@media print': { display: 'none' },
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        {/* //? MENU DESPLEGABLE MOBILE */}
        <Drawer
          variant='temporary'
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          // El role=dialog lo pone MUI en el papel, no en la raiz: el nombre va ahi
          slotProps={{ paper: { 'aria-label': t.nav.aria.menu } }}
          sx={{
            display: { xs: 'block', lg: 'none' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
            },
          }}
        >
          {drawer}
        </Drawer>

        {/* //? BOTON HAMBURGUESA - solo mobile */}
        <IconButton
          aria-label={t.nav.aria.abrirMenu}
          edge='start'
          onClick={handleDrawerToggle}
          sx={{ display: { xs: 'flex', lg: 'none' }, color: dark }}
        >
          <MenuIcon />
        </IconButton>

        {/* El nombre no es el h1: cada pagina aporta el suyo. Si lo fuera, las
            cinco paginas compartirian encabezado y ninguna tendria el propio. */}
        <Typography
          variant='h1'
          component='div'
          sx={{
            fontWeight: 'bold',
            fontSize: 'clamp(1.5rem, 2.5vw, 3.3rem)',
            flexGrow: 1,
            lineHeight: 1.2,
            textAlign: { xs: 'center', lg: 'left' },
            m: 0
          }}>
          <Box
            component={RouterLink}
            to='/'
            sx={{
              color: dark,
              textDecoration: 'none',
              '&:hover': { color: principal },
            }}
          >
            {t.nav.nombre}
          </Box>
        </Typography>

        {/* //? NAVEGACION - solo desktop */}
        {/* Enlaces reales, no Tabs. role=tab anuncia un panel que aqui no
            existe, y su roving tabindex dejaba solo la pestaña activa
            alcanzable con el tabulador. Ademas un <button> sin href no se
            puede abrir en otra pestaña ni lo ve un rastreador.
            Las cinco suman 533px, asi que solo entran a partir de lg; por
            debajo manda el cajon, que las lista todas. */}
        <Box
          component='nav'
          aria-label={t.nav.aria.navegacion}
          ref={menuRef}
          sx={{ display: { xs: 'none', lg: 'flex' }, alignSelf: 'stretch' }}
        >
          {t.nav.items.map(item => {
            const activo = currentPath === item.ruta
            return (
              <Box
                key={item.ruta}
                component={RouterLink}
                to={item.ruta}
                aria-current={activo ? 'page' : undefined}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  px: 2,
                  // Un ancho minimo comun acerca los nombres cortos a los
                  // largos, y el cambio de idioma mueve menos el menu.
                  minWidth: '6em',
                  flexShrink: 0,
                  overflow: 'hidden',
                  color: activo ? principal : dark,
                  fontSize: 'clamp(0.875rem, 1vw, 1rem)',
                  textTransform: 'capitalize',
                  textDecoration: 'none',
                  whiteSpace: 'nowrap',
                  // el subrayado marca la ruta actual; transparente para que
                  // el alto no cambie al pasar de una a otra
                  borderBottom: '2px solid',
                  borderBottomColor: activo ? principal : 'transparent',
                  '&:hover': { color: principal },
                  // Hacia dentro: el enlace ocupa todo el alto de la barra
                  '&:focus-visible': { outlineOffset: '-2px' },
                }}
              >
                {item.label}
              </Box>
            )
          })}
        </Box>

        {/* //? SELECTOR DE IDIOMA + BOTON TEMA */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            // Compensa el aire del boton de tema, para que con zonas de 44 px
            // la barra siga cabiendo en una linea a 320 px
            mr: { xs: -1, lg: 0 }
          }}>
          {langButton}
          {themeButton}
        </Box>
      </Toolbar>
    </AppBar>
  )
}
export default NavBar
