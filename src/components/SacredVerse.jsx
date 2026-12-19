import { motion, useReducedMotion } from 'framer-motion'
import { wedding } from '../data/wedding'
import { CornerCurl, Divider, Flourish, Motif } from './Ornaments'
import { Reveal } from './Reveal'
import GoldMotes from './GoldMotes'
import Petals from './Petals'

/**
 * Poetic Quranic interlude (Surah Ar-Rum 30:21) framed in a candlelit
 * botanical sanctuary between the invitation card and the countdown.
 */
export default function SacredVerse() {
  const reduce = useReducedMotion()

  return (
    <section
      aria-label="Quranic verse on marriage"
      className="relative isolate px-4 pb-0 pt-8 sm:pb-2 sm:pt-12"
    >
      {/* ambient radial candlelight & flanking botanicals (seamless over continuous paper) */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(65%_55%_at_50%_50%,rgba(182,154,96,0.12),transparent_72%)]" />
        <img
          src="/media/floral-wreath-light.webp"
          alt=""
          loading="lazy"
          className="absolute inset-x-0 top-1/2 mx-auto w-[120vw] max-w-[640px] -translate-y-1/2 opacity-[0.10] sm:w-[46vw]"
        />
        <img
          src="/media/floral-garland-dark.png"
          alt=""
          loading="lazy"
          className="absolute -left-[8%] top-[8%] w-[48vw] max-w-[290px] opacity-[0.36] sm:-left-[2%] sm:w-[21vw]"
        />
      </div>

      <GoldMotes count={14} className="opacity-80" />
      <Petals count={6} variant="light" size={[14, 28]} />

      <div className="relative mx-auto max-w-[39rem]">
        <Reveal y={22}>
          <div className="relative border border-gold/30 bg-black/25 px-5 py-11 text-center shadow-[0_28px_64px_-32px_rgba(0,0,0,0.75)] backdrop-blur-[2px] sm:px-12 sm:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[6px] border border-gold/12"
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
              <Motif className="h-7 w-7 text-gold/80" />
            </motion.div>

            {/* Arabic Quranic verse — balanced into symmetrical poetic clauses */}
            <Reveal delay={0.08} y={14} className="mt-7">
              <p
                dir="rtl"
                lang="ar"
                className="mx-auto font-arabic leading-[2.25] text-[#F1E7D2]"
                style={{
                  fontSize: 'clamp(1.2rem, 4.8vw, 1.8rem)',
                  textWrap: 'balance',
                  textShadow: '0 2px 18px rgba(0,0,0,0.5)',
                }}
              >
                <span className="block">{wedding.arabic.ayahLines[0]}</span>
                <span className="block mt-1">{wedding.arabic.ayahLines[1]}</span>
              </p>
            </Reveal>

            <Reveal delay={0.16} y={10} className="mt-5">
              <Flourish className="mx-auto h-3 w-[9.5rem] text-gold/80" />
            </Reveal>

            {/* English meaning */}
            <Reveal delay={0.24} y={12} className="mt-5">
              <p className="mx-auto max-w-[40ch] font-serif text-[clamp(1rem,3.9vw,1.26rem)] italic leading-[1.9] text-ivory/95">
                “{wedding.arabic.ayahTranslation}”
              </p>
            </Reveal>

            <Reveal delay={0.32} y={8} className="mt-6 flex flex-col items-center gap-3">
              <Divider max="max-w-[7rem]" color="rgba(182,154,96,0.5)" />
              <p className="eyebrow font-caps text-gold" style={{ fontSize: '0.64rem', letterSpacing: '0.32em' }}>
                {wedding.arabic.ayahRef}
              </p>
            </Reveal>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
