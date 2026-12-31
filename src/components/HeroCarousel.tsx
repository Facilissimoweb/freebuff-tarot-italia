import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'

import { useContent } from '../lib/i18n'
import { Dots } from './Dots'
import { ProductRender } from './ProductRender'

const INTERVAL = 6500

/**
 * The home page hero: the featured consulto title changes every few seconds,
 * with slide dots beneath it, the studio name set huge at the bottom left and
 * a one-line introduction beside it.
 */
export function HeroCarousel() {
  const { CONSULTI, SITE, TONES, HERO } = useContent()
  const items = CONSULTI.tariffs
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()
  const timer = useRef<number | undefined>(undefined)
  const consulto = items[index]

  const go = useCallback((i: number) => setIndex((i + items.length) % items.length), [items.length])

  useEffect(() => {
    if (paused || reduce) return
    timer.current = window.setTimeout(() => go(index + 1), INTERVAL)
    return () => window.clearTimeout(timer.current)
  }, [index, paused, reduce, go])

  return (
    <section
      aria-roledescription="carousel"
      aria-label={HERO.aria}
      className="relative flex flex-col overflow-hidden lg:min-h-[max(720px,100dvh)]"
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(index + 1)
        if (e.key === 'ArrowLeft') go(index - 1)
      }}
    >
      {/* copertina e testo del consulto in loop */}
      <div className="relative flex min-h-[240px] flex-1 items-center justify-center px-4 pt-[calc(var(--nav-height)+1.5rem)]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={consulto.id}
            className="flex flex-col items-center gap-4 text-center md:gap-6"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="aspect-[4/5] h-[clamp(8.5rem,24vh,14rem)] lg:h-[clamp(14rem,40vh,30rem)] overflow-hidden rounded-[var(--radius-lg)] shadow-[var(--shadow-card)]"
              style={{ background: TONES[consulto.tone].well }}
            >
              <ProductRender
                kind={consulto.kind}
                tone={consulto.tone}
                photo={consulto.photo}
                photoAlt={consulto.photoAlt}
                className={consulto.photo ? 'p-1.5 drop-shadow-[0_18px_30px_rgba(23,24,27,0.18)]' : 'p-4'}
              />
            </div>
            <Link
              to="/letture"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="block focus-visible:outline-offset-[-12px]"
            >
              <span className="block text-lg font-semibold tracking-[-0.02em] text-ink sm:text-xl md:text-2xl">
                {consulto.title}
              </span>
              <span className="mt-3 block text-sm text-muted">
                {consulto.minutes} min · {consulto.focus}
              </span>
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="relative z-10 -mt-3 flex justify-center">
        <Dots count={items.length} index={index} onSelect={go} labels={items.map((c) => c.title)} />
      </div>
      <p className="sr-only" aria-live="polite">
        {HERO.status(index + 1, items.length, consulto.title)}
      </p>

      {/* name and introduction */}
      <div className="relative z-10 grid gap-6 px-4 pt-6 pb-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:px-6 lg:pb-6">
        <div className="flex flex-col justify-end gap-4">
          <img
            src={SITE.logo}
            alt={HERO.logoAlt}
            width={512}
            height={512}
            className="h-40 w-40 rounded-full object-cover md:h-56 md:w-56"
            decoding="async"
          />
          <h1 className="font-display text-hero max-lg:text-[clamp(4.25rem,10vw,7rem)] text-ink">
            {SITE.heroName.map((line, i) => (
              <motion.span
                key={line}
                className="block pb-[0.06em]"
                initial={{ opacity: 0, y: '40%' }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                {line}
              </motion.span>
            ))}
          </h1>
        </div>
        <motion.div
          className="flex flex-col justify-end gap-3 lg:-ml-[9%] lg:pb-[0.9vw]"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="max-w-[17rem] text-[15px] leading-[1.3] font-medium tracking-[-0.01em] text-ink lg:max-w-[30rem] lg:text-2xl lg:leading-[1.25]">{SITE.heroIntro}</p>
        </motion.div>
      </div>
    </section>
  )
}
