// El router abre igual /experiencia, /experiencia/ y /Experiencia, pero quien
// compara la ruta con las del menu solo reconocia la primera: las otras salian
// con el titulo de la 404 y sin los botones Anterior y Siguiente.
export const normalizePath = pathname => pathname.toLowerCase().replace(/\/+$/, '') || '/'
