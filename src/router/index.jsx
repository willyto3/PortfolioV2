// Importacion de React Router Dom
import { createHashRouter } from 'react-router-dom'
import { lazy } from 'react'

// Importacion de Paginas
import LayoutPublic from '../layout/LayoutPublic'
import Error404 from '../scenes/error404'
import ErrorPagina from '../scenes/errorPagina'
import Home from '../scenes/home'
import { cargarPagina } from './cargarPagina'
import { prefetchPages } from './prefetchPages'

// Home y el layout van en el bundle inicial porque son lo primero que se pinta.
// El resto se parte en chunks, que se descargan cuando el navegador queda libre
// o al abrir la pagina, lo que pase antes. LayoutPublic envuelve el Outlet en un
// Suspense, asi que la barra y el pie siguen visibles mientras llega el trozo.
const pages = {
  experiencia: () => import('../scenes/experiencia'),
  estudios: () => import('../scenes/estudios'),
  herramientas: () => import('../scenes/herramientas'),
  proyectos: () => import('../scenes/proyectos'),
}
const Experiencia = lazy(cargarPagina(pages.experiencia))
const Estudios = lazy(cargarPagina(pages.estudios))
const Herramientas = lazy(cargarPagina(pages.herramientas))
const Proyectos = lazy(cargarPagina(pages.proyectos))

prefetchPages(Object.values(pages))

// Funcion Router
//
// Router de hash. Se volvio a el porque Render servia 404 en /experiencia y las
// otras tres al recargar o al entrar por enlace directo: las rutas reales
// exigen una regla de rewrite en el host que no estaba puesta.
//
// Para recuperar las URLs indexables hay que, EN ESTE ORDEN:
//   1. crear en Render la regla Rewrite: Source /* -> Destination /index.html
//   2. volver al router de navegador
//   3. devolver al sitemap las cuatro rutas y el canonical por ruta
//   4. reponer en index.html el puente de enlaces /#/ruta -> /ruta
export const router = createHashRouter([
  {
    path: '/',
    element: <LayoutPublic />,
    // Fallo en la barra, el pie o el propio layout: se pinta sin ellos
    errorElement: <ErrorPagina />,
    children: [
      {
        // Fallo en una pagina: el error sale dentro del layout, con la barra, el
        // pie y el tema puestos, y se va al pasar a otra pagina
        errorElement: <ErrorPagina />,
        children: [
          {
            index: true,
            element: <Home />,
          },
          {
            path: '/experiencia',
            element: <Experiencia />,
          },
          {
            path: '/estudios',
            element: <Estudios />,
          },
          {
            path: '/herramientas',
            element: <Herramientas />,
          },
          {
            path: '/proyectos',
            element: <Proyectos />,
          },
          {
            path: '*',
            element: <Error404 />,
          },
        ],
      },
    ],
  },
])
