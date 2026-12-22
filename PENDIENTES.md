# Pendientes

Lo que está en curso, lo que falla según una medida y lo que falta comprobar.
Las ideas y lo que no urge están en [MEJORAS-FUTURAS.md](MEJORAS-FUTURAS.md); lo
cerrado, en [COMPLETADOS.md](COMPLETADOS.md).

**Decisión pendiente** significa que no se toca hasta que Willy decida. Las
medidas sin fecha son del 21 de diciembre de 2026, en el sitio publicado.

---

## En curso

- [ ] **Portada, Experiencia y Herramientas** ([#52](https://github.com/willyto3/PortfolioV2/pull/52)).
      Cargo fijo en la portada, texto de Experiencia a 16 px y Herramientas sin
      barras de nivel, con Python y Power BI primero. Incluye el cargo en
      Intertek y las horas de Uninorte. Espera la aprobación de Willy.

## En espera

- [ ] **TypeScript 7** ([#46](https://github.com/willyto3/PortfolioV2/pull/46)).
      No unir todavía: falla el lint, porque `typescript-eslint` solo admite
      versiones anteriores a la 6.1. Se retoma cuando admita la 7.

---

## Accesibilidad

- [ ] **Anillo de foco de 2 px en todos los botones.** Al navegar con teclado
      solo aparece una mancha tenue, de 1,67:1 a 2,15:1, y hacen falta 3:1. Hoy
      solo ES y EN tienen anillo. Va en `theme.js`, en `MuiButtonBase`.
- [ ] **Nombre para el menú del teléfono.** Se abre como un diálogo sin nombre
      para el lector de pantalla. Comprobado el 22 de diciembre. Va en
      `NavBar.jsx`.
- [ ] **Color de WhatsApp al pasar el puntero.** El verde queda en 1,59:1 en el
      tema claro. Va en `Footer.jsx`.
- [ ] **Zonas táctiles de 44 px** · **decisión pendiente**. Los botones de la
      barra y los iconos del pie miden 40 × 40, y «Ver proyecto», 31 de alto.
      Cumplen WCAG 2.5.8 AA (24 × 24), pero no los 44 × 44 que recomiendan Apple
      y el nivel AAA. Subirlos cambia la altura de la barra.

## Portada

- [ ] **Botones en la primera pantalla.** A 500 × 900 empiezan en 909 px y lo
      visible termina en 856. A 1366 × 650, en inglés, el pie los corta. Se
      arregla con una foto más pequeña, en `home/index.jsx`, y según lo que se
      decida del pie.
- [ ] **Pie fijo** · **decisión pendiente**. Barra y pie ocupan 112 px
      permanentes, casi un tercio de un teléfono en horizontal. Propuesta:
      dejarlo fijo en computador y al final de la página en el teléfono.

## Estudios, Herramientas y Proyectos

- [ ] **Título visible.** El título de estas tres páginas solo lo oye un lector
      de pantalla. En computador, además, los de sección van girados 90° y a
      24 px, más pequeños que los de las tarjetas (32 px). Va en `Secciones.jsx`.
- [ ] **Ancho sin usar** · **decisión pendiente**. `Secciones.jsx` fija 10 de 12
      columnas, así que las secciones ocupan el 83 % del ancho: a 500 px quedan
      40 libres por lado. Comprobado el 22 de diciembre.

## Barra

- [ ] **Fuente de ES y EN.** Se ven con la fuente del navegador, no con Fira
      Sans. Va en `NavBar.jsx`.

---

## Para recuperar las URLs propias

El sitio volvió al router de hash en `fd8262d` porque las rutas reales servían
404 en producción. Mientras siga así, un buscador solo puede mostrar la portada.
Recuperarlas exige estos pasos **en orden**:

- [ ] **1. Crear la regla en Render.** Redirects/Rewrites → Source `/*`,
      Destination `/index.html`, Action **Rewrite**. Un `render.yaml` no sirve:
      su clave `routes:` solo aplica a servicios vinculados a un Blueprint, y
      este sitio se creó a mano.
- [ ] **2. Comprobar que la regla funciona** pidiendo `/experiencia` en
      producción: debe devolver 200, no 404. No vale hacerlo con `vite preview`,
      que da 200 aunque la regla no exista.
- [ ] **3. Volver a `createBrowserRouter`**, devolver las cuatro rutas al
      `sitemap.xml` con su test, y restaurar el canonical por ruta en
      `useMetadatosRuta`.
- [ ] **4. Reponer en `index.html`** el puente que traduce `/#/ruta` a `/ruta`,
      para los enlaces antiguos que sigan circulando.

---

## Falta comprobar

- [ ] **En un teléfono real,** vertical y horizontal. Hasta ahora se ha visto a
      500 px de ancho o más, que es el mínimo del navegador de pruebas.
- [ ] **Con zoom al 200 %, con un lector de pantalla y con movimiento reducido.**
- [ ] **Axe, Lighthouse y velocidad de carga.**
- [ ] **`willycorzo.com` sin «www».** El 21 de diciembre no abrió desde el
      navegador de pruebas; puede haber sido la conexión.
