export type Lang = 'it' | 'en'

/** The language chosen by the visitor, shared by the React site and static pages. */
export const LANG_KEY = 'tarotitalia:lingua'

export function readLang(): Lang {
  try {
    const raw = localStorage.getItem(LANG_KEY)
    if (raw) return raw.replace(/"/g, '') === 'en' ? 'en' : 'it'
  } catch {
    /* storage blocked: stay in Italian */
  }
  return 'it'
}

export function saveLang(lang: Lang) {
  try {
    localStorage.setItem(LANG_KEY, JSON.stringify(lang))
  } catch {
    /* storage blocked */
  }
}
