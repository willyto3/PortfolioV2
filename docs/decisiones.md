# Decisiones

Lo que ya se decidió y sigue vigente, para que las dos personas que trabajan en el repo partan de lo
mismo. Las tareas abiertas van en los issues y en [`PENDIENTES.md`](../PENDIENTES.md).

## Cómo anotar una decisión

Una fila por decisión, la más reciente arriba, en el mismo pull request que la aplica. Si una
decisión cambia, se agrega la nueva y en la anterior se escribe «reemplazada por» y la fecha. El
motivo se anota solo si consta; si no, se deja «no consta».

## Vigentes

Esta primera lista se sacó del historial; la fecha es la del commit.

| Fecha | Decisión | Motivo | Referencia |
|---|---|---|---|
| 2026-12-16 | La guía versionada es `GUIA-DEL-REPO.md`; las guías locales de cada PC no se versionan. Commits sin trailers de atribución | No consta | `cec2f40` |
| 2026-12-12 | MUI 9: las props de sistema van dentro de `sx` | MUI 9 las ignora fuera de `sx`, sin dar error | `4e3fc2a` (#36) |
| 2026-12-11 | Dependabot revisa npm y GitHub Actions cada lunes; menores y parches van en un solo PR | No llenar el repo de pull requests | `5f8063d` (#23) |
| 2026-10-14 | El selector de idioma es texto (`ES \| EN`), no banderas | Una bandera nombra un país y no aclaraba si marcaba el idioma actual o el de destino | `438d2e3` (#5) |
| 2026-10-14 | El color de acento es el azul del CV maestro (`#1F4E79`) | Que el sitio y la hoja de vida se vean iguales | `4d81124` (#4) |
| 2026-09-27 | Rutas con hash (`/#/ruta`) | Las rutas reales daban 404 en producción; volver a ellas exige antes una regla en Render | `fd8262d` |
| 2026-09-27 | No se publican datos de contacto de terceros | Privacidad | `COMPLETADOS.md` |

## Por decidir

- **Autoría de los commits:** la guía dice «Autor: Willy Corzo». Falta definir con qué autor firma la
  otra persona.
- **CV maestro:** no está en el repo. Falta definir dónde lo consultan los dos.
