import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'

import { cx } from '../lib/cx'
import { useContent } from '../lib/i18n'
import { SHARE_NETWORKS } from '../lib/share'

/**
 * Buttons to share the current page on WhatsApp, Telegram, Facebook,
 * Pinterest and LinkedIn. Without props they share the page open in the
 * browser (home, chi sono, diario...). Articles pass their own title and URL.
 */
export function ShareButtons({
  title,
  url,
  onDark,
  className,
}: {
  title?: string
  url?: string
  onDark?: boolean
  className?: string
}) {
  const { pathname } = useLocation()
  const { SITE, UI } = useContent()
  // useDocumentTitle changes the page title after the page has mounted and
  // after page transitions: watch the <title> so the share text stays right.
  const [pageTitle, setPageTitle] = useState('')
  useEffect(() => {
    const sync = () => setPageTitle(document.title)
    sync()
    const observer = new MutationObserver(sync)
    observer.observe(document.head, { childList: true, subtree: true, characterData: true })
    return () => observer.disconnect()
  }, [])

  const shareUrl = url ?? `${SITE.url}${pathname}`
  const shareTitle = title ?? (pageTitle || SITE.name)

  return (
    <div className={cx('flex flex-wrap items-center gap-x-4 gap-y-2', className)}>
      <p className={cx('text-sm font-medium', onDark ? 'text-white/70' : 'text-muted')}>{UI.shareLabel}</p>
      <ul aria-label={UI.shareLabel} className="flex flex-wrap items-center gap-2">
        {SHARE_NETWORKS.map((n) => (
          <li key={n.id}>
            <a
              href={n.href(shareUrl, shareTitle)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={UI.shareOn(n.name)}
              title={UI.shareOn(n.name)}
              className={cx(
                'inline-flex size-10 items-center justify-center rounded-full border transition-colors duration-[var(--duration-fast)]',
                onDark
                  ? 'border-white/25 text-white hover:border-white hover:bg-white/10'
                  : 'border-line-strong text-ink hover:border-ink hover:bg-mist',
              )}
            >
              <svg className="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d={n.glyph} />
              </svg>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
