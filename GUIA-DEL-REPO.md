# Guía del repo — Hoja de vida (PortfolioV2)

Lo propio de este repo: ramas, commits, comandos y arquitectura. El trabajo abierto está en
[`PENDIENTES.md`](./PENDIENTES.md), las ideas en [`MEJORAS-FUTURAS.md`](./MEJORAS-FUTURAS.md), lo
cerrado en [`COMPLETADOS.md`](./COMPLETADOS.md) y las decisiones de código en
[`docs/decisiones.md`](./docs/decisiones.md).

## Trabajo entre las dos cuentas

Willy trabaja la hoja de vida y esta página desde dos cuentas, `[personal]` y `[team]`, cada una con su
proyecto. Desde el 28 de diciembre de 2026, la cuenta `[team]` lleva este repo y la `[personal]` no lo
toca. Las conversaciones de una no se ven en la otra: lo que deban saber las dos queda en este repo o en
la carpeta de Drive.

- **Dónde va cada cosa:** en este repo, el código, sus reglas y las decisiones de código. En la
  carpeta «Hoja de vida» de Drive, dentro de «01 Personal», el CV maestro, los documentos, las notas y
  las decisiones sobre el contenido de la hoja de vida. Las dos cuentas usan esa misma carpeta, en el
  Context de su proyecto.
- **Al empezar:** leer esta guía, `docs/decisiones.md` y las decisiones de la carpeta de Drive, y
  revisar `main` al día y los issues y pull requests abiertos: no basta con lo que recuerde el chat.
  Si la carpeta no está disponible, decirlo antes de tocar datos de la hoja de vida.
- **Listas:** cada punto está en una sola. En `PENDIENTES.md`, lo que está en curso, lo que
  falla y lo que falta comprobar; en `MEJORAS-FUTURAS.md`, las ideas que no urgen; en
  `COMPLETADOS.md`, lo cerrado. Lo pendiente sobre el contenido del CV va en la carpeta de Drive.
- **Tareas:** antes de empezar un punto, abrir un issue, para no repetir trabajo. El título empieza por
  `[team]`: las dos cuentas usan el mismo usuario de GitHub, así que la marca dice cuál lo trabaja. El
  issue lleva solo el título y el enlace a la lista, sin copiar el detalle, y lo cierra el pull
  request.
- **Punto tomado:** un issue o pull request abierto quiere decir que ese punto ya se está trabajando en
  otra conversación. No se empieza de nuevo.
- **Cambios:** en una rama corta desde `main` y con pull request, que se une solo con el visto bueno de
  Willy. Nadie hace push directo a `main`: ese push publica el sitio.
- **Al terminar:** en el mismo pull request, pasar el punto de su lista a `COMPLETADOS.md` y anotar las
  decisiones que la otra cuenta deba conocer: las de código, en `docs/decisiones.md`; las de
  contenido, en la carpeta de Drive.

## Datos de la hoja de vida

- Los textos que muestra el sitio están en `src/locales/es.js` y `src/locales/en.js`; los datos
  para buscadores, además, en el `schema.org` de `index.html`. Un dato que cambia se actualiza en
  todos los sitios donde aparece.
- El cargo también está escrito en `public/compartir.jpg`, la imagen que sale al compartir el
  enlace (1200 × 630). Si cambia el cargo o la foto, hay que rehacerla.
- La fuente de los datos es el CV maestro de Willy, en «Hoja de vida» > «CV maestro», en Drive. Esa es la
  copia que se actualiza, y no se copia a este repo.
- No inventar ni cambiar cargos, fechas, empresas, estudios, logros, cifras ni niveles sin el visto
  bueno de Willy. Si falta un dato o dos fuentes no coinciden, se pregunta.
- El repo es público: no subir documentos personales, certificados, datos de contacto de terceros,
  información de clientes, claves ni el enlace de la carpeta de Drive.

## Ramas y commits

- `main` es producción: Render publica el sitio con cada push. Los cambios van en una rama corta
  (`feat/`, `fix/`, `docs/`) y se unen a `main` desde el pull request en GitHub cuando Willy lo
  aprueba. GitHub no lo exige: `main` no lleva protección, por decisión de Willy, así que la regla se
  cuida a mano.
- Cada pull request entra a `main` como un solo commit («Squash and merge»). El mensaje se escribe a
  mano, con las reglas del punto siguiente: el que propone GitHub junta los de la rama, con sus
  trailers.
- Commits en español, `tipo(alcance): mensaje`. Autor: Willy Corzo. **Sin trailers de atribución**
  (ni coautores ni enlaces a sesiones) ni menciones al asistente en código, docs o nombres de rama.
  El historial anterior se deja como está.
- En cada clon nuevo: `git config core.hooksPath .githooks` (el hook `commit-msg` quita esos
  trailers).
- La guía versionada es este archivo. Las guías locales de cada PC no se versionan: se excluyen
  con `.git/info/exclude`.

## Commands

```bash
npm run dev       # Start Vite dev server
npm run build     # Production build
npm run preview   # Preview production build
npm run lint      # ESLint over src/ and tests/
npm test          # node --test: data invariants (locale parity, assets, sitemap, index.html), page loading and saved preferences
```

CI runs lint, tests and build on every pull request.

> Vite's dev server has been seen serving a stale module after several edits
> to the same file in quick succession. If the browser disagrees with what is
> on disk, restart the dev server (deleting `node_modules/.vite`) before
> suspecting the code.

## Architecture

**Stack:** React 19, MUI v9, React Router v7 (hash), Zustand v5, Vite 8.

**Entry flow:** `main.jsx` → `RouterProvider` → `LayoutPublic` (wraps every page with NavBar + Footer + MUI ThemeProvider + a `Suspense` boundary) → page-level scene component via `<Outlet>`.

Home and `LayoutPublic` ship in the initial bundle; the other four scenes are `React.lazy` chunks, downloaded in advance by `router/prefetchPages.js` once the browser is idle. Note the win is modest — the page chunks are 1–9 kB each because the content lives in the shared locales chunk (~129 kB), and MUI dominates the rest.

### Key directories

- `src/scenes/` — One folder per page (`home`, `experiencia`, `estudios`, `herramientas`, `proyectos`, `error404`, `errorPagina`). Each has an `index.jsx` plus its card sub-components.
- `src/components/` — Shared components:
  - `NavBar.jsx`, `Footer.jsx`
  - `StableHeight.jsx` — a text block as tall as its tallest language, so the centered home page does not move when the language changes.
  - `BulletList.jsx` — the dotted lists inside cards.
  - `PrintHeader.jsx` — name and contact line, on paper only.
  - `Secciones.jsx` — the layout behind Estudios, Herramientas and Proyectos (see below). Also owns the `<h1>` of those three pages.
- `src/hooks/useCurrentPath.js` — the current route as `nav.items` and `seo` write it. Compare routes with this hook, never with `useLocation()`: the router also opens `/experiencia/` and `/Experiencia`.
- `src/hooks/useMetadatosRuta.js` — per-route document head (title, description, canonical, `og:*`, `robots`) plus `<html lang>`.
- `src/hooks/usePrinting.js` — true while the browser prints; `LayoutPublic` uses it to force the light theme on paper.
- `src/layout/LayoutPublic.jsx` — Theme provider setup, global layout.
- `src/router/index.jsx` — `createHashRouter` with `LayoutPublic` as parent and scenes as children; the four non-home scenes are `React.lazy`.
- `src/store/store.js` — Zustand store with `persist`; manages `mode` (dark/light) and `language` (`es`/`en`), saved to localStorage under key `'cv'`. `mode` is saved only once the visitor presses the theme button (`modeChosen`); until then every visit follows the device. `language` starts as the browser's (`browserLanguage.js`), except for search engines, which always get Spanish. Note `setMode` is a toggle and ignores any argument.
- `src/theme.js` — MUI theme factory. Primary color is the CV's blue (`#1F4E79` in light mode, `#8AB8E6` in dark mode). Exports `themeSettings(mode)` used in `LayoutPublic` with `useMemo`.
- `src/locales/` — i18n source of truth (see below).
- `public/` — Static assets, referenced by bare filename from the locales (e.g. `imagen: 'excel.webp'`). Profile photo is `WillyNegro.webp`. Logos are WebP, at most 480 × 336 px (three times the largest box they are shown in); two stay in PNG because WebP was heavier. `public/fuentes/` holds Fira Sans (300, 400, 700, Latin only, OFL): no request goes to Google Fonts.

### Theme system

`LayoutPublic` reads `mode` from Zustand, calls `themeSettings(mode)`, and wraps the app in MUI `ThemeProvider`. Access palette tokens in components via `useTheme()`:

```js
const theme = useTheme()
theme.palette.neutral.light   // background color
theme.palette.neutral.dark    // text color
theme.palette.primary.main    // blue accent
```

Main text is `body1` (the `Typography` default) with no `fontSize` of its own: 16 px, growing to 18 on screens wider than 1536 px. Card borders come from `MuiCard` in `theme.js`; there are no shadows on cards.

Cards sit on `background.paper`, which is `#1F2937` in dark mode. MUI's elevation overlay is turned off in `theme.js`, so that is the color on screen. Any asset that is essentially black or essentially white will disappear in one of the two themes. Three patterns exist for this:

- **A light plate** — `palette.placaLogo` (`#FFFFFF` in both modes). No card uses it unconditionally any more; it remains the fallback for an Experiencia logo that has no dark variant. Because it equals `background.paper` in light mode it is invisible there, so it only changes the dark theme. It fixes both failure modes at once: dark ink becomes legible, and an asset with a baked-in white background stops reading as a glaring box. Every logo in `public/` now has a dark variant or works on both themes, so no card shows the plate today.
- **Light/dark variants** (`X.W` in colour, `X.B` in white ink): Estudios uses `fondo`/`fondoOscuro` and Herramientas `imagen`/`imagenOscura`, both with no plate; Experiencia uses `imageLight`/`imageDark`, picked by `pickByTheme` in `CardExperiencia.jsx`. That helper returns `{ src, necesitaPlaca }`; `necesitaPlaca` is true only when the entry has no dark variant and we are falling back to its light asset, which is the one case that needs the plate; there the plate hugs the logo instead of filling the column. **Never plate a `.B` asset** — those are white ink and vanish on white.
- **A mid-tone that survives both**, as `public/github.svg` does.

Measured on the dark card before the plate: React and JavaScript sat at 1.43:1, Universidad Isabel I at 2.14:1, while the opaque-white assets hit 11–13.5:1. To re-measure after changing an asset, draw it to a canvas and average the relative luminance of pixels with alpha > 128.

### Content and i18n

**All display text lives in `src/locales/{es,en}.js`.** No component should contain a literal string that reaches the screen — that includes `aria-label`, `title` and `alt`. In components:

```js
import { useT } from '../../locales/useT'
const t = useT()
// t.home.roles, t.nav.items, etc.
```

Top-level keys: `nav`, `seo`, `home`, `experienciaUI`, `experiencia`, `estudiosUI`, `herramientasUI`, `proyectosUI`, `estudios`, `proyectos`, `error404`, `errorPagina`, `contacto`, `footer`.

`seo` is keyed by route path (`'/'`, `'/experiencia'`, …) and holds the `titulo`/`descripcion` that `useMetadatosRuta` writes into the document head. Keep `titulo` under 60 characters and `descripcion` under 160, or search results truncate them.

The `*UI` keys hold labels and headings; the matching plain key holds the data rows. Note that the tools data currently lives under `estudios.herramientas.items` rather than at the top level — a leftover, not a convention to copy.

The language switch is text (`ES | EN`), not flags: `nav.idiomas` lists each language named in its own tongue and is identical in both files. The active one is marked with `aria-pressed`.

**The two locale files must stay structurally identical.** A key present in one and missing in the other crashes the page that reads it as soon as the user switches language. Both files currently expose 483 key paths.

To add another language: create `locales/xx.js` with the same structure, import it in `locales/index.js`, add it to the `locales` object, and list its code in `SUPPORTED_LANGUAGES` (`store/browserLanguage.js`). The active language is stored in Zustand (`language`) and toggled via `setLanguage(code)`.

### The `Secciones` component

Estudios, Herramientas and Proyectos are all the same layout: a list of sections, each with a title over an accent rule and a grid of cards. That layout lives once in `components/Secciones.jsx`; the pages supply only data.

```jsx
<Secciones
  titulo={t.proyectosUI.titulo}                    // the page's <h1>
  grupos={agruparPorCategoria(t.proyectos.items)}  // [{ titulo, items }]
  Tarjeta={CardProyecto}                           // receives {...item}
  getKey={proyecto => proyecto.nombre}
  anchoTarjeta={{ xs: 12, md: 6 }}                 // optional; defaults to lg: 6
/>
```

A group may bring its own `Tarjeta`, `getKey` and `anchoTarjeta`, as the languages one in Estudios does.

`agruparPorCategoria` (exported from the same module) groups by an item's `categoria` field, preserving order. Estudios does not use it — it splits by `tipo` and adds the languages by hand.

Proyectos deliberately wraps at `md` while the other two wrap at `lg`, which is why the card width is a prop rather than a constant.

### Routing

Hash router — routes live under `/#/…`, so no server configuration is needed. Routes: `/`, `/experiencia`, `/estudios`, `/herramientas`, `/proyectos`, and a wildcard `*` for 404. Deploys to Render as a static site at domain root, no `base` path needed in Vite.

> **It was a browser router for a while and that broke production.** Real paths
> need a rewrite rule on the host — in Render: Redirects/Rewrites → Source `/*`,
> Destination `/index.html`, Action `Rewrite` — and it was never created, so
> every path except `/` served a bare Render 404 on reload or direct entry.
> Reverted in `fd8262d`. `vite preview` hides this: it has an SPA fallback that
> Render does not, so the same URL is 200 locally and 404 in production.
>
> To go back to real paths, in this order: create the Render rule, switch to
> `createBrowserRouter`, restore the four routes in `sitemap.xml` and the
> per-route canonical in `useMetadatosRuta`, and re-add the `/#/ruta` bridge in
> `index.html`. A `render.yaml` would *not* cover the rule: its `routes:` key
> only applies to services linked to a Blueprint, and this site was created
> manually in the dashboard.

Per-route `<title>`, `<meta name="description">` and `og:*` are still set at runtime by `hooks/useMetadatosRuta.js`, reading from the `seo` key of the active locale, and that hook also keeps `<html lang>` in sync with the language toggle. Under hash routing the `canonical` always points at the root, since `/#/experiencia` is not a separate address for a crawler, and link previews behave the same way: what comes after `#` never reaches the service that builds them, so sharing any page shows the home page card, even though the link opens the right page. That card is the static head of `index.html`, and `tests/locales.test.js` checks that it matches `seo['/']`. **A new route needs an entry in `seo` in both locale files**, or it will inherit a 404's `noindex`.

`Error404` is only the wildcard route. `ErrorPagina` is the `errorElement`, twice: on a pathless route inside `LayoutPublic`, so a page that fails to load or to render keeps the NavBar, Footer and theme; and on the root, for a failure in the layout itself.

The four lazy pages go through `router/cargarPagina.js`. When a chunk does not arrive it reloads once if the server answers (a tab left open across a deploy asks for a file that no longer exists), and otherwise throws, so `ErrorPagina` offers «Reintentar». `React.lazy` caches the rejection: only a reload recovers that page. **A new lazy page goes in the `pages` object of `router/index.jsx`, for `prefetchPages`, and must be wrapped in `cargarPagina` too.**

Vite config lives in `vite.config.mjs` (ESM).

### Styling conventions

- Use MUI `sx` prop for all styles (responsive via breakpoint objects: `{ xs: ..., md: ... }`).
  MUI v9 removed system props: `<Box display='flex' mt={2}>` or
  `<Typography fontSize=...>` is silently ignored now (no error, the style just
  disappears). Put them in `sx`. `Typography`'s own `color='primary'` still works.
- Use `clamp()` for fluid font sizes.
- `theme.js` turns off every transition under `prefers-reduced-motion: reduce`.
- What must not reach paper hides itself with `'@media print': { display: 'none' }`.
- No CSS modules or external CSS files (only `index.css` for the `@font-face` rules, root sizing and the print margin).
