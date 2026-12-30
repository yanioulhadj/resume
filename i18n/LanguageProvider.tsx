'use client'

import {
  createContext,
  useContext,
  useLayoutEffect,
  useMemo,
  useSyncExternalStore,
} from 'react'
import {
  DEFAULT_LANGUAGE,
  isLanguage,
  LANGUAGE_PENDING_ATTRIBUTE,
  LANGUAGE_STORAGE_KEY,
  type Language,
} from './language'
import { translations, type Translations } from './translations'

// Langue choisie, sauvegardée dans le localStorage.
// `memoryLanguage` prend le relais si le localStorage est indisponible.
const listeners = new Set<() => void>()
let memoryLanguage: Language | null = null

const readLanguage = (): Language => {
  if (memoryLanguage) return memoryLanguage
  try {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY)
    return isLanguage(stored) ? stored : DEFAULT_LANGUAGE
  } catch {
    return DEFAULT_LANGUAGE
  }
}

const storeLanguage = (language: Language) => {
  memoryLanguage = language
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
  } catch {
    // localStorage indisponible (navigation privée, quota…) : choix gardé en mémoire.
  }
  listeners.forEach((listener) => listener())
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  // Garde les onglets synchronisés quand la langue change dans un autre onglet.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== LANGUAGE_STORAGE_KEY) return
    memoryLanguage = isLanguage(event.newValue) ? event.newValue : DEFAULT_LANGUAGE
    listener()
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

// Le HTML pré-rendu est en français : l'hydratation part du français,
// puis React bascule sur la langue sauvegardée.
const getServerLanguage = () => DEFAULT_LANGUAGE

type LanguageContextValue = {
  language: Language
  setLanguage: (language: Language) => void
  t: Translations
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(subscribe, readLanguage, getServerLanguage)

  useLayoutEffect(() => {
    const root = document.documentElement
    root.lang = language
    // On réaffiche la page (masquée par le script de <head>) seulement une fois
    // qu'elle est rendue dans la langue sauvegardée.
    if (language === readLanguage()) {
      root.removeAttribute(LANGUAGE_PENDING_ATTRIBUTE)
    }
  }, [language])

  const value = useMemo(
    () => ({ language, setLanguage: storeLanguage, t: translations[language] }),
    [language],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage doit être utilisé dans un <LanguageProvider>')
  }
  return context
}
