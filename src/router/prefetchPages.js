// Descarga las paginas partidas cuando la actual ya cargo y el navegador esta
// libre, para que al pasar de una a otra no haya que esperar a la red. Pesan de
// 1 a 9 kB cada una.
//
// Un fallo aqui no se avisa ni recarga: si la pagina hace falta, la pide de
// nuevo cargarPagina, que si lo trata.
export const prefetchPages = importers => {
  // Quien pide ahorrar datos descarga solo lo que abre
  if (navigator.connection?.saveData) return

  const download = () => importers.forEach(importPage => importPage().catch(() => {}))
  // Safari no tiene requestIdleCallback
  const whenIdle = () =>
    window.requestIdleCallback ? window.requestIdleCallback(download) : setTimeout(download, 2000)

  if (document.readyState === 'complete') whenIdle()
  else window.addEventListener('load', whenIdle, { once: true })
}
