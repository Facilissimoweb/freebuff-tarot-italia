import { Menu } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router'

import { NAV, SITE } from '../data'
import { cx } from '../lib/cx'
import { IconButton } from './Button'
import { Logo } from './Logo'
import { Drawer } from './Overlay'

function useScrolled(threshold = 12) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > threshold)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [threshold])
  return scrolled
}

/** Monogram top left, small text links top right, as on the home page. */
export function Nav() {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled()
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-[var(--duration-base)]',
        scrolled ? 'bg-paper/80 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md' : 'bg-transparent',
      )}
    >
      <div className="border-b border-line bg-paper/60 px-4 py-1 text-center text-[11px] font-medium uppercase tracking-[0.12em] text-muted md:px-6">
        Letture online · Dal vivo
      </div>
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        <Logo />
        <nav aria-label="Principale" className="hidden md:block">
          <ul className="flex flex-wrap items-center gap-1 md:gap-2">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    cx(
                      'inline-flex h-10 items-center rounded-[var(--radius-xs)] px-2.5 text-[13px] transition-colors duration-[var(--duration-fast)]',
                      isActive ? 'text-ink' : 'text-muted hover:text-ink',
                    )
                  }
                >
                  {({ isActive }) => <span className={cx('link-underline', isActive && 'font-medium')}>{item.label}</span>}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <IconButton aria-label="Apri menu" tone="ghost" className="md:hidden" aria-expanded={open} onClick={() => setOpen(true)}>
          <Menu className="size-5" aria-hidden />
        </IconButton>
      </div>
      <Drawer open={open} onClose={() => setOpen(false)} title="Menu">
        <nav aria-label="Menu mobile" className="mt-8 flex-1">
          <ul className="flex flex-col">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    cx('font-display flex min-h-14 items-center text-[clamp(2.5rem,8vw,3rem)] leading-none', isActive ? 'text-ink' : 'text-muted hover:text-ink')
                  }
                >
                  {item.label.toLowerCase()}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-1 text-sm text-muted">
          <p>{SITE.availability}</p>
          <a href={`mailto:${SITE.email}`} className="link-underline inline-flex min-h-10 items-center text-ink">
            {SITE.email}
          </a>
        </div>
      </Drawer>
    </header>
  )
}