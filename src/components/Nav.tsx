import { Menu } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router'

import { NAV, SITE } from '../data'
import { cx } from '../lib/cx'
import { ButtonLink, IconButton } from './Button'
import { Logo } from './Logo'
import { Drawer } from './Overlay'

const MODE = 'Letture online · Dal vivo'

export function Nav() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])

  /** Anche su desktop, separo il brand al centro: 2 link a sx, 2 a dx delle CTA. */
  const leftOfBrand = NAV.filter((item) => ['/', '/chi-sono'].includes(item.to))
  const rightOfBrand = NAV.filter((item) => !['/', '/chi-sono'].includes(item.to))

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/80 backdrop-blur-md">
      <div className="relative mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 md:px-6">

        {/* Sidebar sx: 2 link (solo desktop). */}
        <nav aria-label="Principale" className="hidden lg:block">
          <ul className="flex items-center gap-6">
            {leftOfBrand.map((item) => (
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

        {/* Brand, centrato sull'intera barra. */}
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <Logo note={MODE} className="pointer-events-auto" />
        </div>

        {/* Sidebar dx: link desktop + CTA + pulsante menu mobile. */}
        <div className="ml-auto flex items-center justify-end gap-4">
          <nav aria-label="Secondario" className="hidden lg:block">
            <ul className="flex items-center gap-6">
              {rightOfBrand.map((item) => (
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
          <span className="hidden lg:inline-flex">
            <ButtonLink to="/letture" size="sm">
              Prenota
            </ButtonLink>
          </span>
          <IconButton aria-label="Apri menu" tone="ghost" className="lg:hidden" aria-expanded={open} onClick={() => setOpen(true)}>
            <Menu className="size-5" aria-hidden />
          </IconButton>
        </div>
      </div>

      <Drawer open={open} onClose={() => setOpen(false)} title="Menu">
        <nav aria-label="Menu mobile" className="mt-6 flex-1 overflow-y-auto">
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
          <p className="mt-5 text-[11px] font-medium tracking-[0.12em] text-muted uppercase">{MODE}</p>
        </nav>
        <div className="mt-6 space-y-3">
          <ButtonLink to="/letture" size="lg" className="w-full">
            Prenota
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
