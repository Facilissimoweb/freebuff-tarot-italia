import { Link } from 'react-router'

import { cx } from '../lib/cx'
import { useContent } from '../lib/i18n'

/** Il monogramma impilato TA/RO. */
export function Monogram({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cx('inline-flex flex-col font-display text-[15px] leading-[0.78] font-bold tracking-[-0.04em]', className)}>
      <span>ta</span>
      <span>ro</span>
    </span>
  )
}

/** `light` inverte il testo in bianco, per i fondi scuri. */
export function Logo({ className, note, light }: { className?: string; note?: string; light?: boolean }) {
  const { SITE, UI } = useContent()
  return (
    <Link
      to="/"
      aria-label={`${SITE.name}, home`}
      className={cx('inline-flex min-h-10 shrink-0 items-center gap-2.5 rounded-[var(--radius-xs)]', light ? 'text-white' : 'text-ink', className)}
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
        <span className={cx('mt-0.5 hidden text-[9px] font-medium tracking-[0.02em] sm:block', light ? 'text-white/70' : 'text-muted')}>
          {UI.logoBy}
        </span>
        {note && (
          <span className={cx('mt-1 hidden text-[9px] font-medium tracking-[0.12em] uppercase md:block', light ? 'text-white/70' : 'text-muted')}>
            {note}
          </span>
        )}
      </span>
    </Link>
  )
}
