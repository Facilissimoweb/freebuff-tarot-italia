import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'

import type { Review } from '../data'
import { useContent } from '../lib/i18n'

const INTERVAL = 7000
const LONG_REVIEW = 180

/** Renders 5 gold stars. */
function Stars({ count = 5 }: { count?: number }) {
  const { REVIEWS_UI } = useContent()
  return (
    <div className="flex gap-1 text-amber-500" aria-label={REVIEWS_UI.stars(count)}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="size-4 fill-current" aria-hidden>
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </div>
  )
}

/** A single review card. */
function ReviewCard({
  review,
  expanded,
  onToggle,
}: {
  review: Review
  expanded: boolean
  onToggle: () => void
}) {
  const isLong = review.text.length > LONG_REVIEW
  const { REVIEWS_UI } = useContent()

  return (
    <figure className="flex flex-col justify-between gap-6 rounded-[var(--radius-xl)] bg-surface p-8 shadow-[var(--shadow-card)] md:p-10 max-md:min-h-[26rem]">
      <div>
        <div className="flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-mist px-3 py-1 text-xs font-medium text-muted">
            <svg viewBox="0 0 24 24" className="size-3.5" aria-hidden>
              <path
                fill="currentColor"
                d="M21.35 11.1h-9.17v2.73h5.27c-.23 1.4-1.48 4.1-5.27 4.1-3.17 0-5.76-2.62-5.76-5.83s2.59-5.83 5.76-5.83c1.8 0 3 .77 3.69 1.43l2.51-2.43C16.6 3.72 14.75 3 12.18 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c5.2 0 8.64-3.65 8.64-8.8 0-.6-.07-1.05-.15-1.5z"
              />
            </svg>
            {REVIEWS_UI.badge}
          </span>
          <Stars count={review.stars ?? 5} />
        </div>
        <blockquote
          className={`mt-6 min-h-[10.5rem] font-display text-2xl leading-snug tracking-[-0.01em] text-ink md:text-3xl ${expanded ? '' : 'line-clamp-5 md:line-clamp-none'}`}
        >
          “{review.text}”
        </blockquote>
        {isLong && (
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={expanded}
            className="mt-3 text-sm font-medium text-teal-deep underline underline-offset-2 md:hidden"
          >
            {expanded ? REVIEWS_UI.less : REVIEWS_UI.more}
          </button>
        )}
      </div>
      <figcaption className="flex items-end justify-between gap-4 border-t border-line pt-5">
        <div>
          <p className="text-base font-semibold tracking-[-0.02em]">{review.author}</p>
          <p className="text-sm text-muted">{review.date}</p>
        </div>
        <p className="text-xs text-muted">Google · 5/5</p>
      </figcaption>
    </figure>
  )
}

export function ReviewsCarousel() {
  const { REVIEWS, REVIEWS_UI } = useContent()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const reduce = useReducedMotion()
  const timer = useRef<number | undefined>(undefined)
  const total = REVIEWS.length

  const go = useCallback((i: number) => {
    setExpanded(false)
    setIndex((i + total) % total)
  }, [total])

  useEffect(() => {
    if (paused || reduce || expanded) return
    timer.current = window.setTimeout(() => go(index + 1), INTERVAL)
    return () => window.clearTimeout(timer.current)
  }, [index, paused, reduce, expanded, go])

  const review = REVIEWS[index]

  return (
    <motion.div
      layout
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <ReviewCard review={review} expanded={expanded} onToggle={() => setExpanded((v) => !v)} />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label={REVIEWS_UI.prev}
          className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:bg-mist"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <p className="min-w-[8rem] text-center text-sm text-muted tabular-nums">
          {index + 1} / {total}
        </p>

        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label={REVIEWS_UI.next}
          className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:bg-mist"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <p className="mt-3 text-center text-xs text-muted">
        {REVIEWS_UI.average}
      </p>
    </motion.div>
  )
}
