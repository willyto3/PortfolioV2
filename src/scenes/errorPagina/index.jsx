import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'

import { useT } from '../../locales/useT'

// Sale cuando una pagina no se pudo descargar o fallo al pintarse. No es una
// 404: la direccion existe. Recargar es lo unico que la recupera, porque React
// guarda el fallo de lazy().
const ErrorPagina = () => {
  const t = useT()

  return (
    <Box
      role='alert'
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        flexGrow: 1,
        px: '2rem',
        py: '4rem'
      }}>
      <Typography variant='h2' component='h1' color='primary' sx={{ fontWeight: 'bold' }}>
        {t.errorPagina.titulo}
      </Typography>

      <Typography
        variant='h4'
        component='p'
        sx={{
          color: 'text.secondary',
          mt: '1rem',
          maxWidth: '480px'
        }}>
        {t.errorPagina.descripcion}
      </Typography>

      <Button
        variant='contained'
        size='large'
        onClick={() => window.location.reload()}
        sx={{ mt: '2rem', px: '2rem', py: '0.75rem', fontSize: '1rem' }}
      >
        {t.errorPagina.boton}
      </Button>
    </Box>
  )
}
export default ErrorPagina
