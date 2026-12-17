import { useMemo } from 'react'
import { useReducedMotion } from 'framer-motion'

/**
 * Multi-depth warm golden bokeh & candlelight motes.
 * GPU-composited transform + opacity only.
 */
export default function GoldMotes({ count = 16, className = '' }) {
  const reduce = useReducedMotion()

  const motes = useMemo(() => {
    let seed = 41
    const rand = () => {
      seed = (seed * 9301 + 49297) % 233280
      return seed / 233280
    }
    return Array.from({ length: count }, (_, i) => {
      const bokeh = rand() > 0.72
      return {
        id: i,
        left: 3 + rand() * 94,
        top: 5 + rand() * 90,
        size: bokeh ? 7 + rand() * 7 : 2.2 + rand() * 3.2,
        duration: 7 + rand() * 8,
        delay: -rand() * 12,
        bokeh,
      }
    })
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
            background: m.bokeh
              ? 'radial-gradient(circle, rgba(242,216,158,0.34) 0%, rgba(198,164,96,0.12) 55%, transparent 100%)'
              : 'radial-gradient(circle, rgba(255,246,220,0.95) 0%, rgba(214,178,108,0.58) 55%, transparent 100%)',
            boxShadow: m.bokeh ? undefined : '0 0 10px rgba(226,196,132,0.6)',
            filter: m.bokeh ? 'blur(2px)' : undefined,
            animation: `mote ${m.duration}s ease-in-out ${m.delay}s infinite`,
            willChange: 'transform, opacity',
          }}
        />
      ))}
    </div>
  )
}
