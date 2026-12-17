import { createContext, useContext } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

/**
 * Holds back the first section's reveals until the envelope has been opened,
 * so the card assembles itself in front of the guest instead of behind the seal.
 */
const GateContext = createContext({ active: true, eager: false })

export function RevealGate({ active = true, eager = false, children }) {
  return (
    <GateContext.Provider value={{ active, eager }}>{children}</GateContext.Provider>
  )
}

/**
 * Scroll-triggered reveal. Slow, soft, and disabled for reduced-motion users.
 */
export function Reveal({
  children,
  delay = 0,
  y = 26,
  duration = 1.05,
  blur = 5,
  className = '',
  amount = 0.35,
  as = 'div',
}) {
  const reduce = useReducedMotion()
  const { active: gate, eager } = useContext(GateContext)
  const MotionTag = motion[as] || motion.div

  if (reduce) {
    const Tag = as
    return <Tag className={className}>{children}</Tag>
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y, filter: `blur(${blur}px)` }}
      animate={eager && gate ? { opacity: 1, y: 0, filter: 'blur(0px)' } : undefined}
      whileInView={!eager && gate ? { opacity: 1, y: 0, filter: 'blur(0px)' } : undefined}
      viewport={{ once: true, amount, margin: '0px 0px -8% 0px' }}
      transition={{ duration, ease: EASE, delay }}
      style={gate ? undefined : { opacity: 0 }}
    >
      {children}
    </MotionTag>
  )
}

/** Simple fade for decorative layers that should never draw attention. */
export function FadeIn({ children, delay = 0, duration = 1.6, className = '', ...rest }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
