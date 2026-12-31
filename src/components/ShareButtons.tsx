import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'

import { cx } from '../lib/cx'
import { useContent } from '../lib/i18n'
import { WhatsAppIcon } from './Bits'

type Network = 'whatsapp' | 'telegram' | 'facebook' | 'pinterest' | 'linkedin'

/** Share links: the address and the title of the page that is open. */
const NETWORKS: { id: Network; name: string; href: (url: string, title: string) => string }[] = [
  { id: 'whatsapp', name: 'WhatsApp', href: (url, title) => `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}` },
  {
    id: 'telegram',
    name: 'Telegram',
    href: (url, title) => `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
  },
  { id: 'facebook', name: 'Facebook', href: (url) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
  {
    id: 'pinterest',
    name: 'Pinterest',
    href: (url, title) => `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&description=${encodeURIComponent(title)}`,
  },
  { id: 'linkedin', name: 'LinkedIn', href: (url) => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
]

/** Glyphs of the networks. WhatsApp reuses the glyph already in the site. */
const GLYPHS: Partial<Record<Network, string>> = {
  telegram:
    'M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z',
  facebook:
    'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z',
  pinterest:
    'M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z',
  linkedin:
    'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
}

function ShareIcon({ id }: { id: Network }) {
  if (id === 'whatsapp') return <WhatsAppIcon className="size-4" />
  return (
    <svg className="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d={GLYPHS[id]} />
    </svg>
  )
}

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
        {NETWORKS.map((n) => (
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
              <ShareIcon id={n.id} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
