import { createContext, useContext } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

const GateContext = createContext({ active: true, eager: false })

export function RevealGate({ active = true, eager = false, children }) {
  return (
    <GateContext.Provider value={{ active, eager }}>{children}</GateContext.Provider>
  )
}

/**
 * 60fps GPU-composited cinematic reveal (opacity + translate + micro-scale).
 */
export function Reveal({
  children,
  delay = 0,
  y = 22,
  scale = 0.98,
  duration = 0.95,
  className = '',
  amount = 0.18,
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
      initial={{ opacity: 0, y, scale }}
      animate={eager && gate ? { opacity: 1, y: 0, scale: 1 } : undefined}
      whileInView={!eager && gate ? { opacity: 1, y: 0, scale: 1 } : undefined}
      viewport={{ once: true, amount, margin: '0px 0px -4% 0px' }}
      transition={{ duration, ease: EASE, delay }}
      style={gate ? { willChange: 'transform, opacity' } : { opacity: 0 }}
    >
      {children}
    </MotionTag>
  )
}

export function FadeIn({ children, delay = 0, duration = 1.4, className = '', ...rest }) {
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
