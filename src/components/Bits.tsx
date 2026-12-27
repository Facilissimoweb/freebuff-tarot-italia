import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

/** Page title block used at the top of every inner page. */
export function PageHeader({ eyebrow, title, intro, children, className }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <header className={cx('container-page pt-28 pb-10 md:pt-36 md:pb-14', className)}>
      {eyebrow && <p className="mb-5 text-sm font-medium text-muted">{eyebrow}</p>}
      <div className="grid gap-8 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:items-end">
        <h1 className="font-display text-display text-balance">{title}</h1>
        {intro && <div className="max-w-md text-[17px] leading-snug text-muted md:pb-2">{intro}</div>}
      </div>
      {children}
    </header>
  )
}

/** A small label above a section. */
export function SectionLabel({ index, children, className }: { index?: string; children: ReactNode; className?: string }) {
  return (
    <p className={cx('flex items-baseline gap-3 text-sm font-medium text-muted', className)}>
      {index && <span className="tabular-nums">{index}</span>}
      <span className="text-ink">{children}</span>
    </p>
  )
}

export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="border-t border-ink pt-4">
      <p className="font-display text-[clamp(2.5rem,5vw,3.75rem)] leading-none">{value}</p>
      <p className="mt-2 text-sm text-muted">{label}</p>
    </div>
  )
}

export type TagTone = 'neutral' | 'teal' | 'ink' | 'success'
export function Tag({ tone = 'neutral', children, className }: { tone?: TagTone; children: ReactNode; className?: string }) {
  return (
    <span
      className={cx(
        'inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-xs font-medium',
        tone === 'neutral' && 'bg-mist text-ink',
        tone === 'teal' && 'bg-teal-soft text-teal-deep',
        tone === 'ink' && 'bg-ink text-paper',
        tone === 'success' && 'bg-success/10 text-success',
        className,
      )}
    >
      {children}
    </span>
  )
}

/** Definition list of facts (client, year, role...). */
export function SpecList({ items, className }: { items: { label: string; value: ReactNode }[]; className?: string }) {
  return (
    <dl className={cx('divide-y divide-line border-y border-line', className)}>
      {items.map((i) => (
        <div key={i.label} className="grid grid-cols-1 gap-4 py-3 text-sm md:grid-cols-[7rem_minmax(0,1fr)]">
          <dt className="text-muted">{i.label}</dt>
          <dd className="text-ink">{i.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function EmptyState({ icon, title, body, action }: { icon?: ReactNode; title: string; body: string; action?: ReactNode }) {
  return (
    <div role="status" className="flex flex-col items-center rounded-[var(--radius-lg)] border border-dashed border-line-strong px-6 py-16 text-center">
      {icon && <div className="round mb-4 flex size-12 items-center justify-center rounded-full bg-mist text-muted">{icon}</div>}
      <p className="text-lg font-semibold tracking-[-0.02em]">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-muted">{body}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cx('skeleton rounded-[var(--radius-md)]', className)} />
}

/** Official WhatsApp glyph, sized with className. */
export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}
