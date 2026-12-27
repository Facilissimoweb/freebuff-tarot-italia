import { Link } from 'react-router'
import { useState } from 'react'

const COOKIE_NAME = 'tarotitalia_cookie_consent'
const MAX_AGE_SECONDS = 24 * 60 * 60

function getCookie(name: string): string | null {
  const entry = document.cookie.split('; ').find((c) => c.startsWith(name + '='))
  return entry ? decodeURIComponent(entry.slice(name.length + 1)) : null
}

export function CookieBanner() {
  const [visible, setVisible] = useState(() => !getCookie(COOKIE_NAME))

  if (!visible) return null

  const acknowledge = () => {
    document.cookie = `${COOKIE_NAME}=1; max-age=${MAX_AGE_SECONDS}; path=/; SameSite=Lax`
    setVisible(false)
  }

  return (
    <div
      role="dialog"
      aria-label="Informativa cookie"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-surface/95 backdrop-blur"
    >
      <div className="container-page flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">
        <p className="max-w-2xl text-sm text-muted">
          Questo sito utilizza solo cookie tecnici necessari al funzionamento. Non vengono installati cookie di profilazione o analisi. Maggiori dettagli nell&apos;
          <Link to="/privacy" className="link-underline text-ink">
            informativa privacy
          </Link>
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