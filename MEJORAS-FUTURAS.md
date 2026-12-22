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

## Diseño

- **Tarjetas más sobrias.** Sin franja superior, con borde o sombra pero no
  ambos, y quietas al pasar el puntero: la de Experiencia sube 2 px y parece un
  botón, pero no abre nada. Son las cuatro `Card*.jsx`.
- **Un solo tamaño para el texto principal.** Hoy cambia de una página a otra.
- **Mensaje propio para un error interno.** Ahora se muestra como «Página no
  encontrada».

## Idiomas

- **Abrir en el idioma del navegador** en la primera visita. Hoy abre siempre en
  español.
- **URL propia para el inglés** (`/en/...`) · **decisión pendiente**. `es` y `en`
  comparten dirección, así que Google no puede indexar la versión en inglés.
  Depende de recuperar las URLs propias y obliga a rediseñar la i18n.

## Rendimiento y limpieza

- **Cargar solo el idioma activo** · **decisión pendiente**. Hoy se descargan
  siempre los dos. Ahorraría cerca de la mitad del archivo de textos, pero
  obliga a volver `useT` asíncrono.
- **Logos más livianos.** El de Ecopetrol pesa 174 kB para verse a unos 100 px.
  En WebP bajarían mucho.
- **Borrar `Frontera.W.png` y `Frontera.B.png`** de `public/`: ya no se usan.
