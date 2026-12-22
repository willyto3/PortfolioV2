# Pendientes

Lo que está en curso, lo que falla según una medida y lo que falta comprobar.
Las ideas y lo que no urge están en [MEJORAS-FUTURAS.md](MEJORAS-FUTURAS.md); lo
cerrado, en [COMPLETADOS.md](COMPLETADOS.md).

**Decisión pendiente** significa que no se toca hasta que Willy decida. Las
medidas sin fecha son del 21 de diciembre de 2026, en el sitio publicado.

---

## En espera

- [ ] **TypeScript 7** ([#46](https://github.com/willyto3/PortfolioV2/pull/46)).
      No unir todavía: falla el lint, porque `typescript-eslint` solo admite
      versiones anteriores a la 6.1. Se retoma cuando admita la 7.

---

## Accesibilidad

- [ ] **Nombre para el menú del teléfono.** Se abre como un diálogo sin nombre
      para el lector de pantalla. Comprobado el 22 de diciembre. Va en
      `NavBar.jsx`.

## Estudios, Herramientas y Proyectos

- [ ] **Ancho sin usar** · **decisión pendiente**. `Secciones.jsx` fija 10 de 12
      columnas, así que las secciones ocupan el 83 % del ancho: a 500 px quedan
      40 libres por lado. Comprobado el 22 de diciembre.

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
