import { Link } from 'react-router'

import { SITE } from '../data'
import { cx } from '../lib/cx'

/** Il monogramma impilato TA/RO. */
export function Monogram({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cx('inline-flex flex-col font-display text-[15px] leading-[0.78] font-bold tracking-[-0.04em]', className)}>
      <span>ta</span>
      <span>ro</span>
    </span>
  )
}

export function Logo({ className, tone = 'ink' }: { className?: string; tone?: 'ink' | 'light' }) {
  return (
    <Link
      to="/"
      aria-label={`${SITE.name}, home`}
      className={cx('inline-flex min-h-10 items-center gap-2 rounded-[var(--radius-xs)]', tone === 'ink' ? 'text-ink' : 'text-paper', className)}
    >
      <img
        src={SITE.logo}
        alt={`${SITE.name} — logo`}
        width={40}
        height={40}
        className="h-10 w-10 max-w-full object-contain"
        decoding="async"
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-bold tracking-[-0.04em]">
          TAROT ITALIA<sup className="text-[0.6em]">®</sup>
        </span>
        <span className="mt-0.5 text-[9px] font-medium tracking-[0.02em] text-muted">
          di M. Teresa Rogani
        </span>
      </span>
    </Link>
  )
}
