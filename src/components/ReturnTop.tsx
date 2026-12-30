import { useEffect } from 'react'

import { ReturnTopIcon } from './ReturnTopIcon'
import { motion } from 'motion/react'
import { cx } from '../lib/cx'

function canScrollUp() {
  return window.scrollY > 500
}

export function ReturnTop() {
  useEffect(() => {
    const tick = () => {
      const button = document.getElementById('return-top')
      if (button) button.style.opacity = canScrollUp() ? '1' : '0'
    }
    tick()
    window.addEventListener('scroll', tick, { passive: true })
    window.addEventListener('resize', tick, { passive: true })
    return () => {
      window.removeEventListener('scroll', tick)
      window.removeEventListener('resize', tick)
    }
  }, [])

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <motion.button
      id="return-top"
      type="button"
      onClick={handleClick}
      initial={{ opacity: 0 }}
      animate={{ opacity: canScrollUp() ? 1 : 0 }}
      transition={{ duration: 0.2 }}
      className={cx(
        'return-top rounded-full border border-ink-2/30 bg-ink/80 text-paper shadow-sm transition-[opacity,transform] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] hover:bg-ink hover:scale-[0.97] active:scale-95 active:translate-y-0.5',
        'pointer-events-auto size-11 items-center justify-center',
      )}
      aria-label="Torna in cima alla pagina"
    >
      <ReturnTopIcon className="size-5" aria-hidden="true" />
    </motion.button>
  )
}
