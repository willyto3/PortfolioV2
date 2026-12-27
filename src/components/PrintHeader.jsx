import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

import { useT } from '../locales/useT'

const SITE = 'www.willycorzo.com'

// Solo en papel: la barra y el pie no se imprimen, y sin ellos la hoja no diria
// de quien es ni como contactarlo.
const PrintHeader = () => {
  const t = useT()

  return (
    <Box
      sx={{
        display: 'none',
        '@media print': { display: 'flex' },
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        columnGap: 2,
        pb: 1,
        borderBottom: 1,
        borderColor: 'primary.main'
      }}>
      <Typography component='p' sx={{ fontWeight: 'bold' }}>{t.home.nombre}</Typography>
      <Typography component='p'>
        {[t.contacto.telefono, t.contacto.email, SITE].join(' · ')}
      </Typography>
    </Box>
  )
}
export default PrintHeader
