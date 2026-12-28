# Decisiones de código

Lo que ya se decidió sobre el código y sigue vigente, para que todo el que trabaje en el repo parta de
lo mismo. Las decisiones sobre el contenido de la hoja de vida van en la carpeta de Drive; el trabajo
abierto, en [`PENDIENTES.md`](../PENDIENTES.md).

## Cómo anotar una decisión

Una fila por decisión, la más reciente arriba, en el mismo pull request que la aplica. Si una
decisión cambia, se agrega la nueva y en la anterior se escribe «reemplazada por» y la fecha. El
motivo se anota solo si consta; si no, se deja «no consta».

## Vigentes

Salvo las del 21 de diciembre de 2026 y las de «Reglas de Willy», se sacaron del historial y la
fecha es la del commit.

| Fecha | Decisión | Motivo | Referencia |
|---|---|---|---|
| 2026-12-28 | Cada pull request se une a `main` como un solo commit (squash), con el mensaje escrito a mano. Antes se usaba un commit de unión | Cada punto queda en una línea de `main`, se deshace de una vez y los trailers de la rama no llegan a `main`. A cambio, `main` pierde los pasos intermedios | #87 |
| 2026-12-28 | La cuenta `[team]` lleva este repo y la `[personal]` no lo toca. Cada punto va en un issue con `[team]` al inicio del título | No repetir trabajo entre las dos cuentas | #85 |
| 2026-12-27 | La primera visita abre en el idioma del navegador, o en español si no es ninguno de los dos. Los buscadores reciben siempre el español | El robot de Google usa un navegador en inglés: sin la excepción indexaría esa versión en la única dirección del sitio | #79 |
| 2026-12-27 | Las tarjetas se separan de la página solo con el borde: sin sombra, sin franja de color y sin movimiento | Con el movimiento parecían botones, y no abren nada | #79 |
| 2026-12-27 | El texto principal es `body1` en todas las páginas: 16 px, y hasta 18 en pantallas de más de 1536 px | En computador iba de 15 a 20 px según la página | #79 |
| 2026-12-27 | En papel va siempre el tema claro, sin barra ni pie, con una línea de nombre y contacto | Sin esa línea la hoja no dice de quién es | #79 |
| 2026-12-27 | Las secciones de Estudios, Herramientas y Proyectos van a todo el ancho por debajo de `md` (900 px); desde ahí siguen en 10 de 12 columnas | A 500 px quedaban 40 px vacíos por lado | #76 |
| 2026-12-27 | Las páginas se descargan por adelantado cuando el navegador está libre, salvo con ahorro de datos. La foto se precarga solo si se entra por la portada | Sin espera al pasar de una página a otra, y sin descargar la foto donde no se ve | #80 |
| 2026-12-25 | Las rutas se comparan con `useCurrentPath`, no con `useLocation` | El router abre igual `/experiencia/` y `/Experiencia`, y al compararlas tal cual salían como 404 | #73 |
| 2026-12-25 | En oscuro las superficies no llevan la capa clara de MUI: `MuiPaper` va con `backgroundImage: 'none'` | Con ella los contrastes anotados en `theme.js` no eran los reales, y el borde de los chips quedaba en 2,61:1 | #73 |
| 2026-12-25 | La portada reserva el alto del idioma más largo (`StableHeight`), no el ancho de cada chip | Con el ancho reservado había huecos en los chips, y sin reservar el alto la tarjeta se movía 12 px al cambiar de idioma | #73 |
| 2026-12-24 | Al cambiar de página el foco pasa al contenido (`main`), también desde el menú del teléfono | Se quedaba en el enlace pulsado: con «Siguiente», al pie de la página nueva | #68 |
| 2026-12-25 | El tema solo se guarda cuando se elige con el botón | Se guardaba también al cambiar de idioma, y el sitio dejaba de seguir el del dispositivo | #74 |
| 2026-12-24 | Fira Sans se sirve desde `public/fuentes`, no desde Google Fonts | La hoja de Google retrasaba el primer pintado unos 0,7 s en un teléfono con red lenta | #68 |
| 2026-12-23 | El repo se trabaja solo entre las dos cuentas de Willy, `[personal]` y `[team]`. Los commits de las dos van con el autor Willy Corzo. Quién lleva el repo, reemplazada por la de la cuenta `[team]` (#85), 2026-12-28; el autor sigue igual | Así queda cerrado con qué autor se firma | #66 |
| 2026-12-23 | Todo cambio entra a `main` por pull request y se une con el visto bueno de Willy, también los de Dependabot. `main` no lleva protección en GitHub | Un push a `main` publica el sitio. Willy descartó la protección el 22 de diciembre | #66 |
| 2026-12-22 | El cargo de la portada cambia cada 5 s entre seis y se pausa mientras el ratón está encima, sin botón. Con movimiento reducido se queda en el primero | Willy no quiere el botón a la vista. Con teclado y en pantalla táctil no hay forma de pausarlo | #62 |
| 2026-12-22 | El cargo de la portada cambia cada 5 s entre seis, con un botón para pausarlo al final de la línea. Con movimiento reducido se queda en el primero, sin botón. Reemplazada por la del cargo sin botón (#62), 2026-12-22 | Willy lo prefiere así. El botón se alcanza con teclado y con el dedo, que era lo que faltaba | #60 |
| 2026-12-22 | El pie es fijo solo desde `lg` (1200 px); por debajo va al final de la página | Barra y pie fijos ocupaban 112 px, casi un tercio de un teléfono en horizontal | #54 |
| 2026-12-22 | En la portada, por debajo de `md` los botones van antes de la presentación, y la foto tiene un ancho fijo por tramo | Los botones quedaban fuera de la primera pantalla y la foto se recortaba según el idioma | #54 |
| 2026-12-22 | Los botones miden al menos 44 × 44 px y el foco se marca con un anillo de 2 px, los dos desde `theme.js` | Se tocan mejor, y el foco llega a 3:1 en los dos temas | #54 |
| 2026-12-22 | Estudios, Herramientas y Proyectos llevan título visible; los de sección van en horizontal y los de las tarjetas no pasan de 24 px | Los de sección iban girados y eran más pequeños que los de las tarjetas | #54 |
| 2026-12-22 | Herramientas abre con Automatización y Datos, y el nivel se muestra con palabra y años, sin barra | El porcentaje no decía respecto a qué | `feat/portada-experiencia-herramientas` |
| 2026-12-22 | El texto de las tarjetas de Experiencia va a 16 px, con líneas de unos 75 caracteres como máximo y dos columnas desde `md`. Desde el 24 de diciembre, 16 px es también el mínimo en Estudios, Herramientas y Proyectos (#70) | En teléfono medía 13,6 px y en tablet había líneas de más de 150 caracteres | `feat/portada-experiencia-herramientas` |
| 2026-12-22 | El cargo de la portada es fijo. Reemplazada por la del cargo que cambia (#60), 2026-12-22 | Rotaba entre seis roles cada 5 s y no se podía pausar con teclado ni en pantalla táctil | `feat/portada-experiencia-herramientas` |
| 2026-12-21 | Todo cambio entra a `main` por pull request y las aprobaciones las hace Willy, también las de Dependabot; los cambios de Willy no necesitan otra aprobación. Willy activa la protección de `main` en Settings del repo. Reemplazada por la de los cambios sin protección de `main` (#66), 2026-12-23 | Un push a `main` publica el sitio | Willy |
| 2026-12-21 | La información compartida se maneja en una carpeta de Drive; el repo guarda el código, sus reglas y las decisiones de código | Los dos consultan lo mismo y el repo es público | #47 |
| 2026-12-20 | Los commits usan el correo noreply de GitHub, no el personal | El repo es público | Reglas de Willy |
| 2026-12-20 | El portafolio no enlaza repos privados ni muestra datos internos de la empresa | El repo y el sitio son públicos | Reglas de Willy |
| 2026-12-16 | La guía versionada es `GUIA-DEL-REPO.md`; las guías locales de cada PC no se versionan. Commits sin trailers de atribución | No consta | `cec2f40` |
| 2026-12-12 | MUI 9: las props de sistema van dentro de `sx` | MUI 9 las ignora fuera de `sx`, sin dar error | `4e3fc2a` (#36) |
| 2026-12-11 | Dependabot revisa npm y GitHub Actions cada lunes; menores y parches van en un solo PR | No llenar el repo de pull requests | `5f8063d` (#23) |
| 2026-10-14 | El selector de idioma es texto (`ES \| EN`), no banderas | Una bandera nombra un país y no aclaraba si marcaba el idioma actual o el de destino | `438d2e3` (#5) |
| 2026-10-14 | El color de acento es el azul del CV maestro (`#1F4E79`) | Que el sitio y la hoja de vida se vean iguales | `4d81124` (#4) |
| 2026-09-27 | Rutas con hash (`/#/ruta`) | Las rutas reales daban 404 en producción; volver a ellas exige antes una regla en Render | `fd8262d` |
| 2026-09-27 | No se publican datos de contacto de terceros | Privacidad | `COMPLETADOS.md` |

## Por decidir

Nada por ahora.
