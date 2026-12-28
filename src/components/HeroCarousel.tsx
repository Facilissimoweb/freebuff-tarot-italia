import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'

import { CONSULTI, SITE } from '../data'
import { Dots } from './Dots'

const INTERVAL = 6500

/**
 * The home page hero: the featured consulto title changes every few seconds,
 * with slide dots beneath it, the studio name set huge at the bottom left and
 * a one-line introduction beside it.
 */
export function HeroCarousel() {
  const items = CONSULTI.tariffs
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()
  const timer = useRef<number | undefined>(undefined)
  const consulto = items[index]
  const covers = SITE.heroImages
  const cover = covers[index % covers.length]

  const go = useCallback((i: number) => setIndex((i + items.length) % items.length), [items.length])

  useEffect(() => {
    if (paused || reduce) return
    timer.current = window.setTimeout(() => go(index + 1), INTERVAL)
    return () => window.clearTimeout(timer.current)
  }, [index, paused, reduce, go])

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Consulti in evidenza"
      className="relative flex min-h-svh flex-col overflow-hidden bg-[linear-gradient(180deg,#f5f5f3_0%,#cfe0e4_50%,#6f9ca8_100%)]"
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(index + 1)
        if (e.key === 'ArrowLeft') go(index - 1)
      }}
    >
      {/* immagini di copertina in rotazione, in sincrono con il consulto */}
      <AnimatePresence initial={false}>
        <motion.img
          key={cover}
          src={cover}
          alt="Illustrazione di copertina"
          width={720}
          height={1280}
          className="absolute inset-0 h-full w-full object-cover object-bottom select-none pointer-events-none"
          decoding="async"
          fetchPriority="high"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
      </AnimatePresence>

      {/* testo del consulto in loop */}
      <div className="relative z-10 flex min-h-[clamp(150px,28vh,240px)] flex-1 items-center justify-center pt-[calc(var(--nav-height)+clamp(0.5rem,2vh,1.5rem))]">
        <AnimatePresence initial={false}>
          <motion.div
            key={consulto.id}
            className="text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              to="/letture"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="block focus-visible:outline-offset-[-12px]"
            >
              <span className="block text-4xl font-semibold tracking-[-0.02em] text-ink sm:text-5xl md:text-6xl">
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
        {`Consulto ${index + 1} di ${items.length}: ${consulto.title}`}
      </p>

      {/* name and introduction */}
      <div className="relative z-10 grid gap-[clamp(0.5rem,1.5vh,1.5rem)] px-4 pt-[clamp(0.75rem,2.5vh,1.5rem)] hero-bottom-pad md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:px-6">
        <div className="flex flex-col justify-end gap-[clamp(0.5rem,1.5vh,1rem)]">
          <img
            src={SITE.logo}
            alt={`Logo di ${SITE.name}`}
            width={512}
            height={512}
            className="h-[clamp(3.5rem,13vh,13rem)] w-[clamp(3.5rem,13vh,13rem)] rounded-full object-cover"
            decoding="async"
          />
          <h1 className="font-display text-hero-fit text-ink">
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
          className="flex flex-col justify-end gap-3 md:pb-[0.9vw]"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="max-w-[17rem] text-[15px] leading-[1.3] font-medium tracking-[-0.01em] text-ink">{SITE.heroIntro}</p>
        </motion.div>
      </div>
    </section>
  )
}
