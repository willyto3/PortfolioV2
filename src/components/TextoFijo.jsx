import Box from '@mui/material/Box'

import { locales } from '../locales'
import { useCVStore } from '../store/store'

// Texto corto de una parte fija de la pagina (menu, botones, titulos) que
// ocupa siempre el espacio del idioma mas largo. Pinta la version de cada
// idioma en la misma celda de una rejilla y oculta las que no tocan: la celda
// toma el tamano de la mayor, asi que al cambiar de idioma nada crece ni se
// encoge. visibility:hidden reserva el sitio sin mostrarlo ni leerlo en voz
// alta. Solo para textos cortos: en un parrafo dejaria huecos en blanco.
// `texto` recibe el objeto de un idioma y devuelve su cadena.
const TextoFijo = ({ texto, align }) => {
  const language = useCVStore(state => state.language)
  const actual = locales[language] ? language : 'es'

  return (
    <Box component='span' sx={{ display: 'inline-grid', textAlign: align }}>
      {Object.entries(locales).map(([codigo, loc]) => {
        const visible = codigo === actual
        return (
          <Box
            component='span'
            key={codigo}
            aria-hidden={visible ? undefined : 'true'}
            sx={{ gridArea: '1 / 1', visibility: visible ? 'visible' : 'hidden' }}
          >
            {texto(loc)}
          </Box>
        )
      })}
    </Box>
  )
}
export default TextoFijo
