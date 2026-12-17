import { useId } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/**
 * Realistic silk satin bow with woven sheen, soft folds, and two-stage untying.
 *
 * phase:
 *  - 'idle':  tied bow resting on the ribbon band
 *  - 'tug':   tails pull outward & downward, loops begin to slacken
 *  - 'untie': loops uncurl & elongate outward into loose silk strands, knot loosens
 *  - 'gone':  loose bow strands sweep apart and fade away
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
    duration: reduce ? 0.2 : d,
    delay: reduce ? 0 : delay,
    ease: [0.22, 1, 0.36, 1],
  })

  const tugging = phase === 'tug'
  const untying = phase === 'untie' || phase === 'gone'
  const gone = phase === 'gone'

  /* Loops uncurl outward and flatten into loose ribbon folds rather than shrinking */
  const leftLoopAnim = gone
    ? { x: -34, y: 10, rotate: -26, scaleX: 1.15, scaleY: 0.28, opacity: 0 }
    : untying
      ? { x: -16, y: 6, rotate: -18, scaleX: 1.24, scaleY: 0.42, opacity: 0.92 }
      : tugging
        ? { x: -3, y: 1.5, rotate: -5, scaleX: 1.06, scaleY: 0.9, opacity: 1 }
        : { x: 0, y: 0, rotate: 0, scaleX: 1, scaleY: 1, opacity: 1 }

  const rightLoopAnim = gone
    ? { x: 34, y: 10, rotate: 26, scaleX: 1.15, scaleY: 0.28, opacity: 0 }
    : untying
      ? { x: 16, y: 6, rotate: 18, scaleX: 1.24, scaleY: 0.42, opacity: 0.92 }
      : tugging
        ? { x: 3, y: 1.5, rotate: 5, scaleX: 1.06, scaleY: 0.9, opacity: 1 }
        : { x: 0, y: 0, rotate: 0, scaleX: 1, scaleY: 1, opacity: 1 }

  /* Tails get tugged outward & downward, then sweep clear */
  const leftTailAnim = gone
    ? { x: -36, y: 18, rotate: 22, scaleY: 1.08, opacity: 0 }
    : untying
      ? { x: -14, y: 9, rotate: 14, scaleY: 1.1, opacity: 0.95 }
      : tugging
        ? { x: -7, y: 5, rotate: 8, scaleY: 1.06, opacity: 1 }
        : { x: 0, y: 0, rotate: 0, scaleY: 1, opacity: 1 }

  const rightTailAnim = gone
    ? { x: 36, y: 18, rotate: -22, scaleY: 1.08, opacity: 0 }
    : untying
      ? { x: 14, y: 9, rotate: -14, scaleY: 1.1, opacity: 0.95 }
      : tugging
        ? { x: 7, y: 5, rotate: -8, scaleY: 1.06, opacity: 1 }
        : { x: 0, y: 0, rotate: 0, scaleY: 1, opacity: 1 }

  const knotAnim = gone
    ? { scaleX: 1.25, scaleY: 0.7, y: 4, opacity: 0 }
    : untying
      ? { scaleX: 1.16, scaleY: 0.86, y: 1, opacity: 0.95 }
      : tugging
        ? { scaleX: 1.06, scaleY: 0.95, y: 0.5, opacity: 1 }
        : { scaleX: 1, scaleY: 1, y: 0, opacity: 1 }

  return (
    <svg viewBox="0 0 180 130" className={className} style={style} fill="none" aria-hidden="true">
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

      {/* Left Tail (V-notched satin end — sculpted short enough to stay clear of seal) */}
      <motion.g
        style={{ transformOrigin: '84px 36px', transformBox: 'view-box' }}
        animate={leftTailAnim}
        transition={dur(0.55, 0.02)}
      >
        <path
          d="M81 37c-3 16-11 31-24 44l7 1 5 5c10-13 17-28 21-44l-9-6Z"
          fill={`url(#${tail})`}
          stroke="#B59D74"
          strokeOpacity="0.38"
          strokeWidth="0.7"
        />
        <path
          d="M84 41c-2 14-9 27-19 39"
          stroke="#FFFDF7"
          strokeOpacity="0.5"
          strokeWidth="0.8"
          strokeLinecap="round"
        />
        <path
          d="M78 44c-2 13-8 25-18 36"
          stroke="#9F8559"
          strokeOpacity="0.28"
          strokeWidth="0.7"
          strokeLinecap="round"
        />
      </motion.g>

      {/* Right Tail (V-notched satin end) */}
      <motion.g
        style={{ transformOrigin: '96px 36px', transformBox: 'view-box' }}
        animate={rightTailAnim}
        transition={dur(0.55, 0.04)}
      >
        <path
          d="M99 37c3 16 11 31 24 44l-7 1-5 5c-10-13-17-28-21-44l9-6Z"
          fill={`url(#${tail})`}
          stroke="#B59D74"
          strokeOpacity="0.38"
          strokeWidth="0.7"
        />
        <path
          d="M96 41c2 14 9 27 19 39"
          stroke="#FFFDF7"
          strokeOpacity="0.5"
          strokeWidth="0.8"
          strokeLinecap="round"
        />
        <path
          d="M102 44c2 13 8 25 18 36"
          stroke="#9F8559"
          strokeOpacity="0.28"
          strokeWidth="0.7"
          strokeLinecap="round"
        />
      </motion.g>

      {/* Left Loop */}
      <motion.g
        style={{ transformOrigin: '86px 35px', transformBox: 'view-box' }}
        animate={leftLoopAnim}
        transition={dur(0.62, 0.04)}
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
        <path
          d="M74 26C58 17 42 15 32 19"
          stroke={`url(#${sheen})`}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M77 35c-12-7-27-10-38-9"
          stroke="#A3895D"
          strokeOpacity="0.42"
          strokeWidth="0.75"
          strokeLinecap="round"
        />
      </motion.g>

      {/* Right Loop */}
      <motion.g
        style={{ transformOrigin: '94px 35px', transformBox: 'view-box' }}
        animate={rightLoopAnim}
        transition={dur(0.62, 0.07)}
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
        <path
          d="M106 26c16-9 32-11 42-7"
          stroke={`url(#${sheen})`}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M103 35c12-7 27-10 38-9"
          stroke="#A3895D"
          strokeOpacity="0.42"
          strokeWidth="0.75"
          strokeLinecap="round"
        />
      </motion.g>

      {/* Gathered Center Knot */}
      <motion.g
        style={{ transformOrigin: '90px 35px', transformBox: 'view-box' }}
        animate={knotAnim}
        transition={dur(0.45, 0)}
      >
        <path
          d="M80 25h20c4.2 0 7 3 7 7v6c0 4-2.8 7-7 7H80c-4.2 0-7-3-7-7v-6c0-4 2.8-7 7-7Z"
          fill={`url(#${knot})`}
          stroke="#B59D74"
          strokeOpacity="0.55"
          strokeWidth="0.8"
        />
        <path
          d="M78 30.5c6-3 18-3 24 0"
          stroke="#FFFDF6"
          strokeOpacity="0.82"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M78.5 39.5c6.5 3 16.5 3 23 0"
          stroke="#9F8559"
          strokeOpacity="0.48"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </motion.g>
    </svg>
  )
}
