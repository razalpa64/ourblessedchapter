import { motion, useReducedMotion } from 'framer-motion'
import { Globe, Heart, RotateCcw } from 'lucide-react'
import { credits, wedding } from '../data/wedding'
import { CornerCurl, Divider, Flourish, Motif } from './Ornaments'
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
      className="lazy-section paper-green relative isolate overflow-hidden px-4 py-16 sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_50%,rgba(182,154,96,0.11),transparent_72%)]" />
        <img
          src="/media/floral-wreath-light.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute left-1/2 top-[6%] w-[136vw] max-w-[740px] -translate-x-1/2 opacity-[0.14] sm:w-[56vw] sm:max-w-[820px]"
        />
        <img
          src="/media/floral-garland-dark.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute -bottom-[4%] -left-[8%] w-[58vw] max-w-[340px] -rotate-90 opacity-[0.4] sm:-left-[3%] sm:w-[27vw] sm:max-w-[440px]"
        />
        <img
          src="/media/floral-garland-dark.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute -right-[8%] -top-[3%] w-[56vw] max-w-[320px] rotate-90 opacity-[0.38] sm:-right-[3%] sm:w-[26vw] sm:max-w-[420px]"
        />
      </div>

      <GoldMotes count={12} />
      <Petals count={7} variant="light" size={[14, 28]} />

      <div className="relative mx-auto w-full max-w-[37rem]">
        <Reveal y={20}>
          <div className="relative flex flex-col items-center border border-gold/25 bg-black/20 px-5 py-10 text-center shadow-[0_28px_64px_-32px_rgba(0,0,0,0.75)] backdrop-blur-[2px] sm:px-10 sm:py-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[6px] border border-gold/10"
            />
            <CornerCurl className="absolute -left-[2px] -top-[2px] h-7 w-7 text-gold/55" />
            <CornerCurl className="absolute -right-[2px] -top-[2px] h-7 w-7 text-gold/55 [transform:scaleX(-1)]" />
            <CornerCurl className="absolute -bottom-[2px] -left-[2px] h-7 w-7 text-gold/55 [transform:scaleY(-1)]" />
            <CornerCurl className="absolute -bottom-[2px] -right-[2px] h-7 w-7 text-gold/55 [transform:scale(-1)]" />

            <motion.div
              className="inline-flex items-center justify-center"
              animate={reduce ? {} : { rotate: 360 }}
              transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
            >
              <Motif className="h-6 w-6 text-gold/75" />
            </motion.div>

            <Reveal delay={0.06} y={14} className="mt-5">
              <h2
                className="font-serif font-light leading-[1.2] text-ivory"
                style={{ fontSize: 'clamp(1.55rem, 6.2vw, 2.45rem)', letterSpacing: '0.045em' }}
              >
                Two Hearts, <span className="italic text-champagne/95">One Journey</span>
              </h2>
            </Reveal>

            <Reveal delay={0.12} y={10} className="mt-4 w-full">
              <Flourish className="mx-auto h-3 w-[9rem] text-gold/80" />
            </Reveal>

            {/* Balanced two-line Prophetic Nikah Dua */}
            <Reveal delay={0.18} y={12} className="mt-5 w-full">
              <p
                dir="rtl"
                lang="ar"
                className="mx-auto font-arabic leading-[2.05] text-champagne"
                style={{ fontSize: 'clamp(1.04rem, 4.1vw, 1.38rem)', textWrap: 'balance' }}
              >
                <span className="block">{wedding.arabic.duaLines[0]}</span>
                <span className="block">{wedding.arabic.duaLines[1]}</span>
              </p>
              <p className="mx-auto mt-3 max-w-[32ch] font-serif text-[clamp(0.86rem,3.2vw,1rem)] italic leading-[1.75] text-champagne/72">
                “{wedding.arabic.duaTranslation}”
              </p>
            </Reveal>

            <Reveal delay={0.24} y={10} className="mt-6 w-full">
              <Divider max="max-w-[8rem] mx-auto" color="rgba(182,154,96,0.5)" />
            </Reveal>

            <Reveal delay={0.3} y={12} className="mt-6">
              {wedding.couples.map((c, i) => (
                <span key={c.id} className="flex flex-col items-center">
                  {i > 0 && (
                    <span aria-hidden="true" className="my-2 flex items-center gap-2.5 text-gold/70">
                      <span className="h-px w-8 bg-gold/40" />
                      <span className="font-serif text-[0.7rem] italic">◆</span>
                      <span className="h-px w-8 bg-gold/40" />
                    </span>
                  )}
                  <p
                    className="font-display text-champagne"
                    style={{ fontSize: 'clamp(1.1rem, 4.7vw, 1.7rem)', letterSpacing: '0.12em', lineHeight: 1.6 }}
                  >
                    {c.brideDisplay}{' '}
                    <span className="font-script text-gold" style={{ letterSpacing: 0, fontSize: '1.2em' }}>
                      &amp;
                    </span>{' '}
                    {c.groomDisplay}
                  </p>
                </span>
              ))}
              <p className="mt-3 font-sans text-[0.58rem] uppercase tracking-[0.44em] text-champagne/70">
                {wedding.date.numeric}
              </p>
            </Reveal>

            <motion.div
              className="mt-5"
              initial={reduce ? false : { opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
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
              <Reveal delay={0.36} y={8} className="mt-6">
                <button
                  type="button"
                  onClick={onReplay}
                  className="btn-gold min-h-[44px] px-5 py-2 text-[0.54rem]"
                >
                  <RotateCcw className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
                  <span className="relative z-10">{wedding.texts.replay}</span>
                </button>
              </Reveal>
            )}
          </div>
        </Reveal>

        {/* studio credit — site & socials for guests who want one of their own */}
        <Reveal delay={0.44} y={12} className="mt-9 sm:mt-11">
          <div className="flex flex-col items-center gap-3 text-center">
            <span aria-hidden="true" className="flex items-center gap-3 text-gold/50">
              <span className="h-px w-9 bg-gold/25" />
              <span className="font-serif text-[0.6rem] italic">◆</span>
              <span className="h-px w-9 bg-gold/25" />
            </span>

            <p className="font-sans text-[0.5rem] uppercase tracking-[0.4em] text-champagne/55">
              {credits.eyebrow}
            </p>
            <p
              className="font-display text-gold"
              style={{ fontSize: 'clamp(0.74rem, 3vw, 0.88rem)', letterSpacing: '0.34em' }}
            >
              {credits.studio.toUpperCase()}
            </p>

            <div className="mt-1 flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
              <a
                href={credits.site}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-2 font-sans text-[0.54rem] uppercase tracking-[0.22em] text-champagne/75 transition-colors duration-300 hover:text-champagne"
              >
                <Globe
                  className="h-3.5 w-3.5 text-gold/85 transition-colors duration-300 group-hover:text-gold"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="underline decoration-gold/40 decoration-1 underline-offset-4">
                  {credits.siteLabel}
                </span>
              </a>
              <a
                href={credits.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-2 font-sans text-[0.54rem] uppercase tracking-[0.22em] text-champagne/75 transition-colors duration-300 hover:text-champagne"
              >
                <InstagramGlyph className="h-3.5 w-3.5 text-gold/85 transition-colors duration-300 group-hover:text-gold" />
                <span className="underline decoration-gold/40 decoration-1 underline-offset-4">
                  {credits.instagramHandle}
                </span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  )
}

/* lucide dropped brand icons — hand-drawn Instagram glyph, stroke-matched */
function InstagramGlyph({ className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}
