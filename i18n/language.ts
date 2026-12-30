export const LANGUAGES = ['fr', 'en'] as const
export type Language = (typeof LANGUAGES)[number]

export const DEFAULT_LANGUAGE: Language = 'fr'
export const LANGUAGE_STORAGE_KEY = 'language'
export const LANGUAGE_PENDING_ATTRIBUTE = 'data-language-pending'

export const isLanguage = (value: unknown): value is Language =>
  LANGUAGES.includes(value as Language)

// Exécuté dans <head> avant le premier affichage. Si une autre langue que le
// français est sauvegardée, la page est masquée jusqu'à ce que React l'affiche
// dans cette langue : ça évite un flash du contenu français au refresh.
// Le timeout réaffiche la page quoi qu'il arrive si le JS ne se charge pas.
export const languageInitScript = `(function(){try{var l=localStorage.getItem(${JSON.stringify(
  LANGUAGE_STORAGE_KEY,
)});if(${JSON.stringify(LANGUAGES)}.indexOf(l)>-1&&l!==${JSON.stringify(
  DEFAULT_LANGUAGE,
)}){var d=document.documentElement;d.lang=l;d.setAttribute(${JSON.stringify(
  LANGUAGE_PENDING_ATTRIBUTE,
)},"");setTimeout(function(){d.removeAttribute(${JSON.stringify(
  LANGUAGE_PENDING_ATTRIBUTE,
)})},3000)}}catch(e){}})()`
