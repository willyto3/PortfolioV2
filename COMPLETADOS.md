# Completados

Trabajo cerrado, lo más reciente primero. Lo que sigue abierto está en
[PENDIENTES.md](PENDIENTES.md) y las ideas, en
[MEJORAS-FUTURAS.md](MEJORAS-FUTURAS.md).

Cada pull request agrega aquí una línea con lo que cerró. El detalle queda en el
propio pull request.

---

## 21 al 28 de diciembre de 2026

| Fecha | Qué quedó | PR |
|---|---|---|
| 28 dic | La guía dice que cada pull request se une a `main` como un solo commit | #87 |
| 28 dic | Actualización de `zustand`, `vite`, `@vitejs/plugin-react`, `@eslint-react/eslint-plugin` y `globals` | #83 |
| 28 dic | La guía y las decisiones dicen que la cuenta `[team]` lleva este repo y la `[personal]` no lo toca | #85 |
| 24 dic | Medidos accesibilidad y velocidad con Lighthouse y Axe, con zoom al 200 %, movimiento reducido y teclado. En un teléfono simulado el primer pintado baja de 1,4 a 0,75 s y los logos pesan un 72 % menos. Corregidos el foco al cambiar de página, la lista del menú del teléfono, el nombre del botón «Ver proyecto» y las transiciones con movimiento reducido | #68 |
| 23 dic | La guía y las decisiones hablan solo del trabajo entre las dos cuentas de Willy, y `main` queda sin protección en GitHub | #66 |
| 22 dic | La línea bajo el nombre, en la portada, mide lo mismo que el nombre a cualquier ancho | #64 |
| 22 dic | El cargo de la portada ya no lleva botón de pausa: se detiene mientras el ratón está encima | #62 |
| 22 dic | El cargo de la portada vuelve a cambiar entre seis, ahora con botón de pausa para teclado y pantalla táctil | #60 |
| 22 dic | El menú del teléfono se anuncia con su nombre, «Menú», al abrirlo con un lector de pantalla | #58 |
| 22 dic | Reglas para no repetir trabajo entre las dos cuentas de Willy: marca en el título del issue y punto tomado mientras siga abierto | #56 |
| 22 dic | Las tarjetas de Estudios, Herramientas y Proyectos llegan hasta el final de la línea del título | #55 |
| 22 dic | Botones de la portada antes de la presentación en el teléfono y foto más pequeña, sin recortes. Pie fijo solo en computador. Anillo de foco en botones y enlaces. Título visible en Estudios, Herramientas y Proyectos, con los de sección en horizontal. Zonas táctiles de 44 px, color de WhatsApp en el tema claro y ES y EN con la fuente del sitio | #54 |
| 22 dic | Las tres listas de trabajo, al día, y la regla de qué va en cada una | #53 |
| 22 dic | El menú se probó por debajo de 1200 px, a 1180 px en el sitio publicado: abre, muestra las cinco páginas y lleva a la elegida. Falta en un teléfono real | — |
| 22 dic | Cargo fijo en la portada, texto de Experiencia a 16 px y Herramientas sin barras de nivel, con Python y Power BI primero. Cargo en Intertek y horas de Uninorte como en los certificados | #52 |
| 22 dic | LabCal aparece solo con análisis fisicoquímicos, sin balances de masa | #51 |
| 21 dic | Título del sitio como Líder de Medición, en la pestaña, en Google y al compartir. El programa Balance queda solo en OTI | #50 |
| 21 dic | Datos corregidos: la Resolución 40236 es del Ministerio de Minas y Energía, empresa y cargo de Coveñas como en el certificado, y cargo y empresa actuales en los datos para buscadores. «Saltar al contenido» ya no abre la 404. Inglés revisado | #49 |
| 21 dic | Calculadora API en Proyectos, con su enlace. Es la única con botón «Ver proyecto»: los otros cinco son internos o no tienen nada público | #48 |
| 21 dic | Reglas para trabajar entre dos y registro de decisiones | #47 |
| 21 dic | Actualización de `react-router-dom`, `vite` y `@eslint-react/eslint-plugin` | #45 |

### Mejoras técnicas del 27 de diciembre

| Qué quedó | PR |
|---|---|
| Las otras páginas se descargan cuando el navegador queda libre, y la foto de la portada se pide a la vez que el JavaScript | #80 |
| El CI declara que solo lee el repo | #80 |
| Fuera el código y los logos sin uso. Los iconos de la barra se importan de uno en uno | #80 |

### Revisión completa del 24 de diciembre

| Qué quedó | PR |
|---|---|
| La maestría se llama igual en toda la página, «Máster en Project Management (Gerencia de Proyectos)», como en el diploma y en el CV. El cargo que cambia en la portada va sin el paréntesis. La especialización del SENA es «tecnológica» también para los buscadores | #76 |
| Los datos para buscadores y el texto sin JavaScript ya no dicen «Desarrollador Web Full Stack»: nombran medición de hidrocarburos, metrología, API MPMS y Python, como la página | #76 |
| En el teléfono, Estudios, Herramientas y Proyectos usan todo el ancho | #76 |
| Cambiar de idioma ya no fija el tema: mientras no se pulse el botón, cada visita sigue el del dispositivo. Quien ya tenía un tema guardado lo conserva | #74 |
| README con qué es el sitio, captura y cómo arrancarlo | #74 |
| Pruebas nuevas: `index.html` y los textos deben tener el mismo título, descripción y datos de contacto, y la portada también tiene límite de longitud. Guía y comentarios al día, `semver` a 6.3.2 y sin avisos en `npm audit` | #74 |
| Si una página no se puede descargar, el sitio se recarga una vez cuando hay una versión nueva y, sin conexión, muestra un aviso con «Reintentar», con la barra y el pie. Antes salía «Página no encontrada» y quedaba así hasta recargar | #70 |
| Ensanchar la ventana o girar una tableta con el menú abierto lo cierra, y la página se puede seguir usando | #70 |
| Al compartir el enlace sale una imagen propia, `compartir.jpg`, con foto, nombre y cargo | #70 |
| La tarjeta de la Calculadora API describe lo que calcula hoy | #70 |
| En el teléfono, el texto de Estudios, Herramientas y Proyectos pasa de 13 a 16 px, con las viñetas centradas en su renglón | #70 |
| En inglés, Intertek ya dice la responsabilidad fiscal y la evaluación técnica de proveedores, la especialización del SENA se entiende y el mensaje de WhatsApp saluda y dice que viene de la página. La descripción de Experiencia separa la medición de la automatización de datos para Ecopetrol | #73 |
| Una dirección escrita con barra final o con mayúsculas, como `#/experiencia/`, sale con su título y sus botones Anterior y Siguiente. El menú del teléfono marca la página actual | #73 |
| Los enlaces del pie avisan de que abren otra pestaña, el lector de pantalla ya no oye dos veces cada proyecto y herramienta, y «Volver al Inicio» de la 404 es un enlace | #73 |
| El título de las tarjetas de Estudios, Herramientas y Proyectos va en negrita, y los botones, en un peso que sí se carga | #73 |
| En modo oscuro la barra de desplazamiento es oscura, y las tarjetas, la barra y el menú son del color que dice `theme.js`, así que los contrastes anotados ahí son los reales | #73 |
| Las tarjetas no crecen al llegar el logo. Experiencia no pasa de 1536 px de ancho: a 1920 px quedaba vacío un tercio de cada tarjeta. La portada no se mueve al cambiar de idioma y sus chips ya no tienen huecos | #73 |

### Mejoras visibles del 27 de diciembre

| Qué quedó | PR |
|---|---|
| Las tarjetas llevan solo un borde: sin franja de color, sin sombra y quietas al pasar el puntero | #79 |
| El texto principal mide lo mismo en todas las páginas: 16 px, y hasta 18 en pantallas de más de 1536 px | #79 |
| Sección de idiomas en Estudios: español nativo e inglés B2, como en el CV | #79 |
| Al imprimir sale el tema claro, sin barra, pie ni botones, con el nombre y el contacto arriba | #79 |
| La primera visita abre en el idioma del navegador. Los buscadores reciben siempre el español | #79 |
| Icono propio al agregar el sitio a la pantalla de inicio del iPhone | #79 |
| «Ver proyecto» va a la derecha del nombre en las tarjetas de Proyectos. Si no caben los dos, baja debajo del nombre | #82 |

## Del 27 de septiembre al 16 de diciembre de 2026

| Fecha | Qué quedó | Referencia |
|---|---|---|
| 16 dic | Guía del repo versionada y commits sin trailers | `cec2f40` |
| 12 a 14 dic | Sabana Resources en lugar de Frontera Energy, tarjeta de IA generativa y párrafo de la portada con el cargo actual | #38, #41, #44 |
| 11 a 13 dic | La página ya no salta al cambiar de rol o de idioma | #31, #33 a #35, #39, #40, #42 |
| 11 y 12 dic | Paso a MUI 9 y ESLint 10, avisos de seguridad resueltos y Dependabot activo | #22 a #26, #32, #36, #37 |
| 14 a 30 oct | Inicio, Experiencia, Estudios, Herramientas y Proyectos alineados con el CV maestro, con seis proyectos | #1, #2, #6 a #12, #17, #21 |
| 14 a 23 oct | Azul del CV, selector ES y EN en texto, botones Anterior y Siguiente, cabeceras en fila y ajustes para tablet y teléfono | #4, #5, #13 a #16, #18 a #20 |
| 14 oct | Descripción de Inicio para Google por debajo de 160 caracteres | #3 |
| 27 sep | Python y Power BI en Herramientas | `c96b710` |
| 27 sep | Vuelta a las rutas con hash, porque las reales daban 404 en producción | `fd8262d` |
| 27 sep | Pruebas de datos en cada pull request, menú con enlaces reales y tema del sistema en la primera visita | `56ae0eb`, `cea4534`, `aebe8df` |

---

## Auditoría inicial, septiembre de 2026

De aquí en adelante, el detalle de la auditoría desde `ea9623e`: **19 commits**,
27 archivos, +591 / −119 líneas. Las cifras se midieron en el navegador sobre el
build de producción de entonces.

### `a5759e7` · Privacidad: fuera nombres y teléfonos de terceros

Las tarjetas de experiencia publicaban **nombre completo y celular personal de
seis exjefes**, en un sitio rastreable y con `max-snippet:-1`. Se eliminó el
campo `jefe` entero —siete registros por idioma más la etiqueta— en vez de
recortarlo: las referencias van en una entrevista, no en el marcado público.

### `99657a8` · Rutas reales y metadatos por ruta

El router de hash dejaba cuatro de las cinco páginas sin URL indexable, así que
`sitemap.xml` solo podía listar `/` y todo el bloque SEO de `index.html`
aplicaba únicamente a la portada.

Cambiar a `createBrowserRouter` no bastaba: las cinco rutas comparten un mismo
`index.html`, así que sin metadatos por ruta las cinco declararían el canonical
de la home y Google las descartaría como duplicados. La clave `seo` de los
locales alimenta `hooks/useMetadatosRuta.js`, que escribe `title`,
`description`, `canonical`, `og:*` y `robots` al navegar, y mantiene
`<html lang>` sincronizado con el idioma.

Se añadió un script en línea en `index.html` que traduce los enlaces antiguos
`/#/ruta` a la ruta real antes de que arranque la app: siguen vivos en LinkedIn
y en el índice de Google.

**Verificado:** las seis rutas (cinco más 404) con un `h1` cada una, canonical
correcto por ruta, 404 en `noindex` sin canonical, y el canonical reapareciendo
al salir de la 404 —un bug que introduje al escribir el hook y detecté
probando—. `/#/proyectos` aterriza en `/proyectos` con el hash limpio.

> Se revirtió en `fd8262d`: requiere una regla de rewrite en el host. Ver
> PENDIENTES.md.

### `0c55f9d` · Logos legibles en modo oscuro

Medido promediando la luminancia de los píxeles con alfa > 128 sobre la tarjeta
oscura (`#1F2937`):

| Logo | Contraste | Problema |
|---|---|---|
| `js.png`, `atom.png` | **1.43:1** | tinta casi negra, se desvanece |
| `isabel.png` | **2.14:1** | ídem |
| 7 assets (`.jpg` y PNG de paleta) | 11–13.5:1 | fondo blanco horneado, cajas deslumbrantes |

Dos fallos opuestos con una sola causa: los catorce logos están dibujados para
fondo claro. El token `placaLogo` es `#FFFFFF` en ambos temas; como coincide con
`background.paper` en claro, allí es invisible y solo cambia el tema oscuro.

`CardExperiencia` no podía llevar placa incondicional: sus variantes `.B` son
tinta blanca y desaparecerían. `pickByTheme` ahora informa de si está cayendo al
recurso del modo contrario, que es el único caso que la necesita.

### `75d72fa` · Accesibilidad: encabezados, landmarks y movimiento

El nombre en la barra era el `h1` de las cinco páginas, así que ninguna tenía
encabezado propio y Estudios, Herramientas y Proyectos saltaban de `h1` a `h3`.
Ahora cada página tiene el suyo; las tres de `Secciones` uno oculto a la vista,
porque se presentan con los títulos rotados.

Texto corrido que se emitía como `h3`/`h4` reales en cuatro tarjetas: ahora son
párrafos. Orden final `h1 → h2 → h3` sin saltos, verificado en las seis rutas.

`RotadorRoles` respeta `prefers-reduced-motion`, se pausa al pasar el ratón o
enfocar —confirmado con ratón real: 11 s sin avanzar— y limpia el `setTimeout`
que antes quedaba suelto al desmontar.

### `38d81ae` · i18n: WhatsApp en inglés y claves muertas

Un visitante anglófono abría WhatsApp con un mensaje en español que no había
escrito. Fuera también tres claves que ningún componente leía.

### `96cfbd0` · Rendimiento: rutas diferidas y fuentes con preconnect

La fuente entraba por `@import` en `index.css`, lo que obliga al navegador a
descargar y parsear ese CSS antes de pedirla siquiera.

**La ganancia del code splitting es modesta y conviene decirlo:** 547 kB → 530 kB
en la primera carga (170 → 167 kB gzip). Los chunks por ruta pesan 1–9 kB
porque el contenido vive en el chunk compartido de locales (~129 kB) y el
grueso es MUI.

### `6fa5327` · Favicon, noscript y store versionado

**Aquí introduje un bug y lo cacé probando.** Añadir `version: 1` al `persist`
sin función `migrate` hace que Zustand **descarte el estado guardado**: todo
visitante existente habría perdido tema e idioma al desplegar. Lo vi como error
en consola, añadí el `migrate` y lo verifiqué sembrando un `localStorage` con
el formato v0 de producción.

---

## Portada

### `a850c67` · El rotador ya no salta

Por debajo de 390px los roles largos ocupan dos líneas y los cortos una, así que
la caja alternaba entre 36 y **56px cada cinco segundos**, arrastrando la bio y
los chips. Medido con la tipografía y la cadena de paddings reales: a 360px se
parte *«Maestría en Gerencia de Proyectos»*; a 320px, tres de seis en español y
dos en inglés.

Se reservan las dos líneas en `xs`. Ojo: el `py` cuenta dentro del `minHeight`
con `border-box`, de ahí `3.5rem` y no `3rem`.

Se descartó una media query a 390px porque ese umbral depende del rol más largo
y del tamaño de fuente: dejaría de funcionar en silencio al cambiar el texto.

### `08e73be` · La foto reserva su hueco

Es la candidata a LCP —`eager`, `fetchPriority="high"`— pero no declaraba
`width`, `height` ni `aspect-ratio`, así que su caja medía cero hasta que
llegaba el archivo.

**Verificado con un A/B aislado:** con los atributos el navegador reserva
**593px**; sin ellos, **0px**. El alto final real es 594px. En `xs`–`md` la foto
va apilada sobre el texto, así que ese salto empujaba toda la presentación.

`height: auto` es imprescindible junto a los atributos: sin él, el alto pintado
sería el literal 1260px.

### `5ee31db` · Minúsculas y unificación del grado

*«Hola, Mi Nombre es»* llevaba mayúsculas que en español van en minúscula, y
*«Hi, My Name is»* igual. Es la primera línea que se lee.

El rotador además nombraba el grado distinto al resto del sitio: decía «Máster»
donde la bio, Estudios, los metadatos y el `schema.org` dicen «Maestría» (7
sitios), y «Master in Project Management» donde el inglés usa «Master's» (3
sitios). Se alineó el rotador, que era el que se desviaba.

### `c3459ef` · Fundido de 800 → 350 ms

El ciclo gasta dos fundidos con el cambio de texto en opacidad cero. A 800 ms el
elemento más visible de la portada estaba en transición 1,6 s de cada 5.
Muestreando la opacidad real cada 50 ms: el rol pasa de ser plenamente legible
un ~68 % del tiempo a un **91 %**.

### `1321139` · Saludo como párrafo y ancho redundante

El saludo era un `div` con tipografía de encabezado. La caja de la bio llevaba
además `width: 95%` sobre `maxWidth: 72ch`: en escritorio no hacía nada y en
móvil solo la dejaba 5 % corta respecto a la fila de chips.

### `314e335` · Las dos llamadas a la acción que faltaban

Un visitante leía toda la presentación y no tenía nada que pulsar. Un botón
sólido lleva a Experiencia y uno con borde abre WhatsApp.

**Defecto que introduje y detecté midiendo:** MUI dibuja el borde del `outlined`
con 50 % de alfa — **2.19:1 en claro y 2.72:1 en oscuro**, por debajo del 3:1
que WCAG 1.4.11 exige al límite de un control. A opacidad plena: 5.18 y 6.81.

### `a706810` · Foto más grande en el móvil

A `maxWidth: 200` el retrato ocupaba el 51 % de una pantalla de 390px. A 270:
75 % a 360px, 69 % a 390px, 65 % a 414px. Por debajo de ~340px manda el
contenedor, así que ahí no cambia nada. Escritorio intacto.

---

## Color, NavBar y Footer

### `d7f78aa` · Las superficies tienen canto propio

Medido en ambos temas: página y tarjeta distan **1.05:1 en claro** y **1.21:1 en
oscuro**. Nada las separaba salvo la sombra de elevación, así que con sombras
suprimidas o contraste forzado la estructura desaparecía.

El token `bordeSuperficie` lo hace explícito sin tocar los fondos: 1.78:1 sobre
la tarjeta clara, 2.56:1 sobre la oscura. Deliberadamente **por debajo de 3:1**:
una tarjeta es estructura, no un control, y un gris más fuerte la convertiría en
un marco pesado.

### `5338df8` · El cajón por encima de la barra

La barra usaba `zIndex: drawer + 1`, que es el patrón de un cajón **permanente**
bajo una barra completa. Este es temporal y con backdrop, así que ese valor
colocaba la barra sobre sus 65px superiores y enterraba el título y el aspa del
propio cajón.

Verificado con `elementFromPoint`: en las coordenadas del botón de cerrar
respondía **la cabecera**; ahora responde el cajón. Sin regresión: con 600px de
scroll y siete tarjetas debajo, la barra sigue fijada y recibiendo clics.

### `6b5a145` · Los botones anuncian su estado

Llevaban etiqueta fija —«Cambiar tema», «Cambiar idioma»—, así que quien usa
lector de pantalla no sabía en qué tema ni en qué idioma estaba. Ahora nombran
la acción concreta, lo que revela el estado de paso: «Cambiar a modo claro» solo
aparece con el tema oscuro activo. Se sustituyeron las claves genéricas en vez
de añadir nuevas, para no dejar nada muerto detrás.

### `e81c350` · `tel:` sin espacios

El `href` era `tel:+57 301 789 3883`. RFC 3966 no admite espacios. El texto
visible y el nombre accesible los conservan.

### `0d71af9` · El cajón llega hasta `lg`

Las pestañas sustituían al cajón en `sm`, pero las cinco suman **533px** y
`MuiTabs` recorta en silencio lo que no cabe, sin flechas ni aviso:

| Ancho | Visibles | Recortadas |
|---|---|---|
| ≥1000px | 5/5 | — |
| 900px | 4/5 | Proyectos |
| 700px | 3/5 | Herramientas, Proyectos |

En una tablet en vertical, dos de las cinco rutas eran inalcanzables con ratón o
dedo. Ahora las pestañas solo entran a partir de `lg`, donde caben las cinco.

> Comprobado a 1180 px el 22 de diciembre. Falta en un teléfono real: ver
> PENDIENTES.md.

---

## Lo que se midió y salió limpio

- **Contraste de texto:** 476 nodos en 5 páginas × 2 temas, **cero fallos**.
  Mínimo 4.54:1 en claro y 5.86:1 en oscuro.
- **Contraste no textual (WCAG 1.4.11):** 38 elementos, cero fallos.
- **Foco de teclado:** visible mediante el *ripple* pulsante de MUI, 4.61:1.
  La medida del 21 de diciembre dio menos de 3:1, corregido en #54.
- **Cajón móvil:** cierra con Escape, bloquea el scroll del `body`, pone
  `aria-hidden` al fondo y devuelve el foco.
- **Enlaces externos:** los cinco con `rel="noopener noreferrer"`.
- **Reserva del pie:** `padding-bottom` del `main` = 48px = altura real. Exacto.
- **Paridad de locales:** 324 rutas de clave en cada archivo, cero huérfanas.
- **Encabezados** de Experiencia, Estudios, Herramientas y Proyectos: un `h1`
  por página y después `h2` y `h3`, sin saltos.
- **Imágenes** de esas cuatro páginas: todas con `alt` y `loading="lazy"`. No
  llevan `width` ni `height`. En teléfono cada contenedor tiene alto propio;
  desde 600 px no lo tenía y la tarjeta crecía al llegar el logo: corregido en
  #73.

### Descartado por Willy

- **Redondear las esquinas de la foto de la portada.** A 12 px no se nota y a
  16–20 px empieza a parecer un avatar.

### Tres falsos positivos descartados

Vale la pena dejarlos escritos para no volver a «arreglarlos»:

1. **Pista de la barra de nivel a 1.1:1.** Su extensión la marca el *borde*
   (4.54 claro / 3.04 oscuro), no el relleno. Cumple.
2. **Foco invisible.** `focus()` por JS no activa la lógica de MUI. Con
   tabulación real el indicador está.
3. **Escape no cerraba el cajón.** Los `KeyboardEvent` fabricados no llegan al
   nodo del modal. Con tecla real sí cierra.
