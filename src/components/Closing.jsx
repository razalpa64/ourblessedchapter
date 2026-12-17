import { motion, useReducedMotion } from 'framer-motion'
import { Heart, RotateCcw } from 'lucide-react'
import { wedding } from '../data/wedding'
import { Divider, Flourish, Motif } from './Ornaments'
import { Reveal } from './Reveal'
import Petals from './Petals'
import GoldMotes from './GoldMotes'

/**
 * SECTION 5 — the closing blessing & optional envelope replay.
 */
export default function Closing({ onReplay }) {
  const reduce = useReducedMotion()

  return (
    <footer
      id="closing"
      className="paper-green relative isolate overflow-hidden px-5 py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_20%,rgba(88,110,86,0.24),transparent_65%)]" />
        <img
          src="/media/floral-wreath-light.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute left-1/2 top-[4%] w-[136vw] max-w-[760px] -translate-x-1/2 opacity-[0.17] sm:w-[54vw]"
        />
        <img
          src="/media/floral-garland-dark.png"
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute -bottom-[4%] -left-[8%] w-[60vw] max-w-[360px] -rotate-90 opacity-[0.42] sm:-left-[2%] sm:w-[24vw]"
        />
        <img
          src="/media/floral-garland-dark.png"
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute -right-[8%] -top-[3%] w-[58vw] max-w-[340px] rotate-90 opacity-[0.38] sm:-right-[2%] sm:w-[23vw]"
        />
      </div>

      <GoldMotes count={12} />
      <Petals count={8} variant="light" size={[14, 30]} />

      <div className="relative mx-auto flex w-full max-w-[34rem] flex-col items-center text-center">
        <Reveal y={18}>
          <Motif className="h-7 w-7 text-gold/70" />
        </Reveal>

        <Reveal delay={0.08} y={20} className="mt-7">
          <h2
            className="font-serif font-light leading-[1.25] text-ivory"
            style={{ fontSize: 'clamp(1.65rem, 6.6vw, 2.6rem)', letterSpacing: '0.05em' }}
          >
            Two Hearts, <span className="italic text-champagne/95">One Journey</span>
          </h2>
        </Reveal>

        <Reveal delay={0.14} y={16} className="mt-6 w-full">
          <p
            dir="rtl"
            lang="ar"
            className="mx-auto max-w-[26ch] font-arabic leading-[2.05] text-gold/90"
            style={{ fontSize: 'clamp(1.06rem, 4.3vw, 1.38rem)' }}
          >
            {wedding.arabic.dua}
          </p>
          <p className="mx-auto mt-2.5 max-w-[34ch] font-serif text-[clamp(0.88rem,3.3vw,1.02rem)] italic leading-[1.85] text-champagne/72">
            “{wedding.arabic.duaTranslation}”
          </p>
        </Reveal>

        <Reveal delay={0.24} y={14} className="mt-9 w-full">
          <Flourish className="mx-auto h-3 w-[9.5rem] text-gold/80" />
        </Reveal>

        <Reveal delay={0.3} y={18} className="mt-9">
          <p
            className="font-display text-ivory"
            style={{ fontSize: 'clamp(1.04rem, 4.2vw, 1.42rem)', letterSpacing: '0.18em' }}
          >
            {wedding.brideDisplay}
          </p>
          <p className="mt-1 font-serif text-[0.86rem] italic text-champagne/65">
            {wedding.brideParents}
          </p>

          <p className="my-2.5 font-serif text-[0.95rem] italic text-gold">&amp;</p>

          <p
            className="font-display text-ivory"
            style={{ fontSize: 'clamp(1.04rem, 4.2vw, 1.42rem)', letterSpacing: '0.18em' }}
          >
            {wedding.groomDisplay}
          </p>
          <p className="mt-1 font-serif text-[0.86rem] italic text-champagne/65">
            {wedding.groomParents}
          </p>
        </Reveal>

        <Reveal delay={0.36} y={12} className="mt-8 w-full">
          <Divider max="max-w-[7rem] mx-auto" color="rgba(182,154,96,0.55)" />
        </Reveal>

        <Reveal delay={0.42} y={10} className="mt-6">
          <p className="font-sans text-[0.62rem] uppercase tracking-[0.5em] text-champagne/75">
            {wedding.date.numeric}
          </p>
        </Reveal>

        <motion.div
          className="mt-8"
          initial={reduce ? false : { opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            animate={reduce ? {} : { scale: [1, 1.16, 1] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Heart
              className="h-4 w-4 text-gold"
              strokeWidth={1.3}
              fill="currentColor"
              fillOpacity={0.35}
              aria-hidden="true"
            />
          </motion.div>
        </motion.div>

        {onReplay && (
          <Reveal delay={0.48} y={10} className="mt-9">
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex min-h-[44px] items-center gap-2 border border-gold/35 px-5 py-2.5 font-sans text-[0.54rem] uppercase tracking-[0.26em] text-champagne/70 transition-colors duration-300 hover:border-gold/75 hover:text-ivory"
            >
              <RotateCcw className="h-3 w-3 text-gold/80" strokeWidth={1.5} aria-hidden="true" />
              {wedding.texts.replay}
            </button>
          </Reveal>
        )}
      </div>
    </footer>
  )
}
