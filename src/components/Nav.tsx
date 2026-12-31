import { Menu } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router'

import { cx } from '../lib/cx'
import { useContent, useLang, type Lang } from '../lib/i18n'
import { ButtonLink, IconButton } from './Button'
import { Logo } from './Logo'
import { Drawer } from './Overlay'

/** IT / EN switch: one button that swaps the language of the whole site. */
function LangSwitch({ className }: { className?: string }) {
  const { lang, setLang } = useLang()
  const { UI } = useContent()
  const next: Lang = lang === 'it' ? 'en' : 'it'
  const nextName = next === 'en' ? 'English' : 'Italiano'
  return (
    <button
      type="button"
      aria-label={`${UI.language}: ${nextName}`}
      onClick={() => setLang(next)}
      className={cx(
        'inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-line-strong px-3 text-[13px] font-medium transition-colors duration-[var(--duration-fast)] hover:border-ink',
        className,
      )}
    >
      <span className={lang === 'it' ? 'text-ink' : 'text-muted'}>IT</span>
      <span aria-hidden className="text-faint">/</span>
      <span className={lang === 'en' ? 'text-ink' : 'text-muted'}>EN</span>
    </button>
  )
}

export function Nav() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { SITE, NAV, UI } = useContent()
  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 md:px-6">

        {/* Brand a sinistra. */}
        <Logo note={UI.mode} />

        {/* Link desktop + lingua + CTA + pulsante menu mobile. */}
        <div className="ml-auto flex items-center justify-end gap-3 md:gap-4">
          <nav aria-label={UI.mainNav} className="hidden lg:block">
            <ul className="flex items-center gap-6">
              {NAV.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      cx(
                        'link-underline inline-flex h-10 items-center whitespace-nowrap rounded-[var(--radius-xs)] text-sm transition-colors duration-[var(--duration-fast)]',
                        isActive ? 'font-medium text-ink' : 'text-muted hover:text-ink',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <LangSwitch />
          <span className="hidden lg:inline-flex">
            <ButtonLink to="/letture" size="sm">
              {UI.book}
            </ButtonLink>
          </span>
          <IconButton aria-label={UI.openMenu} tone="ghost" className="lg:hidden" aria-expanded={open} onClick={() => setOpen(true)}>
            <Menu className="size-5" aria-hidden />
          </IconButton>
        </div>
      </div>

      <Drawer open={open} onClose={() => setOpen(false)} title={UI.drawerTitle}>
        <nav aria-label={UI.mobileNav} className="mt-6 flex-1 overflow-y-auto">
          <ul className="flex flex-col">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    cx(
                      'font-display flex min-h-12 items-center gap-3 border-b border-line text-3xl leading-none whitespace-nowrap',
                      isActive ? 'text-ink' : 'text-muted hover:text-ink',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && <span aria-hidden className="size-2 shrink-0 rounded-full bg-teal-deep" />}
                      {item.label.toLowerCase()}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[11px] font-medium tracking-[0.12em] text-muted uppercase">{UI.mode}</p>
        </nav>
        <div className="mt-6 space-y-3">
          <ButtonLink to="/letture" size="lg" className="w-full">
            {UI.book}
          </ButtonLink>
          <div className="space-y-1 text-sm text-muted">
            <p>{SITE.availability}</p>
            <a href={`mailto:${SITE.email}`} className="link-underline inline-flex min-h-10 items-center text-ink">
              {SITE.email}
            </a>
          </div>
        </div>
      </Drawer>
    </header>
  )
}
