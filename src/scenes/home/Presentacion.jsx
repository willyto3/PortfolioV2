import { Box, Button, Chip, Divider, useTheme } from '@mui/material'
import Typography from '@mui/material/Typography'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import { useRef } from 'react'
import { Link as RouterLink } from 'react-router-dom'

import { useT } from '../../locales/useT'
import TextoFijo from '../../components/TextoFijo'
import { useAnchosSuaves } from '../../hooks/useAnchosSuaves'

const Presentacion = () => {
  const t = useT()
  const theme = useTheme()
  const primary = theme.palette.primary.main
  // Los botones miden lo que su texto y se ajustan al cambiar de idioma
  const botonesRef = useRef(null)
  useAnchosSuaves(botonesRef, 'inicio')

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        flex: { md: 1 },
        minWidth: 0,
        width: { xs: '100%', md: 'auto' },
        textAlign: { xs: 'center', md: 'left' }
      }}>
      <Typography
        variant='h2'
        component='p'
        sx={{
          fontSize: 'clamp(1.25rem, 2vw, 1.75rem)',
          color: 'text.secondary',
          m: 0
        }}>
        <TextoFijo texto={loc => loc.home.saludo} />
      </Typography>

      <Typography
        variant='h1'
        component='h1'
        sx={{
          fontSize: 'clamp(2.25rem, 4vw, 4rem)',
          fontWeight: 'bold',
          color: 'text.primary',
          lineHeight: 1.1,
          m: 0
        }}>
        {t.home.nombre}
      </Typography>

      <Divider
        sx={{
          my: '0.75rem',
          borderColor: primary,
          borderBottomWidth: 3,
          width: { xs: '60%', md: '40%' },
          mx: { xs: 'auto', md: 0 },
        }}
      />

      {/* Fijo: es lo primero que busca quien contrata. Antes rotaba entre seis
          roles cada 5 s, sin forma de pausarlo con teclado ni en tactil. */}
      <Typography
        variant='h2'
        component='p'
        sx={{
          fontSize: 'clamp(1.25rem, 3.5vw, 2.5rem)',
          fontWeight: 'bold',
          color: primary,
          m: 0
        }}>
        {t.home.cargo}
      </Typography>

      <Box
        sx={{
          // El ancho lo fijan ya maxWidth y el padding de los contenedores; el
          // 95% anterior solo restaba un margen derecho asimetrico.
          width: '100%',
          maxWidth: '72ch',
          mx: { xs: 'auto', md: 0 },
          order: { xs: 2, md: 0 },
          mt: '1rem',
          // Sin regla lateral: el acento ya marca el divisor, el rol, el
          // boton solido y los chips. Un sexto acento aqui no anadia
          // jerarquia, solo competia. Sin padding la bio alinea su borde
          // izquierdo con el cargo, los botones y los chips.
        }}
      >
        {t.home.bio.map((parrafo, i) => (
          <Typography
            key={i}
            variant='body1'
            component='p'
            sx={{
              color: 'text.secondary',
              mt: i === 0 ? 0 : '0.75rem',
              mb: 0,
            }}
          >
            {parrafo}
          </Typography>
        ))}
      </Box>

      {/* La portada terminaba sin nada que pulsar. El solido marca el camino
          que interesa a un reclutador; el de borde abre el canal de contacto.
          Por debajo de md van antes de la bio: detras de ella quedaban fuera de
          la primera pantalla de un telefono. La bio no tiene nada enfocable, asi
          que el orden del tabulador no cambia. */}
      <Box
        ref={botonesRef}
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.75rem',
          order: { xs: 1, md: 0 },
          mt: '1.25rem',
          justifyContent: { xs: 'center', md: 'flex-start' }
        }}>
        <Button
          variant='contained'
          size='large'
          component={RouterLink}
          to='/experiencia'
          endIcon={<ArrowForwardIcon />}
        >
          {t.home.cta.experiencia}
        </Button>

        <Button
          variant='outlined'
          size='large'
          component='a'
          href={t.contacto.whatsapp}
          target='_blank'
          rel='noopener noreferrer'
          aria-label={t.home.cta.contactarAria}
          startIcon={<WhatsAppIcon />}
          // MUI pinta el borde del outlined con 50% de alfa: 2.19:1 en claro y
          // 2.72:1 en oscuro, por debajo del 3:1 que WCAG 1.4.11 exige al
          // limite de un control. A opacidad plena sube a 5.18 y 6.81.
          sx={{ borderColor: primary }}
        >
          {t.home.cta.contactar}
        </Button>
      </Box>

      {/* Dos filas: herramientas y medicion. Cada chip con el ancho de su
          texto mas largo: asi la fila parte en el mismo sitio en los dos
          idiomas. */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', order: { xs: 3, md: 0 }, mt: '1.25rem' }}>
        {['habilidades', 'medicion'].map(grupo => (
          <Box
            key={grupo}
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.5rem',
              justifyContent: { xs: 'center', md: 'flex-start' }
            }}>
            {t.home[grupo].map((habilidad, i) => (
              <Chip
                key={habilidad}
                label={<TextoFijo texto={loc => loc.home[grupo][i]} align='center' />}
                size='small'
                sx={{
                  border: `1px solid ${primary}`,
                  color: primary,
                  fontWeight: 'bold',
                  fontSize: 'clamp(0.8rem, 1vw, 0.95rem)',
                }}
                variant='outlined'
              />
            ))}
          </Box>
        ))}
      </Box>
    </Box>
  )
}
export default Presentacion
