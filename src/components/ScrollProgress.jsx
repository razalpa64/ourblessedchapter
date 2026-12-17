import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'

/**
 * Ultra-fine antique-gold progress hairline along the top edge of the screen
 * once the invitation letter has been opened.
 */
export default function ScrollProgress({ visible }) {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  })

  if (!visible || reduce) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[2px] bg-gold/10"
    >
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-goldMuted via-champagne to-gold"
        style={{ scaleX }}
      />
    </div>
  )
}
