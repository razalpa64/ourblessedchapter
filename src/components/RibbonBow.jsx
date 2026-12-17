import { useId } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/**
 * Realistic silk satin bow.
 * When untied, the two tails pull outward & down while the loops draw inward
 * through the center knot (just like pulling a real ribbon bow apart),
 * then the loosened strand drops softly away.
 */
export default function RibbonBow({ className = '', style, phase = 'idle' }) {
  const raw = useId().replace(/:/g, '')
  const reduce = useReducedMotion()
  const loop = `loop-${raw}`
  const loopInner = `loopIn-${raw}`
  const tail = `tail-${raw}`
  const knot = `knot-${raw}`
  const sheen = `sheen-${raw}`

  const dur = (d, delay = 0) => ({
    duration: reduce ? 0.16 : d,
    delay: reduce ? 0 : delay,
    ease: [0.22, 1, 0.36, 1],
  })

  const untying = phase === 'untie' || phase === 'gone'
  const gone = phase === 'gone'

  /* Loops pull inward through the knot as the tails are tugged */
  const leftLoopAnim = gone
    ? { x: 18, y: 4, rotate: 8, scaleX: 0.1, scaleY: 0.45, opacity: 0 }
    : untying
      ? { x: 10, y: 2, rotate: 5, scaleX: 0.34, scaleY: 0.78, opacity: 0.85 }
      : { x: 0, y: 0, rotate: 0, scaleX: 1, scaleY: 1, opacity: 1 }

  const rightLoopAnim = gone
    ? { x: -18, y: 4, rotate: -8, scaleX: 0.1, scaleY: 0.45, opacity: 0 }
    : untying
      ? { x: -10, y: 2, rotate: -5, scaleX: 0.34, scaleY: 0.78, opacity: 0.85 }
      : { x: 0, y: 0, rotate: 0, scaleX: 1, scaleY: 1, opacity: 1 }

  /* Tails pull outward & lengthen, then drop softly away */
  const leftTailAnim = gone
    ? { x: -24, y: 18, rotate: 18, scaleY: 1.05, opacity: 0 }
    : untying
      ? { x: -11, y: 7, rotate: 12, scaleY: 1.12, opacity: 1 }
      : { x: 0, y: 0, rotate: 0, scaleY: 1, opacity: 1 }

  const rightTailAnim = gone
    ? { x: 24, y: 18, rotate: -18, scaleY: 1.05, opacity: 0 }
    : untying
      ? { x: 11, y: 7, rotate: -12, scaleY: 1.12, opacity: 1 }
      : { x: 0, y: 0, rotate: 0, scaleY: 1, opacity: 1 }

  const knotAnim = gone
    ? { scale: 0.8, y: 8, opacity: 0 }
    : untying
      ? { scaleX: 0.92, scaleY: 0.92, y: 1, opacity: 0.95 }
      : { scale: 1, y: 0, opacity: 1 }

  return (
    <svg viewBox="0 0 180 120" className={className} style={style} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={loop} x1="0" y1="0" x2="0.25" y2="1">
          <stop offset="0%" stopColor="#FFFBF2" />
          <stop offset="28%" stopColor="#F4E9D2" />
          <stop offset="65%" stopColor="#DFCEAA" />
          <stop offset="100%" stopColor="#C1A97E" />
        </linearGradient>
        <linearGradient id={loopInner} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#B89F74" stopOpacity="0.68" />
          <stop offset="52%" stopColor="#D7C4A0" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#FFF9EB" stopOpacity="0.65" />
        </linearGradient>
        <linearGradient id={tail} x1="0" y1="0" x2="1" y2="0.35">
          <stop offset="0%" stopColor="#FFF9EC" />
          <stop offset="45%" stopColor="#EFE0C2" />
          <stop offset="100%" stopColor="#C5B088" />
        </linearGradient>
        <linearGradient id={knot} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFBF0" />
          <stop offset="50%" stopColor="#E6D5B5" />
          <stop offset="100%" stopColor="#B8A074" />
        </linearGradient>
        <linearGradient id={sheen} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Left Tail */}
      <motion.g
        style={{ transformOrigin: '84px 36px', transformBox: 'view-box' }}
        animate={leftTailAnim}
        transition={dur(0.46)}
      >
        <path
          d="M81 37c-3 15-11 29-23 41l6 1 5 5c10-12 17-26 21-41l-9-6Z"
          fill={`url(#${tail})`}
          stroke="#B59D74"
          strokeOpacity="0.38"
          strokeWidth="0.7"
        />
        <path d="M84 41c-2 13-9 25-18 36" stroke="#FFFDF7" strokeOpacity="0.5" strokeWidth="0.8" strokeLinecap="round" />
        <path d="M78 44c-2 12-8 23-17 33" stroke="#9F8559" strokeOpacity="0.28" strokeWidth="0.7" strokeLinecap="round" />
      </motion.g>

      {/* Right Tail */}
      <motion.g
        style={{ transformOrigin: '96px 36px', transformBox: 'view-box' }}
        animate={rightTailAnim}
        transition={dur(0.46)}
      >
        <path
          d="M99 37c3 15 11 29 23 41l-6 1-5 5c-10-12-17-26-21-41l9-6Z"
          fill={`url(#${tail})`}
          stroke="#B59D74"
          strokeOpacity="0.38"
          strokeWidth="0.7"
        />
        <path d="M96 41c2 13 9 25 18 36" stroke="#FFFDF7" strokeOpacity="0.5" strokeWidth="0.8" strokeLinecap="round" />
        <path d="M102 44c2 12 8 23 17 33" stroke="#9F8559" strokeOpacity="0.28" strokeWidth="0.7" strokeLinecap="round" />
      </motion.g>

      {/* Left Loop */}
      <motion.g
        style={{ transformOrigin: '84px 35px', transformBox: 'view-box' }}
        animate={leftLoopAnim}
        transition={dur(0.48)}
      >
        <path
          d="M83 32C73 14 46 6 29 14c-16 8-14 25 2 31 12 5 34 2 52-7Z"
          fill={`url(#${loop})`}
          stroke="#B59D74"
          strokeOpacity="0.48"
          strokeWidth="0.8"
        />
        <path
          d="M79 34C69 21 48 15 35 20c-9 4-6 14 5 18 10 4 27 2 39-4Z"
          fill={`url(#${loopInner})`}
        />
        <path d="M74 26C58 17 42 15 32 19" stroke={`url(#${sheen})`} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M77 35c-12-7-27-10-38-9" stroke="#A3895D" strokeOpacity="0.42" strokeWidth="0.75" strokeLinecap="round" />
      </motion.g>

      {/* Right Loop */}
      <motion.g
        style={{ transformOrigin: '96px 35px', transformBox: 'view-box' }}
        animate={rightLoopAnim}
        transition={dur(0.48)}
      >
        <path
          d="M97 32c10-18 37-26 54-18 16 8 14 25-2 31-12 5-34 2-52-7Z"
          fill={`url(#${loop})`}
          stroke="#B59D74"
          strokeOpacity="0.48"
          strokeWidth="0.8"
        />
        <path
          d="M101 34c10-13 31-19 44-14 9 4 6 14-5 18-10 4-27 2-39-4Z"
          fill={`url(#${loopInner})`}
        />
        <path d="M106 26c16-9 32-11 42-7" stroke={`url(#${sheen})`} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M103 35c12-7 27-10 38-9" stroke="#A3895D" strokeOpacity="0.42" strokeWidth="0.75" strokeLinecap="round" />
      </motion.g>

      {/* Center Knot */}
      <motion.g
        style={{ transformOrigin: '90px 35px', transformBox: 'view-box' }}
        animate={knotAnim}
        transition={dur(0.42)}
      >
        <path
          d="M80 25h20c4.2 0 7 3 7 7v6c0 4-2.8 7-7 7H80c-4.2 0-7-3-7-7v-6c0-4 2.8-7 7-7Z"
          fill={`url(#${knot})`}
          stroke="#B59D74"
          strokeOpacity="0.55"
          strokeWidth="0.8"
        />
        <path d="M78 30.5c6-3 18-3 24 0" stroke="#FFFDF6" strokeOpacity="0.82" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M78.5 39.5c6.5 3 16.5 3 23 0" stroke="#9F8559" strokeOpacity="0.48" strokeWidth="1.1" strokeLinecap="round" />
      </motion.g>
    </svg>
  )
}
