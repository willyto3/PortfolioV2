import {create} from 'zustand'
import { persist } from 'zustand/middleware'

import { browserLanguage } from './browserLanguage.js'

// Solo cuenta mientras el visitante no elija tema con el boton: desde ahi manda
// lo guardado. Antes se forzaba 'dark' a todo el mundo, ignorando que el
// sistema operativo ya expresa esta preferencia.
const temaDelSistema = () => {
  if (typeof window === 'undefined' || !window.matchMedia) return 'dark'
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

export const useCVStore = create(
  persist(
    set => ({
      mode: temaDelSistema(),
      // Si el tema lo eligio el visitante o viene del sistema
      modeChosen: false,
      setMode: () =>
        set(state => ({ mode: state.mode === 'dark' ? 'light' : 'dark', modeChosen: true })),
      language: browserLanguage(),
      setLanguage: lang => set({ language: lang }),
    }),
    {
      name: 'cv',
      version: 2,
      // El tema solo se guarda si se eligio. Guardarlo siempre hacia que cambiar
      // de idioma lo dejara fijo, y el sitio ya no seguia el del dispositivo.
      partialize: ({ language, mode, modeChosen }) =>
        modeChosen ? { language, mode, modeChosen } : { language },
      // Obligatoria en cuanto existe version: sin ella zustand tira lo guardado
      // y todo visitante que ya tuviera preferencias pierde tema e idioma.
      // Hasta la v1 se guardaba {mode, language} sin decir si el tema se habia
      // elegido: se respeta como elegido, para no cambiarselo a nadie.
      migrate: estadoPrevio =>
        estadoPrevio?.mode ? { ...estadoPrevio, modeChosen: true } : estadoPrevio,
    }
  )
)
