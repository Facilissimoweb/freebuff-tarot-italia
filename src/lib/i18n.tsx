import { createContext, useCallback, useContext, useEffect, type ReactNode } from 'react'

import * as IT from '../data'
import * as EN from '../data.en'
import { KEYS, useStored } from './storage'

export type Lang = 'it' | 'en'

/** All texts of the site in the current language. */
type Content = typeof IT | typeof EN

type LangValue = { lang: Lang; setLang: (lang: Lang) => void; content: Content }

const LangContext = createContext<LangValue>({ lang: 'it', setLang: () => {}, content: IT })

const CONTENT: Record<Lang, Content> = { it: IT, en: EN }

/** Keeps the chosen language in this browser and updates <html lang>. */
export function LangProvider({ children }: { children: ReactNode }) {
  const [stored, setStored] = useStored<Lang>(KEYS.lang, 'it')
  const lang: Lang = stored === 'en' ? 'en' : 'it'
  const setLang = useCallback((next: Lang) => setStored(next), [setStored])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return <LangContext.Provider value={{ lang, setLang, content: CONTENT[lang] }}>{children}</LangContext.Provider>
}

/** Current language and the function to change it. */
export function useLang() {
  const { lang, setLang } = useContext(LangContext)
  return { lang, setLang }
}

/** All site texts in the current language. */
export function useContent() {
  return useContext(LangContext).content
}
