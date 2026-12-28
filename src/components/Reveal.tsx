import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react'

const reveal = (delay: number, y: number) => ({
  initial: { opacity: 0, y, scale: 0.97 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: { once: true, amount: 0.1, margin: '0px 0px -40px 0px' },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
})

/** Fades and lifts its children in the first time they scroll into view.
 *  With reduced motion on, the content is shown at once. */
export function Reveal({ delay = 0, y = 36, ...rest }: HTMLMotionProps<'div'> & { delay?: number; y?: number }) {
  const reduce = useReducedMotion()
  return <motion.div {...(reduce ? {} : reveal(delay, y))} {...rest} />
}

/** The same reveal on a list item. */
export function RevealItem({ delay = 0, y = 36, ...rest }: HTMLMotionProps<'li'> & { delay?: number; y?: number }) {
  const reduce = useReducedMotion()
  return <motion.li {...(reduce ? {} : reveal(delay, y))} {...rest} />
}
