import { Link } from 'react-router'

import { SITE } from '../data'
import { cx } from '../lib/cx'

/** The stacked AR/DO monogram. */
export function Monogram({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cx('inline-flex flex-col font-display text-[15px] leading-[0.78] font-bold tracking-[-0.04em]', className)}>
      <span>ar</span>
      <span>do</span>
    </span>
  )
}

export function Logo({ className, tone = 'ink' }: { className?: string; tone?: 'ink' | 'light' }) {
  return (
    <Link
      to="/"
      aria-label={`${SITE.name}, home`}
      className={cx('inline-flex min-h-10 min-w-10 items-center rounded-[var(--radius-xs)]', tone === 'ink' ? 'text-ink' : 'text-paper', className)}
    >
      <Monogram />
    </Link>
  )
}
