import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { CalendarCheck, CalendarPlus, MapPin } from 'lucide-react'
import { wedding } from '../data/wedding'
import { downloadWeddingCalendar } from '../utils/calendar'
import { CornerCurl, Divider, Flourish, Motif, Sprig, VineEdge } from './Ornaments'
import { Reveal, RevealGate } from './Reveal'
import Petals from './Petals'
import GoldMotes from './GoldMotes'

const EASE = [0.22, 1, 0.36, 1]

/**
 * SECTION 2 — the invitation itself.
 * An ivory, arch-topped heirloom card laid on the forest-green table,
 * crowned with hand-illustrated garden roses & jasmine and framed by
 * cinematic typographic choreography.
 */
export default function InvitationCard({ revealed }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const [saved, setSaved] = useState(false)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })

  const drift1 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, -40])
  const drift2 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-30, 50])
  const drift3 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [24, -28])
  const spin = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-4, 4])
  const cardFloralA = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [18, -18])
  const cardFloralB = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-14, 16])

  const onSaveDate = () => {
    downloadWeddingCalendar()
    setSaved(true)
    window.setTimeout(() => setSaved(false), 2600)
  }

  return (
    <section
      ref={ref}
      id="invitation"
      tabIndex={-1}
      aria-labelledby="invitation-title"
      className="relative isolate px-4 pb-4 pt-12 outline-none sm:px-8 sm:pb-8 sm:pt-20"
    >
      {/* backdrop botanicals & warm candlelight (no edge-clipped gradients) */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <motion.img decoding="async"
          src="/media/floral-wreath-light.webp"
          alt=""
          style={{ y: drift1 }}
          className="absolute left-1/2 top-[2%] w-[128vw] max-w-[820px] -translate-x-1/2 opacity-[0.14] sm:top-[-2%] sm:w-[56vw]"
        />
        <motion.img decoding="async"
          src="/media/floral-garland-dark.webp"
          alt=""
          style={{ y: drift2 }}
          className="absolute -left-[12%] top-[16%] w-[68vw] max-w-[420px] opacity-[0.42] sm:-left-[3%] sm:top-[16%] sm:w-[30vw] sm:max-w-[460px]"
        />
        <motion.img decoding="async"
          src="/media/floral-garland-dark.webp"
          alt=""
          style={{ y: drift3, rotate: 180 }}
          className="absolute -right-[12%] bottom-[8%] w-[68vw] max-w-[420px] opacity-[0.4] sm:-right-[3%] sm:bottom-[10%] sm:w-[30vw] sm:max-w-[460px]"
        />
        <motion.img decoding="async"
          src="/media/floral-bloom-light.webp"
          alt=""
          style={{ y: drift3, rotate: spin }}
          className="absolute left-[6%] top-[6%] w-[28vw] max-w-[160px] opacity-[0.10] sm:left-[10%] sm:w-[14vw] sm:max-w-[220px] sm:opacity-[0.16]"
        />
        {/* desktop-only flank fillers — staggered mid-height garlands for the wide sides */}
        <img
          src="/media/floral-garland-dark.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute -right-[4%] top-[34%] hidden w-[26vw] max-w-[420px] rotate-180 opacity-[0.34] sm:block sm:w-[28vw]"
        />
        <img
          src="/media/floral-garland-dark.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute -left-[4%] top-[58%] hidden w-[24vw] max-w-[400px] opacity-[0.32] sm:block sm:w-[26vw]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(75%_45%_at_50%_28%,rgba(182,154,96,0.08),transparent_72%)]" />
      </div>

      <GoldMotes count={16} />
      <Petals count={10} variant="light" size={[14, 30]} />

      <div className="mx-auto flex w-full max-w-[42rem] flex-col items-center">
        {/* layered back sheet for archival paper depth */}
        <div className="relative w-full max-w-[35.5rem]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden translate-y-3.5 scale-[1.016] border border-gold/30 bg-white/[0.04] shadow-[0_36px_70px_-40px_rgba(0,0,0,0.65)] md:block"
            style={{ borderRadius: '999px 999px 10px 10px' }}
          />

          {/* ——— the heirloom card ——— */}
          <motion.article
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={revealed ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.9, ease: EASE }}
            className="paper-ivory relative w-full max-w-[35.5rem] shadow-card"
            style={{
              borderRadius: '999px 999px 10px 10px',
              paddingInline: 'clamp(1.2rem, 5.2vw, 2.9rem)',
              paddingTop: 'clamp(8.4rem, 31vw, 11.6rem)',
              paddingBottom: 'clamp(3.6rem, 11.5vw, 4.5rem)',
              willChange: 'transform, opacity',
              boxShadow:
                '0 0 0 1.5px rgba(58,52,26,0.85), 0 46px 95px -34px rgba(6, 12, 8, 0.76), 0 14px 34px -22px rgba(6, 12, 8, 0.52), inset 0 0 64px rgba(180,160,120,0.14)',
            }}
          >
            {/* inner double gold arch borders — dark outer keyline, gold edge, gold inner rule */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute border border-gold/60"
              style={{
                inset: 'clamp(0.5rem, 1.8vw, 0.85rem)',
                borderRadius: '999px 999px 5px 5px',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute border border-gold/30"
              style={{
                inset: 'clamp(0.85rem, 2.9vw, 1.3rem)',
                borderRadius: '999px 999px 3px 3px',
              }}
            />

            {/* subtle botanical vine edges flanking the inner straight walls */}
            <VineEdge className="pointer-events-none absolute bottom-16 left-5 hidden h-[42%] w-5 text-gold/30 sm:block" />
            <VineEdge className="pointer-events-none absolute bottom-16 right-5 hidden h-[42%] w-5 scale-x-[-1] text-gold/30 sm:block" />

            {/* soft paper shading + periodic warm champagne light sweep */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
              style={{ borderRadius: 'inherit' }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/50 via-transparent to-[#b9a883]/20" />
              {!reduce && (
                <motion.div
                  className="absolute inset-y-0 w-[52%]"
                  style={{
                    background:
                      'linear-gradient(105deg, transparent 0%, rgba(255,253,245,0.44) 50%, transparent 100%)',
                  }}
                  initial={{ x: '-140%' }}
                  animate={revealed ? { x: ['-140%', '250%'] } : { x: '-140%' }}
                  transition={{
                    duration: 2.2,
                    ease: 'easeInOut',
                    delay: 0.35,
                    repeat: Infinity,
                    repeatDelay: 9,
                  }}
                />
              )}
            </div>

            {/* ——— hand-painted anemone & jasmine clusters draped over the arch ——— */}
            <motion.img decoding="async"
              src="/media/floral-cluster-top-left.webp"
              alt=""
              aria-hidden="true"
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={
                revealed
                  ? {
                      opacity: 1,
                      scale: 1,
                      rotate: reduce ? 0 : [-0.4, 0.4, -0.4],
                    }
                  : {}
              }
              transition={{
                opacity: { duration: 0.9, ease: EASE, delay: 0.15 },
                scale: { duration: 1, ease: EASE, delay: 0.15 },
                rotate: { duration: 12, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="pointer-events-none absolute -left-[7%] -top-[5%] w-[58%] max-w-[21rem] drop-shadow-[0_10px_18px_rgba(40,36,14,0.28)] sm:-left-[6%] sm:-top-[4%]"
              style={{ y: cardFloralA }}
            />
            {/* ——— centred anemone crest filling the arch dome ——— */}
            <motion.img decoding="async"
              src="/media/floral-sprig.webp"
              alt=""
              aria-hidden="true"
              initial={reduce ? false : { opacity: 0, y: -8 }}
              animate={revealed ? { opacity: 0.97, y: 0 } : {}}
              transition={{ duration: 1.1, ease: EASE, delay: 0.3 }}
              className="pointer-events-none absolute inset-x-0 top-[1%] mx-auto w-[52%] max-w-[17rem] -rotate-2 drop-shadow-[0_8px_14px_rgba(40,36,14,0.22)]"
            />
            <motion.img decoding="async"
              src="/media/floral-sprig.webp"
              alt=""
              aria-hidden="true"
              initial={reduce ? false : { opacity: 0 }}
              animate={revealed ? { opacity: 1 } : {}}
              transition={{ duration: 1, ease: EASE, delay: 0.4 }}
              className="pointer-events-none absolute -right-[6%] top-[2.5%] w-[34%] max-w-[12rem] -rotate-6 drop-shadow-[0_8px_14px_rgba(40,36,14,0.22)]"
            />
            <motion.img
              src="/media/floral-cluster-bottom-right.webp"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={
                revealed
                  ? {
                      opacity: 1,
                      scale: 1,
                      rotate: reduce ? 0 : [0.35, -0.35, 0.35],
                    }
                  : {}
              }
              transition={{
                opacity: { duration: 0.9, ease: EASE, delay: 0.3 },
                scale: { duration: 1, ease: EASE, delay: 0.3 },
                rotate: { duration: 13, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="pointer-events-none absolute -bottom-[4%] -right-[3%] w-[58%] max-w-[21.5rem] drop-shadow-[0_10px_18px_rgba(40,36,14,0.28)] sm:-bottom-[3%] sm:-right-[7%]"
              style={{
                y: cardFloralB,
                /* the art file has foliage flush against its canvas TOP and RIGHT
                   edges (alpha 255) — feather both so no hard cut lines show
                   through the bouquet; left edge lightly (stems, alpha ~180);
                   bottom already fades to transparent in the art itself */
                WebkitMaskImage:
                  'linear-gradient(to bottom, transparent 0%, #000 16%), linear-gradient(to right, transparent 0%, #000 5%, #000 89%, transparent 100%)',
                maskImage:
                  'linear-gradient(to bottom, transparent 0%, #000 16%), linear-gradient(to right, transparent 0%, #000 5%, #000 89%, transparent 100%)',
                WebkitMaskComposite: 'source-in',
                maskComposite: 'intersect',
              }}
            />

            {/* subtle watermarked botanical wreath behind couple names */}
            <img decoding="async"
              src="/media/floral-wreath-gold.webp"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-[23%] mx-auto w-[84%] max-w-[27rem] opacity-[0.075] mix-blend-multiply"
            />

            <div className="relative flex flex-col items-center text-center">
              {/* ABOVE-THE-FOLD REVEAL (fast tight stagger so card is alive right as curtain clears) */}
              <RevealGate active={revealed} eager>
                {/* bismillah + English meaning */}
                <Reveal delay={0.04} y={8} duration={0.75} className="relative">
                  <p
                    dir="rtl"
                    lang="ar"
                    className="font-arabic text-goldMuted"
                    style={{
                      fontSize: 'clamp(1.06rem, 4.7vw, 1.6rem)',
                      lineHeight: 2,
                      letterSpacing: '0.01em',
                    }}
                  >
                    {wedding.arabic.bismillah}
                  </p>
                  <p className="mt-0.5 font-serif text-[0.74rem] italic tracking-[0.04em] text-darkOlive/55">
                    {wedding.arabic.bismillahMeaning}
                  </p>
                </Reveal>

                <Reveal delay={0.08} y={6} duration={0.7} className="mt-3 w-full">
                  <Divider max="max-w-[9.5rem] mx-auto" />
                </Reveal>

                <Reveal delay={0.12} y={6} duration={0.7} className="mt-5">
                  <p
                    className="eyebrow font-caps text-darkOlive/60"
                    style={{ fontSize: 'clamp(0.57rem, 2.7vw, 0.7rem)', letterSpacing: '0.42em' }}
                  >
                    {wedding.texts.withFamilies}
                  </p>
                </Reveal>

                {/* ——— the two couples of the day ——— */}
                <Couple
                  couple={wedding.couples[0]}
                  delay={0.2}
                  as="h1"
                  titleId="invitation-title"
                  reduce={reduce}
                  revealed={revealed}
                />

                {/* stronger break between the two couple units */}
                <Reveal delay={0.26} y={6} duration={0.7} className="mt-9 w-full">
                  <Divider max="max-w-[7.5rem] mx-auto" color="rgba(182,154,96,0.55)" />
                </Reveal>

                <Couple
                  couple={wedding.couples[1]}
                  delay={0.32}
                  as="h2"
                  reduce={reduce}
                  revealed={revealed}
                />

                <Reveal delay={0.38} y={10} duration={0.75} className="mt-5 w-full">
                  <p className="mx-auto max-w-[26ch] font-serif text-[clamp(0.94rem,3.5vw,1.1rem)] italic leading-relaxed text-darkOlive/80">
                    {wedding.texts.request}
                  </p>
                </Reveal>

                <Reveal delay={0.42} y={8} duration={0.75} className="mt-6 w-full">
                  <Flourish className="mx-auto h-3 w-[10rem] text-gold" />
                </Reveal>

                {/* ——— date & schedule architectural plaque ——— */}
                <Reveal delay={0.46} y={10} duration={0.8} className="mt-6 w-full">
                  <div className="relative mx-auto max-w-[26.5rem] border border-gold/35 bg-white/35 px-2.5 py-4 shadow-[inset_0_0_24px_rgba(182,154,96,0.08)] sm:px-5">
                    <CornerCurl className="pointer-events-none absolute left-1 top-1 h-4 w-4 text-gold/45" />
                    <CornerCurl className="pointer-events-none absolute right-1 top-1 h-4 w-4 text-gold/45 [transform:scaleX(-1)]" />
                    <CornerCurl className="pointer-events-none absolute bottom-1 left-1 h-4 w-4 text-gold/45 [transform:scaleY(-1)]" />
                    <CornerCurl className="pointer-events-none absolute bottom-1 right-1 h-4 w-4 text-gold/45 [transform:scale(-1)]" />

                    <div className="grid grid-cols-[1fr_auto_1fr] items-center">
                      <div className="whitespace-nowrap pr-2 text-right sm:pr-3">
                        <p className="eyebrow font-caps text-darkOlive/70" style={{ fontSize: '0.68rem', letterSpacing: '0.3em' }}>{wedding.date.weekdayDisplay}</p>
                        <p className="mt-1.5 font-sans text-[0.52rem] uppercase tracking-[0.28em] text-darkOlive/50">
                          {wedding.date.year}
                        </p>
                      </div>

                      <div className="whitespace-nowrap border-x border-gold/35 px-3.5 sm:px-6">
                        <p
                          className="font-display leading-none text-darkOlive"
                          style={{ fontSize: 'clamp(1.9rem, 8.2vw, 2.95rem)' }}
                        >
                          {wedding.date.day}
                        </p>
                        <p className="mt-1.5 eyebrow font-caps text-goldMuted" style={{ fontSize: '0.7rem', letterSpacing: '0.3em' }}>{wedding.date.monthDisplay}</p>
                      </div>

                      <div className="whitespace-nowrap pl-2 text-left sm:pl-3">
                        <p className="eyebrow font-caps text-darkOlive/70" style={{ fontSize: '0.68rem', letterSpacing: '0.24em' }}>{wedding.time.display}</p>
                        <p className="mt-1.5 font-sans text-[0.52rem] uppercase tracking-[0.28em] text-darkOlive/50">
                          IST
                        </p>
                      </div>
                    </div>

                    {/* Nikkah & Wedding Ceremony times */}
                    <div className="mt-4 grid grid-cols-2 divide-x divide-gold/25 border-t border-gold/25 pt-3.5">
                      <div className="px-2 text-center">
                        <p className="eyebrow font-caps text-goldMuted" style={{ fontSize: '0.6rem', letterSpacing: '0.26em' }}>Nikkah</p>
                        <p className="mt-1 font-serif text-[clamp(0.84rem,3vw,0.96rem)] italic text-darkOlive/85">
                          {wedding.time.nikkah}
                        </p>
                      </div>
                      <div className="px-2 text-center">
                        <p className="eyebrow font-caps text-goldMuted" style={{ fontSize: '0.6rem', letterSpacing: '0.26em' }}>Wedding Ceremony</p>
                        <p className="mt-1 font-serif text-[clamp(0.84rem,3vw,0.96rem)] italic text-darkOlive/85">
                          {wedding.time.ceremony}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 text-center font-serif text-[clamp(0.72rem,2.7vw,0.82rem)] italic leading-snug text-darkOlive/60">
                      Both celebrations — each with its own nikkah &amp; ceremony, held back to back
                    </p>
                  </div>
                </Reveal>
              </RevealGate>

              {/* SCROLL-TRIGGERED LOWER LETTER (cinematic reveal as guest scrolls on mobile & desktop) */}
              <RevealGate active={revealed} eager={false}>
                {/* ——— venue ——— */}
                <Reveal delay={0.05} y={16} amount={0.18} className="mt-8 w-full">
                  <div className="flex items-center justify-center gap-2.5">
                    <Sprig className="h-3.5 w-6 text-gold/65" strokeWidth={0.9} />
                    <p className="eyebrow font-caps text-goldMuted" style={{ fontSize: '0.64rem', letterSpacing: '0.36em' }}>{wedding.texts.venueLabel}</p>
                    <Sprig className="h-3.5 w-6 text-gold/65" strokeWidth={0.9} flip />
                  </div>
                  <p
                    className="mt-2.5 font-display tracking-[0.14em] text-darkOlive"
                    style={{ fontSize: 'clamp(0.95rem, 3.6vw, 1.15rem)' }}
                  >
                    {wedding.venue.nameDisplay}
                  </p>
                  <p className="mx-auto mt-2 font-sans text-[clamp(0.64rem,2.4vw,0.74rem)] font-light leading-[1.9] tracking-[0.1em] text-darkOlive/72">
                    {wedding.venue.lines[0]}
                    <br />
                    {wedding.venue.lines[1]}
                  </p>
                </Reveal>

                {/* ——— KNG Auditorium cinematic entrance ——— */}
                <Reveal delay={0.1} y={20} amount={0.25} className="-mb-1 mt-3 w-full sm:mt-4">
                  <motion.div
                    initial={reduce ? false : { scale: 0.94, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 1.25, ease: EASE }}
                    className="relative mx-auto w-[98%] max-w-[23.5rem]"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-6 inset-y-4 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(214,184,126,0.28),transparent_78%)] blur-md"
                    />
                    <img
                      src="/media/kng-auditorium.webp"
                      alt="Illustration of KNG Auditorium, Kottakkal"
                      width="1024"
                      height="576"
                      loading="lazy"
                      decoding="async"
                      className="mx-auto block h-auto w-full brightness-[1.02] drop-shadow-[0_12px_20px_rgba(68,50,24,0.16)]"
                    />
                    <div
                      aria-hidden="true"
                      className="mx-auto -mt-2 h-px w-[78%] bg-gradient-to-r from-transparent via-gold/45 to-transparent"
                    />
                  </motion.div>
                </Reveal>

                <Reveal delay={0.08} y={10} amount={0.25} className="mt-6 w-full">
                  <motion.div
                    className="inline-flex"
                    animate={reduce ? {} : { rotate: 360 }}
                    transition={{ duration: 85, repeat: Infinity, ease: 'linear' }}
                  >
                    <Motif className="h-5 w-5 text-gold/75" />
                  </motion.div>
                </Reveal>

                <Reveal delay={0.12} y={12} amount={0.25} className="mt-4 w-full">
                  <p className="mx-auto max-w-[28ch] font-serif text-[clamp(0.9rem,3.3vw,1.02rem)] italic leading-[1.85] text-darkOlive/75">
                    {wedding.texts.blessing}
                  </p>
                </Reveal>

                {/* ——— quick actions with instant save confirmation ——— */}
                <Reveal delay={0.16} y={12} amount={0.25} className="mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={onSaveDate}
                    className="inline-flex min-h-[44px] items-center gap-2 border border-gold/45 bg-white/40 px-4 py-2.5 font-sans text-[0.55rem] uppercase tracking-[0.22em] text-darkOlive transition-all duration-300 hover:border-gold hover:bg-white/70"
                  >
                    {saved ? (
                      <>
                        <CalendarCheck className="h-3.5 w-3.5 text-forest" strokeWidth={1.6} aria-hidden="true" />
                        Saved to Calendar
                      </>
                    ) : (
                      <>
                        <CalendarPlus className="h-3.5 w-3.5 text-goldMuted" strokeWidth={1.4} aria-hidden="true" />
                        {wedding.texts.saveDate}
                      </>
                    )}
                  </button>
                  <a
                    href="#details"
                    className="inline-flex min-h-[44px] items-center gap-2 border border-darkOlive/25 px-4 py-2.5 font-sans text-[0.55rem] uppercase tracking-[0.22em] text-darkOlive/80 transition-all duration-300 hover:border-darkOlive/50 hover:text-darkOlive"
                  >
                    <MapPin className="h-3.5 w-3.5 text-goldMuted" strokeWidth={1.4} aria-hidden="true" />
                    Venue &amp; Map
                  </a>
                </Reveal>
              </RevealGate>
            </div>

            {/* small gold scroll at the bottom-left corner, mirroring the reference */}
            <CornerCurl className="pointer-events-none absolute bottom-[0.9rem] left-[0.9rem] h-6 w-6 text-gold/45 [transform:scaleY(-1)]" />
          </motion.article>
        </div>

        {/* scroll cue — centered under the card; mt-20 clears the jasmine
            cluster's ~60px overhang with room to spare, keeping the band
            below the card tight */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={revealed ? { opacity: 1 } : {}}
          transition={{ duration: 1.4, delay: 1.1 }}
          className="relative z-10 mt-20 flex flex-col items-center gap-3"
          aria-hidden="true"
        >
          <span className="font-sans text-[0.5rem] uppercase tracking-[0.42em] text-champagne/45">
            Scroll
          </span>
          <span className="relative block h-11 w-px overflow-hidden bg-gold/20">
            <motion.span
              className="absolute inset-x-0 top-0 h-4 bg-gold/75"
              animate={reduce ? {} : { y: ['-100%', '300%'] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </span>
        </motion.div>
      </div>
    </section>
  )
}

/**
 * One couple on the card — each parentage line hugs the name it belongs
 * to (daughter-of under the bride, son-of under the groom), with the
 * gold ampersand hinging the two groups so the pair still reads as one.
 * Rendered twice: two wedding functions on the same day.
 */
function Couple({ couple, delay = 0, as: Tag = 'h2', titleId, reduce, revealed }) {
  const EASE_INNER = [0.22, 1, 0.36, 1]
  const parentStyle = {
    fontSize: 'clamp(0.8rem,3vw,0.94rem)',
    letterSpacing: '0.03em',
  }
  return (
    <Reveal delay={delay} y={10} duration={0.8} className="mt-4 w-full">
      <Tag
        id={titleId}
        className="flex flex-col items-center text-[#2b2213]"
      >
        {/* bride + her parentage, bound tight */}
        <span className="flex flex-col items-center">
          <span
            className="font-display font-normal leading-[1.35]"
            style={{ fontSize: 'clamp(1.3rem, 5.6vw, 2.1rem)', letterSpacing: '0.1em' }}
          >
            {couple.brideDisplay}
          </span>
          <span
            className="mt-0.5 font-serif italic text-darkOlive/65"
            style={parentStyle}
          >
            {couple.brideParents}
          </span>
        </span>

        {/* gold hinge between the two groups */}
        <motion.span
          aria-hidden="true"
          className="my-1.5 font-script text-gold"
          style={{ fontSize: 'clamp(1.7rem, 6vw, 2.4rem)', lineHeight: 1.15 }}
          initial={reduce ? false : { opacity: 0, y: 5 }}
          animate={revealed ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: EASE_INNER, delay: delay + 0.3 }}
        >
          &amp;
        </motion.span>

        {/* groom + his parentage, bound tight */}
        <span className="flex flex-col items-center">
          <span
            className="balance font-display font-normal leading-[1.35]"
            style={{ fontSize: 'clamp(1.3rem, 5.6vw, 2.1rem)', letterSpacing: '0.1em' }}
          >
            {couple.groomDisplay}
          </span>
          <span
            className="mt-0.5 font-serif italic text-darkOlive/65"
            style={parentStyle}
          >
            {couple.groomParents}
          </span>
        </span>
      </Tag>
    </Reveal>
  )
}
