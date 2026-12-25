# Mejoras futuras

Ideas y cambios que no urgen: el sitio funciona sin ellos. Cuando Willy elige
uno, pasa a [PENDIENTES.md](PENDIENTES.md). Lo cerrado está en
[COMPLETADOS.md](COMPLETADOS.md).

**Decisión pendiente** significa que hay que elegir entre opciones antes de
empezar.

---

## Contenido

- **Botón para descargar el CV en PDF,** en la portada. Hay que decidir de dónde
  se descarga, porque el CV maestro no se copia a este repo.
- **Capturas en Proyectos, con datos ficticios** · **decisión pendiente**. Salvo
  la Calculadora API, las tarjetas usan logos genéricos: `piton.png` en dos y
  `excel.png` en otras dos.
- **Enlaces a las empresas en Experiencia** · **decisión pendiente**. Ninguna
  tarjeta enlaza al sitio de la empresa ni al del cliente.
- **Sección de idiomas.** El inglés solo aparece como un curso.
- **Quitar las definiciones de Herramientas** y dejar años y usos.
- **Rust en Herramientas** · **decisión pendiente**. La Calculadora API está hecha
  con Rust y no aparece ahí.

## Diseño

- **Tarjetas más sobrias.** Sin franja superior, con borde o sombra pero no
  ambos, y quietas al pasar el puntero: la de Experiencia sube 2 px y parece un
  botón, pero no abre nada. Son las cuatro `Card*.jsx`.
- **Un solo tamaño para el texto principal.** En el teléfono ya es de 16 px en
  todas las páginas; en computador todavía cambia de una a otra.
- **Icono para la pantalla de inicio del iPhone.** Solo hay `favicon.svg`; hace
  falta un PNG de 180 × 180.
- **Estilos para imprimir.** Hoy la barra, el pie y el tema oscuro irían al papel.

## Idiomas

- **Abrir en el idioma del navegador** en la primera visita. Hoy abre siempre en
  español.
- **URL propia para el inglés** (`/en/...`) · **decisión pendiente**. `es` y `en`
  comparten dirección, así que Google no puede indexar la versión en inglés.
  Depende de recuperar las URLs propias y obliga a rediseñar la i18n.

## Publicación y repo

- **Descargar las otras páginas cuando el navegador esté libre.** Evita la espera
  al pasar de una a otra.
- **Precargar la foto de la portada.** Hoy se pide cuando ya corrió el JavaScript.
- **Publicar solo si pasan las pruebas.** En Render, «After CI Checks Pass».
- **Definir las cabeceras de respuesta en Render** y anotarlas en la guía.
- **Declarar en `ci.yml` los permisos que usa,** `contents: read`.
- **Borrar código sin uso:** `t` y `defaultLocale` en `locales/index.js`, tonos de
  `theme.js`, `image` y `clientImage`, y el selector `app`.
- **Importar los iconos de uno en uno en `NavBar.jsx`.** Solo acelera el arranque
  en desarrollo.
- **Borrar las ramas ya unidas.** GitHub puede hacerlo solo al unir.

## Rendimiento y limpieza

- **Cargar solo el idioma activo** · **decisión pendiente**. Hoy se descargan
  siempre los dos. Ahorraría cerca de la mitad del archivo de textos, pero
  obliga a volver `useT` asíncrono.
- **Logos más livianos.** El de Ecopetrol pesa 174 kB para verse a unos 100 px.
  En WebP bajarían mucho.
- **Borrar `Frontera.W.png` y `Frontera.B.png`** de `public/`: ya no se usan.
