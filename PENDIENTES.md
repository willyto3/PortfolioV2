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

## Estudios, Herramientas y Proyectos

- [ ] **Ancho sin usar** · **decisión pendiente**. `Secciones.jsx` fija 10 de 12
      columnas, así que las secciones ocupan el 83 % del ancho: a 500 px quedan
      40 libres por lado. Comprobado el 22 de diciembre.

---

## De la revisión del 24 de diciembre

Una revisión de la página y su código encontró estos fallos menores. Los medios
se corrigieron en #70 y los de foco y lista del menú, en #68.

### Textos

- [ ] **Desarrollador Web Full Stack** · **decisión pendiente**. La página ya no
      lo dice, pero `index.html` sí, en palabras clave, `schema.org` y el texto
      sin JavaScript. Tampoco nombra ahí Python, metrología ni API MPMS.
- [ ] **Nombre de la maestría** · **decisión pendiente**. «Project Management» en
      Estudios y «Gerencia de Proyectos» en la portada y los buscadores. El título
      del SENA también varía: «Tecnológica» y «técnica». Va el del diploma.

### Código y documentos

- [ ] **Cambiar de idioma también fija el tema.** `store.js` guarda todo el
      estado, y el sitio deja de seguir el tema del dispositivo.
- [ ] **La guía promete una vista previa por página al compartir.** Lo que va tras
      `#` no llega a quien la genera: siempre sale la de la portada.
- [ ] **Las pruebas no detectan que `index.html` se separe de los textos,** y la
      portada sigue sin límite de longitud.
- [ ] **Guía y comentarios desactualizados:** el ejemplo de `Secciones` va sin
      `titulo`, y `theme.js` habla de una placa y de unos `.jpg` que ya no se usan.
- [ ] **Actualizar `semver`,** que solo se usa en desarrollo.
- [ ] **README.** Qué es el sitio, enlace, captura y cómo arrancarlo.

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

## Dirección sin «www»

- [ ] **`willycorzo.com` no abre.** Comprobado el 24 de diciembre desde un
      servidor de GitHub: el dominio no tiene registro A, y `www` sí. Paso de
      Willy en el DNS del dominio: registro `A`, nombre `@`, valor
      `216.24.57.1`, que es el que pide la documentación de Render para la raíz.
      Luego, **Verify** en Render → Settings → Custom Domains, que ya redirige
      la raíz a `www`.

---

## Falta comprobar

- [ ] **En un teléfono real,** vertical y horizontal. El 24 de diciembre se probó
      simulado a 320, 390 y 844 px de ancho, sin nada cortado.
- [ ] **Con un lector de pantalla real** (NVDA, VoiceOver o TalkBack). Hasta
      ahora solo se ha revisado con Axe y con el árbol que recibe el lector.
