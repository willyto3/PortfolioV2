import { Grid, Paper, Typography, useTheme } from '@mui/material'

// Agrupa por categoria manteniendo el orden de aparicion
export const agruparPorCategoria = items => {
  const mapa = new Map()
  items.forEach(item => {
    if (!mapa.has(item.categoria)) mapa.set(item.categoria, [])
    mapa.get(item.categoria).push(item)
  })
  return [...mapa].map(([titulo, items]) => ({ titulo, items }))
}

const Seccion = ({ titulo, items, Tarjeta, getKey, anchoTarjeta }) => {
  const theme = useTheme()

  return (
    // En telefono todo el ancho, como Experiencia; desde md, 10 de 12 columnas
    <Grid size={{ xs: 12, md: 10 }}>
      {/* Entre el titulo de la pagina (36 px) y el de las tarjetas (24 px) */}
      <Typography
        variant='h3'
        component='h2'
        color='primary'
        sx={{
          fontSize: 'clamp(1.25rem, 2.2vw, 1.75rem)',
          fontWeight: 'bold',
          borderBottom: `3px solid ${theme.palette.primary.main}`,
          pb: '0.5rem',
          mb: '1rem'
        }}
      >
        {titulo}
      </Typography>

      {/* spacing y no gap: con gap las dos columnas no llenaban el ancho y las
          tarjetas terminaban antes que la linea del titulo */}
      <Grid container spacing={2}>
        {items.map(item => (
          <Grid size={anchoTarjeta} key={getKey(item)} sx={{ display: 'flex' }}>
            <Tarjeta {...item} />
          </Grid>
        ))}
      </Grid>
    </Grid>
  )
}

// Layout compartido por Estudios, Herramientas y Proyectos: una lista de
// secciones, cada una con su titulo encima y su rejilla de tarjetas.
const Secciones = ({ titulo, grupos, Tarjeta, getKey, anchoTarjeta = { xs: 12, lg: 6 } }) => (
  <Paper elevation={0} sx={{ backgroundColor: 'transparent' }}>
    {/* Igual que el de Experiencia */}
    <Typography
      variant='h2'
      component='h1'
      sx={{
        fontWeight: 'bold',
        textAlign: 'center',
        color: 'primary.main',
        px: 1,
        pt: { xs: '1.5rem', md: '2rem' },
      }}>
      {titulo}
    </Typography>
    <Grid
      container
      sx={{
        mt: { xs: '1rem', md: '1.5rem' },
        mb: '2rem',
        alignContent: 'center',
        justifyContent: 'center',
        gap: '2rem',
        px: { xs: 1, sm: 2, md: 0 }
      }}>
      {/* Un grupo puede traer su propia tarjeta, clave y ancho */}
      {grupos.map(grupo => (
        <Seccion
          key={grupo.titulo}
          Tarjeta={Tarjeta}
          getKey={getKey}
          anchoTarjeta={anchoTarjeta}
          {...grupo}
        />
      ))}
    </Grid>
  </Paper>
)
export default Secciones
