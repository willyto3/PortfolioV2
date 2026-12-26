import { useLocation } from 'react-router-dom'

import { normalizePath } from '../router/normalizePath'

// La ruta actual tal como la escriben nav.items y seo. Para comparar rutas se
// usa este hook y no useLocation().
export const useCurrentPath = () => normalizePath(useLocation().pathname)
