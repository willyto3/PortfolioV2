import Box from '@mui/material/Box'

import { locales } from '../locales'
import { useCVStore } from '../store/store'

// Bloque de texto que mide siempre lo que el idioma mas alto. La portada va
// centrada: si un idioma ocupa una linea mas, la tarjeta entera sube o baja al
// cambiarlo. Pinta el bloque de cada idioma en la misma celda y oculta los que
// no tocan, como TextoFijo, pero reserva solo el alto. En el telefono no
// reserva nada: alli la portada llena la pantalla y empieza siempre arriba.
// `children` recibe el objeto de un idioma y devuelve su contenido.
const StableHeight = ({ children, sx }) => {
  const language = useCVStore(state => state.language)
  const current = locales[language] ? language : 'es'

  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', ...sx }}>
      {Object.entries(locales).map(([code, loc]) => {
        const active = code === current
        return (
          <Box
            key={code}
            aria-hidden={active ? undefined : 'true'}
            sx={{
              gridArea: '1 / 1',
              display: active ? 'block' : { xs: 'none', sm: 'block' },
              visibility: active ? 'visible' : 'hidden',
            }}
          >
            {children(loc)}
          </Box>
        )
      })}
    </Box>
  )
}
export default StableHeight
