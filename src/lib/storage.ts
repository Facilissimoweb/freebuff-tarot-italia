import { useCallback, useEffect, useState } from 'react'

import { LANG_KEY } from './language'

// Everything the site remembers lives in localStorage under these keys.
export const KEYS = {
  lang: LANG_KEY,
  appreciated: 'tarotitalia:salvate',
  worksView: 'tarotitalia:vista',
  enquiryDraft: 'tarotitalia:bozza-richiesta',
  subscribed: 'tarotitalia:iscritto',
} as const

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw == null ? fallback : (JSON.parse(raw) as T)
  } catch {
    return fallback
  }
}

/** useState that persists to localStorage and stays in sync across tabs and hooks. */
export function useStored<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => read(key, fallback))
  useEffect(() => {
    const sync = (e: StorageEvent | CustomEvent) => {
      if (e instanceof StorageEvent && e.key !== key) return
      if (e instanceof CustomEvent && e.detail !== key) return
      setValue(read(key, fallback))
    }
    window.addEventListener('storage', sync)
    window.addEventListener('tarot-storage', sync as EventListener)
    return () => {
      window.removeEventListener('storage', sync)
      window.removeEventListener('tarot-storage', sync as EventListener)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
  const update = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved = typeof next === 'function' ? (next as (p: T) => T)(prev) : next
        try {
          if (resolved === null) localStorage.removeItem(key)
          else localStorage.setItem(key, JSON.stringify(resolved))
        } catch {
          /* storage full or blocked: keep it in memory */
        }
        queueMicrotask(() => window.dispatchEvent(new CustomEvent('tarot-storage', { detail: key })))
        return resolved
      })
    },
    [key],
  )
  return [value, update] as const
}

export function useAppreciated() {
  const [list, setList] = useStored<string[]>(KEYS.appreciated, [])
  const toggle = useCallback((slug: string) => setList((l) => (l.includes(slug) ? l.filter((s) => s !== slug) : [...l, slug])), [setList])
  return { list, has: (slug: string) => list.includes(slug), toggle }
}
