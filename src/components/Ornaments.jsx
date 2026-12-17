import { useId } from 'react'

/* ────────────────────────────────────────────────────────────
   Ornaments — hand-drawn SVG stationery details.
   Everything is pure vector: crisp on retina, feather-light.
   ──────────────────────────────────────────────────────────── */

/** A single olive/laurel sprig, mirrored via the `flip` prop. */
export function Sprig({ className = '', flip = false, strokeWidth = 1, ...rest }) {
  return (
    <svg
      viewBox="0 0 60 34"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ transform: flip ? 'scaleX(-1)' : undefined }}
      {...rest}
    >
      <path
        d="M58 27c-9 0-16-2-22-6C29 16 24 10 20 4"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        opacity="0.9"
      />
      <path
        d="M20.5 4.5c3.8 1.4 6.2 3.6 7.4 6.6-3.4.4-6-.9-7.4-6.6Z"
        fill="currentColor"
        opacity="0.55"
      />
      <path d="M27 12.4c3.9 1 6.5 3 8 5.9-3.4.7-6.1-.3-8-5.9Z" fill="currentColor" opacity="0.5" />
      <path d="M34 19c3.9.7 6.7 2.4 8.5 5.2-3.3 1-6.1.3-8.5-5.2Z" fill="currentColor" opacity="0.45" />
      <path d="M41.5 24.4c3.8.2 6.8 1.6 8.9 4.2-3.1 1.3-6 .9-8.9-4.2Z" fill="currentColor" opacity="0.4" />
      <path
        d="M21 5.6c2.1-2.8 4.6-3.9 7.6-3.6-1 3.2-3.2 4.9-7.6 3.6Z"
        fill="currentColor"
        opacity="0.32"
      />
      <path d="M27.8 12.8c2.2-2.7 4.7-3.7 7.7-3.2-1.2 3.2-3.4 4.8-7.7 3.2Z" fill="currentColor" opacity="0.26" />
      <path d="M35 19.6c2.3-2.5 4.9-3.3 7.8-2.7-1.4 3.1-3.6 4.6-7.8 2.7Z" fill="currentColor" opacity="0.22" />
    </svg>
  )
}

/** Couple's monogram between two sprigs — used on envelopes and cards. */
export function Monogram({ left = 'S', right = 'F', className = '', size = 'md' }) {
  const scale = {
    sm: { text: 'text-[0.95rem]', stroke: 'w-8', gap: 'gap-3' },
    md: { text: 'text-[1.18rem]', stroke: 'w-10', gap: 'gap-4' },
    lg: { text: 'text-[1.5rem]', stroke: 'w-12', gap: 'gap-5' },
  }[size]

  return (
    <div className={`flex items-center justify-center ${scale.gap} ${className}`} aria-hidden="true">
      <Sprig className={`${scale.stroke} text-gold/70`} strokeWidth={0.9} />
      <span
        className={`font-display ${scale.text} tracking-[0.22em] text-goldMuted`}
      >
        {left}
        <span className="mx-[0.34em] font-serif italic opacity-80">·</span>
        {right}
      </span>
      <Sprig className={`${scale.stroke} text-gold/70`} strokeWidth={0.9} flip />
    </div>
  )
}

/** Fine ornamental divider: hairline · diamond · hairline. */
export function Divider({
  className = '',
  color = 'rgba(182,154,96,0.6)',
  width = 'w-full',
  max = 'max-w-[15rem]',
}) {
  return (
    <div className={`flex items-center justify-center gap-3 ${width} ${max} ${className}`} aria-hidden="true">
      <span className="h-px flex-1" style={{ background: `linear-gradient(90deg, transparent, ${color})` }} />
      <svg viewBox="0 0 24 12" className="h-2.5 w-6 shrink-0" fill="none">
        <path d="M12 1.6 13.9 6 12 10.4 10.1 6 12 1.6Z" stroke={color} strokeWidth="0.8" />
        <path d="M12 4.4 12.9 6 12 7.6 11.1 6 12 4.4Z" fill={color} opacity="0.9" />
        <circle cx="3.4" cy="6" r="0.9" fill={color} opacity="0.55" />
        <circle cx="20.6" cy="6" r="0.9" fill={color} opacity="0.55" />
      </svg>
      <span className="h-px flex-1" style={{ background: `linear-gradient(270deg, transparent, ${color})` }} />
    </div>
  )
}

/** A wider flourish with curls — sits under headings. */
export function Flourish({ className = '', color = 'rgba(182,154,96,0.75)' }) {
  return (
    <svg viewBox="0 0 160 18" className={className} fill="none" aria-hidden="true">
      <path d="M4 9h44" stroke={color} strokeWidth="0.7" opacity="0.5" />
      <path d="M112 9h44" stroke={color} strokeWidth="0.7" opacity="0.5" />
      <path
        d="M52 9c6 0 9-4.5 14-4.5S74 8 80 8s9-3.5 14-3.5S102 9 108 9"
        stroke={color}
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      <path d="M80 3.4 81.5 9 80 14.6 78.5 9 80 3.4Z" fill={color} opacity="0.85" />
      <circle cx="48" cy="9" r="1.1" fill={color} opacity="0.6" />
      <circle cx="112" cy="9" r="1.1" fill={color} opacity="0.6" />
    </svg>
  )
}

/** Geometric Islamic-inspired motif (eight-point star rosette). */
export function Motif({ className = '', color = 'currentColor' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
      <path
        d="M20 3.2 24.2 9.3 31.6 8.4 30.7 15.8 36.8 20 30.7 24.2 31.6 31.6 24.2 30.7 20 36.8 15.8 30.7 8.4 31.6 9.3 24.2 3.2 20 9.3 15.8 8.4 8.4 15.8 9.3 20 3.2Z"
        stroke={color}
        strokeWidth="0.8"
        opacity="0.85"
      />
      <path d="M20 9.5 22.8 14.2 28 15 24.6 19.2 25.4 24.2 20 22.2 14.6 24.2 15.4 19.2 12 15 17.2 14.2 20 9.5Z" stroke={color} strokeWidth="0.6" opacity="0.6" />
      <circle cx="20" cy="20" r="2" fill={color} opacity="0.55" />
    </svg>
  )
}

/** Slim corner bracket with a curl — frames cards and the opening scene. */
export function CornerCurl({ className = '', color = 'rgba(182,154,96,0.6)' }) {
  return (
    <svg viewBox="0 0 56 56" className={className} fill="none" aria-hidden="true">
      <path d="M1 24V6a5 5 0 0 1 5-5h18" stroke={color} strokeWidth="0.9" strokeLinecap="round" />
      <path
        d="M9 30V14a5 5 0 0 1 5-5h16c5.5 0 9 3 9 7s-3.4 6.5-8 6.5"
        stroke={color}
        strokeWidth="0.65"
        strokeLinecap="round"
        opacity="0.8"
      />
      <circle cx="30.5" cy="21.5" r="1.5" stroke={color} strokeWidth="0.6" opacity="0.8" />
    </svg>
  )
}

/** Vertical botanical border used down the sides of the invitation card. */
export function VineEdge({ className = '', color = 'rgba(182,154,96,0.5)' }) {
  return (
    <svg viewBox="0 0 24 300" className={className} fill="none" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M12 2c0 40 8 60 8 90s-8 44-8 74 8 40 8 66-6 44-6 66"
        stroke={color}
        strokeWidth="0.7"
        strokeLinecap="round"
      />
      {[
        [40, 1],
        [96, 0],
        [152, 0],
        [208, 0],
        [262, 0],
      ].map(([y, i]) => (
        <g key={y} opacity={0.55}>
          <path
            d={`M${14 + (i ? 0 : 4)} ${y}c10-6 16-14 17-24-9 1-15 6-17 24Z`}
            stroke={color}
            strokeWidth="0.55"
            fill="none"
          />
          <path
            d={`M${10 - (i ? 0 : 4)} ${y + 22}c-9-5-14-12-15-21 8 1 13 5 15 21Z`}
            stroke={color}
            strokeWidth="0.55"
            fill="none"
          />
        </g>
      ))}
    </svg>
  )
}

/** Arch outline (used to inset the invitation card border). */
export function ArchOutline({ className = '', color = 'rgba(182,154,96,0.55)', inset = 10 }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className={className} viewBox="0 0 300 470" fill="none" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={`arch-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="45%" stopColor={color} stopOpacity="0.95" />
          <stop offset="100%" stopColor={color} stopOpacity="0.4" />
        </linearGradient>
      </defs>
      <path
        d={`M${inset} 460 V150 A${150 - inset} ${150 - inset} 0 0 1 ${300 - inset} 150 V460 Z`}
        stroke={`url(#arch-${id})`}
        strokeWidth="0.9"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d={`M${inset + 7} 460 V150 A${143 - inset} ${143 - inset} 0 0 1 ${293 - inset} 150 V460`}
        stroke={color}
        strokeOpacity="0.32"
        strokeWidth="0.6"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}
