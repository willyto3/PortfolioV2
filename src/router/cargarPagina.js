// Carga de una pagina partida en su propio archivo, para usar dentro de lazy().
//
// Si el archivo no llega, React guarda el fallo y esa pagina queda rota hasta
// recargar. Hay dos causas y se tratan distinto:
//   - Una pestaña abierta desde antes de una publicacion pide un archivo que ya
//     no existe. El servidor responde, asi que se recarga una vez y listo.
//   - No hay conexion. Recargar dejaria al visitante en la pantalla de error del
//     navegador, asi que se lanza el fallo y ErrorPagina ofrece reintentar.
const MARCA = 'cv-recarga'

// El almacenamiento puede estar bloqueado: sin el no se recarga sola, porque no
// habria forma de saber que ya se intento.
const leer = () => {
  try { return window.sessionStorage.getItem(MARCA) } catch { return 'bloqueado' }
}
const marcar = () => {
  try { window.sessionStorage.setItem(MARCA, '1'); return true } catch { return false }
}
const borrar = () => {
  try { window.sessionStorage.removeItem(MARCA) } catch { /* no hay nada que borrar */ }
}

const hayServidor = async () => {
  try {
    return (await fetch('/', { method: 'HEAD', cache: 'no-store' })).ok
  } catch {
    return false
  }
}

export const cargarPagina = importar => async () => {
  try {
    const modulo = await importar()
    borrar()
    return modulo
  } catch (error) {
    if (leer() || !(await hayServidor()) || !marcar()) throw error
    window.location.reload()
    // No se resuelve nunca: el circulo de carga sigue a la vista hasta que la
    // recarga reemplaza la pagina
    return new Promise(() => {})
  }
}
