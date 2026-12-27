import Card from '@mui/material/Card'
import Typography from '@mui/material/Typography'

const CardIdioma = ({ idioma, nivel }) => (
  <Card sx={{ width: '100%', px: '2rem', py: '1rem' }}>
    <Typography
      variant='h2'
      component='h3'
      color='primary'
      sx={{ fontSize: 'clamp(1.2rem, 2vw, 1.5rem)', fontWeight: 'bold' }}>
      {idioma}
    </Typography>
    <Typography component='p'>{nivel}</Typography>
  </Card>
)
export default CardIdioma
