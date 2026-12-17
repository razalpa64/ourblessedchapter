import { useMemo } from 'react'
import { useReducedMotion } from 'framer-motion'

/**
 * Real botanical petals (generated artwork, not CSS shapes) drifting on the air.
 * Deliberately sparse — atmosphere, never a particle system.
 */
export default function Petals({ count = 7, variant = 'light', className = '', size = [14, 30] }) {
  const reduce = useReducedMotion()

  const petals = useMemo(() => {
    let seed = 11
    const rand = () => {
      seed = (seed * 9301 + 49297) % 233280
      return seed / 233280
    }
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: 3 + rand() * 94,
      top: 4 + rand() * 90,
      width: size[0] + rand() * (size[1] - size[0]),
      duration: 16 + rand() * 16,
      delay: -rand() * 24,
      opacity: 0.16 + rand() * 0.26,
      rotate: rand() * 360,
      flip: rand() > 0.5,
    }))
  }, [count, size])

  if (reduce) return null

  const src =
    variant === 'gold'
      ? '/media/floral-bloom-gold.webp'
      : '/media/floral-bloom-light.webp'

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {petals.map((p) => (
        <span
          key={p.id}
          className="absolute block"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.width,
            opacity: p.opacity,
            transform: `rotate(${p.rotate}deg) ${p.flip ? 'scaleX(-1)' : ''}`,
          }}
        >
          <img
            src={src}
            alt=""
            loading="lazy"
            decoding="async"
            className="block w-full select-none"
            style={{
              animation: `petalFloat ${p.duration}s ease-in-out ${p.delay}s infinite`,
              willChange: 'transform',
            }}
          />
        </span>
      ))}
    </div>
  )
}
