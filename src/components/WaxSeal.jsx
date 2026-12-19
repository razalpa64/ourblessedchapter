import { useId } from 'react'

/**
 * Hand-pressed antique-gold wax seal with the couple's initials.
 * Pure SVG: organic wax disc, bevelled botanical ring, embossed monogram.
 */
export default function WaxSeal({
  size = 104,
  className = '',
  left = 'S',
  right = 'F',
  initials,
  cracked = false,
}) {
  const raw = useId().replace(/:/g, '')
  const ids = {
    wax: `wax-${raw}`,
    rim: `rim-${raw}`,
    emboss: `emb-${raw}`,
    rough: `rough-${raw}`,
    shade: `shade-${raw}`,
  }

  /* 1–4 embossed initials — two couples share the seal (S·F · S·A) */
  const letters = Array.isArray(initials) && initials.length ? initials : [left, right]
  const n = letters.length
  const letterSize = n <= 2 ? 27 : n === 3 ? 21 : 17
  const step = n <= 2 ? 25 : n === 3 ? 15 : 12.5
  const letterXs = letters.map((_, i) => 60 + (i - (n - 1) / 2) * step)
  const letterY = 60 + letterSize * 0.34
  const dots = letterXs.slice(0, -1).map((x, i) => (x + letterXs[i + 1]) / 2)

  const discPath =
    'M107.17 60.00C107.18 62.84 106.83 65.74 106.25 68.52C105.67 71.29 104.85 74.10 103.70 76.68C102.55 79.26 101.04 81.76 99.35 84.00C97.65 86.23 95.57 88.22 93.51 90.09C91.44 91.95 89.22 93.60 86.97 95.18C84.72 96.76 82.45 98.33 80.00 99.56C77.56 100.80 74.95 101.95 72.30 102.59C69.65 103.22 66.80 103.40 64.08 103.38C61.37 103.36 58.68 102.80 56.01 102.46C53.33 102.13 50.79 101.71 48.05 101.38C45.30 101.04 42.41 101.02 39.55 100.46C36.68 99.91 33.47 99.35 30.84 98.04C28.20 96.72 25.61 94.80 23.73 92.57C21.85 90.34 20.58 87.39 19.58 84.65C18.58 81.91 18.21 78.91 17.73 76.13C17.25 73.35 16.96 70.66 16.71 67.97C16.45 65.28 16.15 62.65 16.17 60.00C16.18 57.35 16.35 54.66 16.80 52.05C17.24 49.43 17.98 46.84 18.85 44.30C19.71 41.76 20.74 39.24 21.98 36.81C23.21 34.38 24.56 31.89 26.26 29.70C27.95 27.51 29.94 25.38 32.13 23.65C34.33 21.92 36.89 20.54 39.44 19.33C41.98 18.11 44.69 17.24 47.40 16.37C50.11 15.51 52.85 14.66 55.68 14.13C58.52 13.60 61.52 13.04 64.40 13.21C67.28 13.38 70.33 14.00 72.95 15.16C75.57 16.33 77.99 18.33 80.11 20.22C82.23 22.11 83.87 24.51 85.68 26.51C87.49 28.50 89.10 30.36 90.98 32.18C92.86 34.01 95.01 35.54 96.95 37.47C98.88 39.40 101.05 41.41 102.58 43.75C104.12 46.09 105.39 48.79 106.16 51.50C106.92 54.21 107.15 57.16 107.17 60.00Z'

  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label={`Wax seal stamped with the initials ${letters.join(' ')}`}
    >
      <defs>
        <radialGradient id={ids.wax} cx="35%" cy="28%" r="80%">
          <stop offset="0%" stopColor="#E4CA96" />
          <stop offset="30%" stopColor="#C7A66B" />
          <stop offset="65%" stopColor="#A8864B" />
          <stop offset="100%" stopColor="#77572A" />
        </radialGradient>
        <radialGradient id={ids.rim} cx="50%" cy="50%" r="50%">
          <stop offset="70%" stopColor="#6C4F26" stopOpacity="0" />
          <stop offset="91%" stopColor="#573D1A" stopOpacity="0.44" />
          <stop offset="100%" stopColor="#3E2A0F" stopOpacity="0.6" />
        </radialGradient>
        <linearGradient id={ids.emboss} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5E411B" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#846230" stopOpacity="0.62" />
        </linearGradient>
        <linearGradient id={ids.shade} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#FFF6DF" stopOpacity="0.52" />
          <stop offset="44%" stopColor="#FFF4DC" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#2F1E09" stopOpacity="0.24" />
        </linearGradient>
        <filter id={ids.rough} x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="11" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>

      <g filter={`url(#${ids.rough})`}>
        <path d={discPath} fill={`url(#${ids.wax})`} />
        <path d={discPath} fill={`url(#${ids.rim})`} />
      </g>

      <path d={discPath} fill={`url(#${ids.shade})`} opacity="0.52" />

      {/* stamped inner rim & subtle pearl dots */}
      <ellipse cx="60" cy="60" rx="34.5" ry="34" fill="none" stroke="#5E431D" strokeOpacity="0.28" strokeWidth="1.2" />
      <ellipse cx="60" cy="60" rx="30.5" ry="30" fill="none" stroke="#FFF3D6" strokeOpacity="0.24" strokeWidth="0.85" />
      <path d="M60 25.5v6M60 88.5v6M25.5 60h5.5M89 60h5.5" stroke="#5E431D" strokeOpacity="0.2" strokeWidth="0.8" />

      {/* embossed initials */}
      <g textAnchor="middle" fontFamily="'Playfair Display', Georgia, serif">
        {letters.map((ch, i) => (
          <text
            key={`s-${i}`}
            x={letterXs[i]}
            y={letterY + 1.3}
            fontSize={letterSize}
            letterSpacing="0.5"
            fill="#FFF5DA"
            opacity="0.38"
            transform="translate(0,1.3)"
          >
            {ch}
          </text>
        ))}
        {letters.map((ch, i) => (
          <text
            key={`e-${i}`}
            x={letterXs[i]}
            y={letterY}
            fontSize={letterSize}
            letterSpacing="0.5"
            fill={`url(#${ids.emboss})`}
          >
            {ch}
          </text>
        ))}
        {dots.map((x, i) => (
          <text
            key={`d-${i}`}
            x={x}
            y={letterY - 0.3}
            fontSize={n <= 2 ? 11 : 8}
            fontStyle="italic"
            fill={`url(#${ids.emboss})`}
            opacity="0.85"
          >
            ·
          </text>
        ))}
      </g>

      {/* specular highlight */}
      <ellipse cx="45" cy="33" rx="16" ry="9.5" fill="#FFF8E6" opacity="0.14" transform="rotate(-24 45 33)" />

      {/* hairline wax crack when unsealing */}
      {cracked && (
        <g>
          <path
            d="M62 14 L56 29 L64 44 L55 60 L63 75 L57 90 L61 103"
            stroke="#3C270D"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M62.8 14 L56.8 29 L64.8 44 L55.8 60 L63.8 75 L57.8 90 L61.8 103"
            stroke="#FFF2CF"
            strokeOpacity="0.6"
            strokeWidth="0.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}
    </svg>
  )
}
