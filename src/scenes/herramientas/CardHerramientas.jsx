import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import Typography from '@mui/material/Typography'
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord'
import { useTheme } from '@mui/material'
import { useT } from '../../locales/useT'

// Media linea del texto (interlineado 1.43), para que la viñeta quede centrada
// en el primer renglon a cualquier tamaño
const TAMANO_LISTA = 'clamp(1rem, 1.5vw, 1.25rem)'
const VINETA_ARRIBA = `calc(0.715 * ${TAMANO_LISTA})`

const CardHerramientas = ({ titulo, imagen, imagenOscura, parrafo, conocimiento, anios, usos }) => {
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
        mb: 0,
        // El canto de la tarjeta no puede depender solo de la sombra
        border: `1px solid ${theme.palette.bordeSuperficie}`,
        borderTop: `4px solid ${primary}`,
      }}
    >
      {/* Igual que en Experiencia: desde sm la cabecera es una fila (icono,
          nombre, nivel y anios) y la descripcion y los usos van debajo a todo
          el ancho. En movil todo se apila. */}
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
          {/* Los iconos son transparentes y de color, asi que no llevan placa;
              los de tinta negra (JavaScript, React) traen version blanca. */}
          <CardMedia
            sx={{
              objectFit: 'contain',
              width: '100%',
              height: 'auto',
              maxWidth: { xs: '6rem', sm: '5.5rem' },
              maxHeight: { xs: '6rem', sm: '5.5rem' },
            }}
            image={theme.palette.mode === 'dark' && imagenOscura ? imagenOscura : imagen}
            component='img'
            // Decorativo: el nombre va escrito al lado y se oia dos veces
            alt=''
            // sin title: duplicaba el alt en un tooltip nativo que ademas
            // no existe en tactil
            loading='lazy'
          />
        </Box>

        <Box
          sx={{
            flex: 1,
            minWidth: 0,
            px: { xs: '1rem', sm: 0 }
          }}>
          <Typography variant='h2' component='h3' color='primary' sx={{
            fontSize: 'clamp(1.2rem, 2vw, 1.5rem)',
            // MUI da peso 300 a h2: el titulo era lo mas fino de la tarjeta
            fontWeight: 'bold'
          }}>
            {titulo}
          </Typography>

          {/* Nivel y anios, sin barra: un porcentaje sin escala no dice
              respecto a que, y la barra no tenia nombre accesible */}
          <Typography variant='h4' component='p' sx={{
            fontSize: 'clamp(0.875rem, 1.5vw, 1.25rem)',
            mt: '0.4rem'
          }}>
            {conocimiento}
            {anios && (
              <Box component='span' sx={{ color: 'text.secondary' }}>
                {` · ${anios} ${anios === 1 ? t.herramientasUI.anio : t.herramientasUI.anios}`}
              </Box>
            )}
          </Typography>
        </Box>
      </Box>

      <CardContent sx={{ flex: 1, pt: '0.75rem', '&:last-child': { pb: '0.5rem' } }}>
        <Typography variant='h4' component='p' sx={{
          fontSize: 'clamp(1rem, 1.5vw, 1.25rem)'
        }}>{parrafo}</Typography>

        {usos?.length > 0 && (
          <List dense disablePadding sx={{ mt: '0.5rem' }}>
            {usos.map((uso, i) => (
              <ListItem key={i} disablePadding sx={{ alignItems: 'flex-start' }}>
                <FiberManualRecordIcon sx={{ fontSize: '0.5rem', mt: VINETA_ARRIBA, mr: '0.5rem', color: primary, flexShrink: 0 }} />
                <ListItemText
                  primary={uso}
                  slotProps={{ primary: { sx: { fontSize: TAMANO_LISTA } } }}
                />
              </ListItem>
            ))}
          </List>
        )}
      </CardContent>
    </Card>
  )
}
export default CardHerramientas
