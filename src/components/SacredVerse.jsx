import { motion, useReducedMotion } from 'framer-motion'
import { wedding } from '../data/wedding'
import { CornerCurl, Divider, Flourish, Motif } from './Ornaments'
import { Reveal } from './Reveal'
import GoldMotes from './GoldMotes'

const EASE = [0.22, 1, 0.36, 1]

/**
 * Poetic Quranic interlude (Surah Ar-Rum 30:21) framed in a quiet
 * candlelit sanctuary between the invitation card and the countdown.
 */
export default function SacredVerse() {
  const reduce = useReducedMotion()

  return (
    <section
      aria-label="Quranic verse on marriage"
      className="paper-green relative isolate overflow-hidden px-4 py-16 sm:py-24"
    >
      {/* ambient radial candlelight */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_50%,rgba(182,154,96,0.12),transparent_72%)]" />
      </div>

      <GoldMotes count={10} className="opacity-70" />

      <div className="relative mx-auto max-w-[38rem]">
        <Reveal y={22}>
          <div className="relative border border-gold/25 bg-black/20 px-5 py-11 text-center shadow-[0_28px_64px_-32px_rgba(0,0,0,0.75)] backdrop-blur-[2px] sm:px-10 sm:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[6px] border border-gold/10"
            />
            <CornerCurl className="absolute -left-[2px] -top-[2px] h-7 w-7 text-gold/55" />
            <CornerCurl className="absolute -right-[2px] -top-[2px] h-7 w-7 text-gold/55 [transform:scaleX(-1)]" />
            <CornerCurl className="absolute -bottom-[2px] -left-[2px] h-7 w-7 text-gold/55 [transform:scaleY(-1)]" />
            <CornerCurl className="absolute -bottom-[2px] -right-[2px] h-7 w-7 text-gold/55 [transform:scale(-1)]" />

            {/* slowly rotating geometric rosette */}
            <motion.div
              className="mx-auto inline-flex items-center justify-center"
              animate={reduce ? {} : { rotate: 360 }}
              transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
            >
              <Motif className="h-7 w-7 text-gold/75" />
            </motion.div>

            {/* Arabic Quranic verse */}
            <Reveal delay={0.1} y={14} className="mt-7">
              <p
                dir="rtl"
                lang="ar"
                className="mx-auto max-w-[26ch] font-arabic leading-[2.15] text-champagne"
                style={{ fontSize: 'clamp(1.18rem, 4.8vw, 1.65rem)' }}
              >
                {wedding.arabic.ayah}
              </p>
            </Reveal>

            <Reveal delay={0.2} y={10} className="mt-5">
              <Flourish className="mx-auto h-3 w-[9rem] text-gold/75" />
            </Reveal>

            {/* English meaning */}
            <Reveal delay={0.28} y={12} className="mt-5">
              <p className="mx-auto max-w-[38ch] font-serif text-[clamp(0.95rem,3.4vw,1.12rem)] italic leading-[1.85] text-ivory/85">
                “{wedding.arabic.ayahTranslation}”
              </p>
            </Reveal>

            <Reveal delay={0.36} y={8} className="mt-6 flex flex-col items-center gap-3">
              <Divider max="max-w-[7rem]" color="rgba(182,154,96,0.45)" />
              <p className="eyebrow text-gold/85">{wedding.arabic.ayahRef}</p>
            </Reveal>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
