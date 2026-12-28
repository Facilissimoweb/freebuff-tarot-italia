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

export function Logo({ className, note }: { className?: string; note?: string }) {
  return (
    <Link
      to="/"
      aria-label={`${SITE.name}, home`}
      className={cx('inline-flex min-h-10 shrink-0 items-center gap-2.5 rounded-[var(--radius-xs)] text-ink', className)}
    >
      <img
        src={SITE.logo}
        alt={`${SITE.name} — logo`}
        width={512}
        height={512}
        className="size-10 shrink-0 rounded-full object-cover"
        decoding="async"
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-bold whitespace-nowrap tracking-[-0.04em]">
          TAROT ITALIA<sup className="text-[0.6em]">®</sup>
        </span>
        <span className="mt-0.5 hidden text-[9px] font-medium tracking-[0.02em] text-muted sm:block">
          di M. Teresa
        </span>
        {note && (
          <span className="mt-1 hidden text-[9px] font-medium tracking-[0.12em] text-muted uppercase md:block">
            {note}
          </span>
        )}
      </span>
    </Link>
  )
}
