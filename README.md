# Hoja de vida de Willy Corzo

Mi hoja de vida como página web: experiencia en medición y transferencia de custodia de
hidrocarburos, estudios, herramientas y proyectos. En español e inglés, con tema claro y oscuro.

**[www.willycorzo.com](https://www.willycorzo.com/)**

[![Portada del sitio, con la foto, el cargo y la presentación de Willy Corzo](docs/portada.webp)](https://www.willycorzo.com/)

## Con qué está hecha

React 19, MUI 9, React Router 7, Zustand 5 y Vite 8. Es un sitio estático publicado en Render.

## Cómo arrancarla

Necesita Node.js 22.13 o posterior.

```bash
npm ci
npm run dev
```

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Versión de producción, en `dist/` |
| `npm run preview` | Sirve la versión de producción en local |
| `npm run lint` | ESLint sobre `src/` y `tests/` |
| `npm test` | Pruebas de los textos, los metadatos y la carga de páginas |

## Dónde está cada cosa

- `src/locales/`: todos los textos, en español e inglés.
- `src/scenes/`: una carpeta por página.
- `public/`: foto, logos y fuentes.
- [`GUIA-DEL-REPO.md`](GUIA-DEL-REPO.md): arquitectura y reglas de trabajo.
- [`PENDIENTES.md`](PENDIENTES.md), [`COMPLETADOS.md`](COMPLETADOS.md) y
  [`docs/decisiones.md`](docs/decisiones.md): qué falta, qué se hizo y por qué.
