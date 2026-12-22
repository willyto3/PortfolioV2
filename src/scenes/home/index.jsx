import { Box, CardMedia } from '@mui/material'
import Paper from '@mui/material/Paper'
import Presentacion from './Presentacion'
import { useT } from '../../locales/useT'

const Home = () => {
  const t = useT()
  return (
    <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', p: 2 }}>
      <Paper
        elevation={2}
        sx={{
          display: 'flex',
          // Foto y texto lado a lado desde md: en una tablet horizontal (1024 px)
          // apilados obligaban a bajar para leer la presentacion.
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: 'center',
          gap: { xs: 2, md: 4 },
          p: { xs: 2, md: 3 },
          mx: 'auto',
          maxWidth: 1120,
          width: '100%',
          // Igual que las tarjetas: el canto no puede depender solo de la sombra
          border: theme => `1px solid ${theme.palette.bordeSuperficie}`,
        }}
      >
        <CardMedia
          component='img'
          image='WillyNegro.webp'
          alt={t.home.altFoto}
          loading='eager'
          fetchPriority='high'
          // Dimensiones nativas del archivo. No fijan el tamano pintado: el
          // navegador las usa para deducir la proporcion y reservar el hueco
          // antes de que la imagen llegue.
          width={945}
          height={1260}
          // Ancho fijo por tramo, no una fraccion de la fila: con la fraccion la
          // foto se recortaba por los lados y cambiaba de ancho con el idioma.
          // Pequena, para que los botones entren en la primera pantalla.
          sx={{ width: { xs: 160, md: 260, lg: 300 }, height: 'auto', flexShrink: 0 }}
        />
        <Presentacion />
      </Paper>
    </Box>
  )
}
export default Home
