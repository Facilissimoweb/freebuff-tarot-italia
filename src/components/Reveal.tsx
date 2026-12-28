import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react'
import { useEffect, useState } from 'react'

/** On phones and tablets, show the content after this many ms even if the scroll trigger never fires. */
const FALLBACK_MS = 1200

const reveal = (delay: number, y: number) => ({
  initial: { opacity: 0, y, scale: 0.97 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: { once: true, amount: 0.1, margin: '0px 0px -40px 0px' },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
})

/** True after FALLBACK_MS on touch or narrow screens. Never true on desktop. */
function useFallbackShow(enabled: boolean) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    if (!enabled) return
    if (!window.matchMedia('(max-width: 1023px), (pointer: coarse)').matches) return
    const id = window.setTimeout(() => setShow(true), FALLBACK_MS)
    return () => window.clearTimeout(id)
  }, [enabled])
  return show
}

/** Motion props for a reveal. Empty with reduced motion, so the content shows at once. */
function useRevealProps(delay: number, y: number) {
  const reduce = useReducedMotion()
  const show = useFallbackShow(!reduce)
  if (reduce) return {}
  const base = reveal(delay, y)
  return show ? { ...base, animate: { opacity: 1, y: 0, scale: 1 } } : base
}

/** Fades and lifts its children in the first time they scroll into view. */
export function Reveal({ delay = 0, y = 36, ...rest }: HTMLMotionProps<'div'> & { delay?: number; y?: number }) {
  const props = useRevealProps(delay, y)
  return <motion.div {...props} {...rest} />
}

/** The same reveal on a list item. */
export function RevealItem({ delay = 0, y = 36, ...rest }: HTMLMotionProps<'li'> & { delay?: number; y?: number }) {
  const props = useRevealProps(delay, y)
  return <motion.li {...props} {...rest} />
}
