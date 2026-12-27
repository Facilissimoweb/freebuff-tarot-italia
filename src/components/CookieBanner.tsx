import { useEffect, useState } from 'react'

import { KEYS } from '../lib/storage'

const TWENTY_FOUR_HOURS = 24 * 60 * 60 * 1000

type Consent = { ts: number }

function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(KEYS.cookieConsent)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Consent
    if (!parsed || typeof parsed.ts !== 'number') return null
    return parsed
  } catch {
    return null
  }
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = readConsent()
    const expired = !consent || Date.now() - consent.ts > TWENTY_FOUR_HOURS
    if (expired) setVisible(true)
  }, [])

  const acknowledge = () => {
    try {
      localStorage.setItem(KEYS.cookieConsent, JSON.stringify({ ts: Date.now() } satisfies Consent))
    } catch {
      /* ignore */
    }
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