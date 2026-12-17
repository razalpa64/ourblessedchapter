import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { CalendarCheck, CalendarPlus, MapPin } from 'lucide-react'
import { wedding } from '../data/wedding'
import { downloadWeddingCalendar } from '../utils/calendar'
import { CornerCurl, Divider, Flourish, Monogram, Motif, Sprig, VineEdge } from './Ornaments'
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
      className="paper-green relative isolate overflow-x-clip px-4 pb-16 pt-12 outline-none sm:px-8 sm:pb-24 sm:pt-20"
    >
      {/* backdrop botanicals & warm candlelight */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <motion.img
          src="/media/floral-wreath-light.webp"
          alt=""
          style={{ y: drift1 }}
          className="absolute left-1/2 top-[2%] w-[128vw] max-w-[820px] -translate-x-1/2 opacity-[0.14] sm:top-[-2%] sm:w-[52vw]"
        />
        <motion.img
          src="/media/floral-garland-dark.png"
          alt=""
          style={{ y: drift2 }}
          className="absolute -left-[12%] top-[16%] w-[68vw] max-w-[420px] opacity-[0.42] sm:-left-[3%] sm:top-[16%] sm:w-[27vw]"
        />
        <motion.img
          src="/media/floral-garland-dark.png"
          alt=""
          style={{ y: drift3, rotate: 180 }}
          className="absolute -right-[12%] bottom-[8%] w-[68vw] max-w-[420px] opacity-[0.4] sm:-right-[3%] sm:bottom-[10%] sm:w-[27vw]"
        />
        <motion.img
          src="/media/floral-bloom-light.webp"
          alt=""
          style={{ y: drift3, rotate: spin }}
          className="absolute left-[6%] top-[6%] w-[28vw] max-w-[160px] opacity-[0.10] sm:left-[10%] sm:w-[11vw]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(140%_70%_at_50%_-10%,rgba(90,115,86,0.28),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(100%_60%_at_50%_110%,rgba(0,0,0,0.45),transparent_60%)]" />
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
            className="paper-ivory relative w-full max-w-[35.5rem] overflow-hidden shadow-card"
            style={{
              borderRadius: '999px 999px 10px 10px',
              paddingInline: 'clamp(1.2rem, 5.2vw, 2.9rem)',
              paddingTop: 'clamp(7.2rem, 27vw, 10.6rem)',
              paddingBottom: 'clamp(3.6rem, 11.5vw, 4.5rem)',
              willChange: 'transform, opacity',
              boxShadow:
                '0 46px 95px -34px rgba(6, 12, 8, 0.76), 0 14px 34px -22px rgba(6, 12, 8, 0.52), inset 0 0 64px rgba(180,160,120,0.14)',
            }}
          >
            {/* inner double gold arch borders */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute border border-gold/45"
              style={{
                inset: 'clamp(0.42rem, 1.6vw, 0.75rem)',
                borderRadius: '999px 999px 5px 5px',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute border border-gold/20"
              style={{
                inset: 'clamp(0.65rem, 2.3vw, 1.05rem)',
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

            {/* ——— bespoke floral arch crown with gentle bloom & living breath ——— */}
            <motion.img
              src="/media/floral-arch-crown.png"
              alt=""
              aria-hidden="true"
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={
                revealed
                  ? {
                      opacity: 0.94,
                      scale: 1,
                      rotate: reduce ? 0 : [-0.35, 0.35, -0.35],
                    }
                  : {}
              }
              transition={{
                opacity: { duration: 0.85, ease: EASE },
                scale: { duration: 0.95, ease: EASE },
                rotate: { duration: 11, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="pointer-events-none absolute inset-x-0 top-[0.8rem] mx-auto w-[84%] max-w-[28.5rem] sm:top-[1.1rem]"
            />

            {/* subtle watermarked botanical wreath behind couple names */}
            <img
              src="/media/floral-wreath-gold.webp"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-[23%] mx-auto w-[84%] max-w-[27rem] opacity-[0.075] mix-blend-multiply"
            />

            <div className="relative flex flex-col items-center text-center">
              {/* ABOVE-THE-FOLD REVEAL (fast tight stagger so card is alive right as curtain clears) */}
              <RevealGate active={revealed} eager>
                <Reveal delay={0.04} y={8} duration={0.7} className="relative">
                  <Monogram left={wedding.initials.left} right={wedding.initials.right} size="md" />
                </Reveal>

                <Reveal delay={0.08} y={6} duration={0.7} className="mt-3 w-full">
                  <Divider max="max-w-[9.5rem] mx-auto" />
                </Reveal>

                {/* bismillah + English meaning */}
                <Reveal delay={0.12} y={8} duration={0.75} className="mt-4">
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

                <Reveal delay={0.16} y={6} duration={0.7} className="mt-5">
                  <p className="eyebrow text-darkOlive/60">{wedding.texts.withFamilies}</p>
                </Reveal>

                {/* ——— couple & parents: the romantic heart of the card ——— */}
                <Reveal delay={0.2} y={10} duration={0.8} className="mt-4 w-full">
                  <h1
                    id="invitation-title"
                    className="flex flex-col items-center text-darkOlive"
                  >
                    <span
                      className="font-display font-normal leading-[1.1] tracking-[0.08em] sm:tracking-[0.13em]"
                      style={{ fontSize: 'clamp(1.38rem, 6.4vw, 2.65rem)' }}
                    >
                      {wedding.brideDisplay}
                    </span>
                    <span className="mt-1.5 font-serif text-[clamp(0.84rem,3.2vw,0.98rem)] italic tracking-[0.03em] text-darkOlive/72">
                      {wedding.brideParents}
                    </span>

                    <span className="my-3.5 flex items-center gap-3">
                      <motion.span
                        aria-hidden="true"
                        className="h-px w-9 origin-right bg-gold/50"
                        initial={reduce ? false : { scaleX: 0 }}
                        animate={revealed ? { scaleX: 1 } : {}}
                        transition={{ duration: 1.1, ease: EASE, delay: 0.45 }}
                      />
                      <span
                        className="font-serif italic text-goldMuted"
                        style={{ fontSize: 'clamp(1.18rem, 4.4vw, 1.68rem)', lineHeight: 1 }}
                      >
                        &amp;
                      </span>
                      <motion.span
                        aria-hidden="true"
                        className="h-px w-9 origin-left bg-gold/50"
                        initial={reduce ? false : { scaleX: 0 }}
                        animate={revealed ? { scaleX: 1 } : {}}
                        transition={{ duration: 1.1, ease: EASE, delay: 0.45 }}
                      />
                    </span>

                    <span
                      className="balance font-display font-normal leading-[1.1] tracking-[0.08em] sm:tracking-[0.13em]"
                      style={{ fontSize: 'clamp(1.38rem, 6.4vw, 2.65rem)' }}
                    >
                      {wedding.groomDisplay}
                    </span>
                    <span className="mt-1.5 font-serif text-[clamp(0.84rem,3.2vw,0.98rem)] italic tracking-[0.03em] text-darkOlive/72">
                      {wedding.groomParents}
                    </span>
                  </h1>
                </Reveal>

                <Reveal delay={0.24} y={10} duration={0.75} className="mt-5 w-full">
                  <p className="mx-auto max-w-[26ch] font-serif text-[clamp(0.94rem,3.5vw,1.1rem)] italic leading-relaxed text-darkOlive/80">
                    {wedding.texts.request}
                  </p>
                </Reveal>

                <Reveal delay={0.28} y={8} duration={0.75} className="mt-6 w-full">
                  <Flourish className="mx-auto h-3 w-[10rem] text-gold" />
                </Reveal>

                {/* ——— date & schedule architectural plaque ——— */}
                <Reveal delay={0.32} y={10} duration={0.8} className="mt-6 w-full">
                  <div className="relative mx-auto max-w-[26.5rem] border border-gold/35 bg-white/35 px-2.5 py-4 shadow-[inset_0_0_24px_rgba(182,154,96,0.08)] sm:px-5">
                    <CornerCurl className="pointer-events-none absolute left-1 top-1 h-4 w-4 text-gold/45" />
                    <CornerCurl className="pointer-events-none absolute right-1 top-1 h-4 w-4 text-gold/45 [transform:scaleX(-1)]" />
                    <CornerCurl className="pointer-events-none absolute bottom-1 left-1 h-4 w-4 text-gold/45 [transform:scaleY(-1)]" />
                    <CornerCurl className="pointer-events-none absolute bottom-1 right-1 h-4 w-4 text-gold/45 [transform:scale(-1)]" />

                    <div className="grid grid-cols-[1fr_auto_1fr] items-center">
                      <div className="whitespace-nowrap pr-2 text-right sm:pr-3">
                        <p className="eyebrow text-darkOlive/70">{wedding.date.weekdayDisplay}</p>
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
                        <p className="mt-1.5 eyebrow text-goldMuted">{wedding.date.monthDisplay}</p>
                      </div>

                      <div className="whitespace-nowrap pl-2 text-left sm:pl-3">
                        <p className="eyebrow text-darkOlive/70">{wedding.time.display}</p>
                        <p className="mt-1.5 font-sans text-[0.52rem] uppercase tracking-[0.28em] text-darkOlive/50">
                          IST
                        </p>
                      </div>
                    </div>

                    {/* Nikkah & Wedding Ceremony times */}
                    <div className="mt-4 grid grid-cols-2 divide-x divide-gold/25 border-t border-gold/25 pt-3.5">
                      <div className="px-2 text-center">
                        <p className="eyebrow text-goldMuted">Nikkah</p>
                        <p className="mt-1 font-serif text-[clamp(0.84rem,3vw,0.96rem)] italic text-darkOlive/85">
                          {wedding.time.nikkah}
                        </p>
                      </div>
                      <div className="px-2 text-center">
                        <p className="eyebrow text-goldMuted">Wedding Ceremony</p>
                        <p className="mt-1 font-serif text-[clamp(0.84rem,3vw,0.96rem)] italic text-darkOlive/85">
                          {wedding.time.ceremony}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </RevealGate>

              {/* SCROLL-TRIGGERED LOWER LETTER (cinematic reveal as guest scrolls on mobile & desktop) */}
              <RevealGate active={revealed} eager={false}>
                {/* ——— venue ——— */}
                <Reveal delay={0.05} y={16} amount={0.18} className="mt-8 w-full">
                  <div className="flex items-center justify-center gap-2.5">
                    <Sprig className="h-3.5 w-6 text-gold/65" strokeWidth={0.9} />
                    <p className="eyebrow text-goldMuted">{wedding.texts.venueLabel}</p>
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
                      src="/media/kng-auditorium.png"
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

            {/* botanical rose & jasmine bouquets framing the lower corners */}
            <motion.img
              src="/media/floral-bouquet-corner.png"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute -bottom-3 -left-3 w-[32%] max-w-[9.5rem] opacity-85 sm:-bottom-4 sm:-left-4 sm:w-[30%] sm:max-w-[10.5rem]"
              style={{ y: cardFloralA, rotate: -90 }}
            />
            <motion.img
              src="/media/floral-bouquet-corner.png"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute -bottom-3 -right-3 w-[32%] max-w-[9.5rem] opacity-80 sm:-bottom-4 sm:-right-4 sm:w-[30%] sm:max-w-[10.5rem]"
              style={{ y: cardFloralB, rotate: 180 }}
            />
          </motion.article>
        </div>

        {/* scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={revealed ? { opacity: 1 } : {}}
          transition={{ duration: 1.4, delay: 1.1 }}
          className="mt-12 flex flex-col items-center gap-3"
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
