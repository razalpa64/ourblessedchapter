import { useMemo } from 'react'
import { useReducedMotion } from 'framer-motion'

/**
 * Soft warm golden light motes drifting like ambient candlelight.
 * Pure CSS transform/opacity for zero main-thread overhead.
 */
export default function GoldMotes({ count = 14, className = '' }) {
  const reduce = useReducedMotion()

  const motes = useMemo(() => {
    let seed = 37
    const rand = () => {
      seed = (seed * 9301 + 49297) % 233280
      return seed / 233280
    }
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: 4 + rand() * 92,
      top: 6 + rand() * 88,
      size: 2 + rand() * 3.5,
      duration: 7 + rand() * 9,
      delay: -rand() * 12,
      blur: rand() > 0.55 ? 1 : 0,
    }))
  }, [count])

  if (reduce) return null

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {motes.map((m) => (
        <span
          key={m.id}
          className="absolute rounded-full"
          style={{
            left: `${m.left}%`,
            top: `${m.top}%`,
            width: m.size,
            height: m.size,
            background:
              'radial-gradient(circle, rgba(255,244,214,0.95) 0%, rgba(212,178,108,0.55) 55%, transparent 100%)',
            boxShadow: '0 0 8px rgba(226,196,132,0.55)',
            filter: m.blur ? `blur(${m.blur}px)` : undefined,
            animation: `mote ${m.duration}s ease-in-out ${m.delay}s infinite`,
            willChange: 'transform, opacity',
          }}
        />
      ))}
    </div>
  )
}
