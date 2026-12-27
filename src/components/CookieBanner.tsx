import { useEffect, useState } from 'react'

const COOKIE_NAME = 'tarotitalia_cookie_consent'
const MAX_AGE_SECONDS = 24 * 60 * 60

function getCookie(name: string): string | null {
  const match = document.cookie.match(new RegExp('(?:^|; )' + name.replace(/([.$?*|{}()[\]\\/+^])/g, '\\$1') + '=([^;]*)'))
  return match ? decodeURIComponent(match[1]) : null
}

function setCookie(name: string, value: string, maxAge: number) {
  document.cookie = `${name}=${encodeURIComponent(value)}; max-age=${maxAge}; path=/; SameSite=Lax`
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!getCookie(COOKIE_NAME)) setVisible(true)
  }, [])

  const acknowledge = () => {
    setCookie(COOKIE_NAME, '1', MAX_AGE_SECONDS)
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Informativa cookie"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-surface/95 backdrop-blur"
    >
      <div className="container-page flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">
        <p className="max-w-2xl text-sm text-muted">
          Questo sito utilizza solo cookie tecnici necessari al funzionamento. Non vengono installati cookie di profilazione o analisi. Maggiori dettagli nell&apos;
          <a href="/privacy" className="link-underline text-ink">
            informativa privacy
          </a>
          .
        </p>
        <button
          type="button"
          onClick={acknowledge}
          className="inline-flex h-10 shrink-0 items-center rounded-full bg-ink px-4 text-sm font-medium text-paper transition-colors hover:bg-ink-2"
        >
          Ho capito
        </button>
      </div>
    </div>
  )
}