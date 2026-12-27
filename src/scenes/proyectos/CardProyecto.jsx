import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import Chip from '@mui/material/Chip'
import Box from '@mui/material/Box'
import BusinessOutlinedIcon from '@mui/icons-material/BusinessOutlined'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'
import Typography from '@mui/material/Typography'
import { useTheme } from '@mui/material'
import { useT } from '../../locales/useT'

const CardProyecto = ({ nombre, lugar, imagen, descripcion, tecnologias, url }) => {
  const t = useT()
  const theme = useTheme()
  const primary = theme.palette.primary.main

  return (
    <Card
      sx={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        p: '1rem',
      }}
    >
      {/* Igual que Experiencia, Estudios y Herramientas: desde sm la cabecera
          es una fila (icono, nombre y lugar) y el resto va debajo a todo el
          ancho. En movil todo se apila. */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { sm: 'center' },
          gap: { sm: '0.5rem' }
        }}>
        <Box
          sx={{
            width: { xs: '100%', sm: '7rem', md: '8rem' },
            // Alto fijo: con auto, la tarjeta crecia al llegar el icono
            height: '7rem',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexShrink: 0,
            p: { xs: '0.5rem', sm: '0.75rem' }
          }}>
          {/* Los iconos de proyecto son transparentes y de color medio, asi
              que se leen en los dos modos sin placa clara. */}
          <CardMedia
            component='img'
            image={imagen}
            // Decorativo: el nombre va escrito al lado y se oia dos veces
            alt=''
            loading='lazy'
            sx={{
              objectFit: 'contain',
              width: '100%',
              height: 'auto',
              maxWidth: { xs: '6rem', sm: '5.5rem' },
              maxHeight: { xs: '6rem', sm: '5.5rem' },
            }}
          />
        </Box>

        {/* El boton va a la derecha del nombre. Si no caben los dos en la
            fila, baja debajo del nombre en vez de partirlo. */}
        <Box
          sx={{
            flex: 1,
            minWidth: 0,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.5rem',
            // A la derecha, el mismo margen que el texto de debajo
            pl: { xs: '1rem', sm: 0 },
            pr: '1rem'
          }}>
          <Box sx={{ minWidth: 0 }}>
            <Typography variant='h2' component='h3' color='primary' sx={{
              fontSize: 'clamp(1.2rem, 2vw, 1.5rem)',
              // MUI da peso 300 a h2: el titulo era lo mas fino de la tarjeta
              fontWeight: 'bold'
            }}>
              {nombre}
            </Typography>

            {lugar && (
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '6px',
                  color: 'text.secondary',
                  mt: '0.25rem'
                }}>
                <BusinessOutlinedIcon fontSize='small' sx={{ mt: '2px', flexShrink: 0 }} />
                <Typography
                  component='p'
                  sx={{
                    fontSize: 'clamp(0.85rem, 1.3vw, 1rem)',
                    lineHeight: 1.5
                  }}>
                  {lugar}
                </Typography>
              </Box>
            )}
          </Box>

          {url && (
            <Button
              variant='outlined'
              size='small'
              endIcon={<OpenInNewIcon />}
              href={url}
              target='_blank'
              rel='noopener noreferrer'
              aria-label={`${t.proyectosUI.verProyectoAria}: ${nombre}`}
              // MUI dibuja el borde del outlined al 50% de alfa, por debajo del
              // 3:1 que WCAG 1.4.11 pide al limite de un control.
              sx={{ flexShrink: 0, borderColor: primary }}
            >
              {t.proyectosUI.verProyecto}
            </Button>
          )}
        </Box>
      </Box>

      <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem', pt: '0.75rem', '&:last-child': { pb: '0.5rem' } }}>
        <Typography component='p'>
          {descripcion}
        </Typography>

        {tecnologias?.length > 0 && (
          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.4rem',
              mt: 'auto',
              pt: '0.5rem'
            }}>
            {tecnologias.map(tec => (
              <Chip
                key={tec}
                label={tec}
                size='small'
                sx={{
                  backgroundColor: theme.palette.neutral.light,
                  color: primary,
                  fontWeight: 'bold',
                  border: `1px solid ${primary}`,
                }}
              />
            ))}
          </Box>
        )}
      </CardContent>
    </Card>
  )
}
export default CardProyecto
