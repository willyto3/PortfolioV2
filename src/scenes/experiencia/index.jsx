import { Box, Grid, Typography, useTheme } from '@mui/material'

import CardExperiencia from './CardExperiencia'

import { useT } from '../../locales/useT'
import TextoFijo from '../../components/TextoFijo'

const Experiencia = () => {
  const t = useT()
  const theme = useTheme()
  const primary = theme.palette.primary.main

  return (
    // maxWidth: el renglon se corta a 75 caracteres, y a 1920 px quedaba vacio
    // un tercio de cada tarjeta. Con menos, el cargo se partia en cuatro lineas.
    <Box sx={{ px: { xs: 1, sm: 2 }, py: { xs: '1.5rem', md: '2rem' }, width: '100%', maxWidth: 1536, mx: 'auto' }}>
      <Typography
        variant='h2'
        component='h1'
        sx={{
          fontWeight: 'bold',
          textAlign: 'center',
          color: primary,
          mb: { xs: '1rem', md: '1.5rem' }
        }}>
        <TextoFijo texto={loc => loc.experienciaUI.titulo} align='center' />
      </Typography>

      <Grid
        container
        spacing={2}
        sx={{
          alignContent: 'center',
          justifyContent: 'center'
        }}>
        {t.experiencia.map(card => (
          <Grid
            // Dos columnas desde md: con la linea limitada a 75 caracteres, una
            // sola columna en tablet dejaba media tarjeta vacia.
            size={{ xs: 12, md: 6 }}
            key={card.alt}
            sx={{ display: 'flex' }}
          >
            <CardExperiencia {...card} />
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}
export default Experiencia
