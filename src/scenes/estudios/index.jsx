import Secciones from '../../components/Secciones'
import CardEstudio from './CardEstudio'
import CardIdioma from './CardIdioma'

import { useT } from '../../locales/useT'

const Estudios = () => {
  const t = useT()
  const porTipo = tipo => t.estudios.tarjetas.filter(card => card.tipo === tipo)

  return (
    <Secciones
      titulo={t.estudiosUI.titulo}
      grupos={[
        { titulo: t.estudios.tituloFormales, items: porTipo('formal') },
        { titulo: t.estudios.tituloCortos, items: porTipo('corto') },
        {
          titulo: t.estudios.tituloIdiomas,
          items: t.estudios.idiomas,
          Tarjeta: CardIdioma,
          getKey: card => card.idioma,
          anchoTarjeta: { xs: 12, sm: 6 },
        },
      ]}
      Tarjeta={CardEstudio}
      getKey={card => card.institucion + card.estudio}
    />
  )
}
export default Estudios
