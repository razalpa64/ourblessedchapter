import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { CalendarCheck, CalendarPlus } from 'lucide-react'
import { wedding } from '../data/wedding'
import { downloadWeddingCalendar } from '../utils/calendar'
import { CornerCurl, Divider, Motif } from './Ornaments'
import { Reveal } from './Reveal'
import GoldMotes from './GoldMotes'

const TARGET = new Date(wedding.dateISO).getTime() // 17 Jan 2027, 11:00 IST
const EASE = [0.22, 1, 0.36, 1]

function diff() {
  const ms = TARGET - Date.now()
  const clamped = Math.max(0, ms)
  return {
    done: ms <= 0,
    days: Math.floor(clamped / 86400000),
    hours: Math.floor((clamped / 3600000) % 24),
    minutes: Math.floor((clamped / 60000) % 60),
    seconds: Math.floor((clamped / 1000) % 60),
  }
}

/**
 * SECTION 3 — the countdown, locked to Indian Standard Time.
 */
export default function Countdown() {
  const reduce = useReducedMotion()
  const [t, setT] = useState(() => diff())
  const [saved, setSaved] = useState(false)
  const ref = useRef(null)

  const onSaveDate = () => {
    downloadWeddingCalendar()
    setSaved(true)
    window.setTimeout(() => setSaved(false), 2600)
  }
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const driftA = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [36, -36])
  const driftB = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-24, 30])

  useEffect(() => {
    const id = setInterval(() => setT(diff()), 1000)
    return () => clearInterval(id)
  }, [])

  const units = useMemo(
    () => [
      { label: 'Days', value: t.days, pad: 2 },
      { label: 'Hours', value: t.hours, pad: 2 },
      { label: 'Minutes', value: t.minutes, pad: 2 },
      { label: 'Seconds', value: t.seconds, pad: 2 },
    ],
    [t]
  )

  return (
    <section
      ref={ref}
      id="countdown"
      aria-labelledby="countdown-title"
      className="paper-green relative isolate overflow-hidden px-4 py-24 sm:py-32"
    >
      {/* atmosphere */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_0%,rgba(96,118,92,0.22),transparent_65%)]" />
        <motion.img
          src="/media/floral-wreath-light.webp"
          alt=""
          loading="lazy"
          style={{ y: driftA }}
          className="absolute left-1/2 top-[46%] w-[136vw] max-w-[720px] -translate-x-1/2 -translate-y-1/2 opacity-[0.13] sm:w-[52vw] sm:max-w-[600px]"
        />
        <motion.img
          src="/media/floral-garland-dark.png"
          alt=""
          loading="lazy"
          style={{ y: driftB, rotate: 90 }}
          className="absolute -right-[8%] top-[2%] w-[56vw] max-w-[340px] opacity-[0.42] sm:-right-[2%] sm:w-[23vw]"
        />
        <motion.img
          src="/media/floral-garland-dark.png"
          alt=""
          loading="lazy"
          style={{ y: driftA, rotate: -90 }}
          className="absolute -bottom-[2%] -left-[8%] w-[56vw] max-w-[340px] opacity-[0.4] sm:-left-[2%] sm:w-[23vw]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_50%,transparent_40%,rgba(8,14,10,0.52)_100%)]" />
      </div>

      <GoldMotes count={12} />

      <div className="relative mx-auto w-full max-w-[40rem]">
        <Reveal y={20} className="flex flex-col items-center text-center">
          <Motif className="h-6 w-6 text-gold/70" />
          <h2
            id="countdown-title"
            className="mt-5 font-serif font-light leading-tight text-ivory"
            style={{ fontSize: 'clamp(1.6rem, 6.2vw, 2.55rem)', letterSpacing: '0.045em' }}
          >
            Counting Down to <span className="italic text-champagne/95">Forever</span>
          </h2>
          <Divider className="mt-5" max="max-w-[11rem]" />
          <p className="eyebrow mt-5 text-champagne/60">
            {wedding.date.weekday} · 17 January 2027 · Nikkah {wedding.time.nikkahShort} · Ceremony {wedding.time.display}
          </p>
        </Reveal>

        {/* framed countdown */}
        <Reveal delay={0.12} y={26} className="relative mt-10 sm:mt-12">
          <div className="relative border border-gold/30 bg-black/15 px-3 py-8 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.65)] backdrop-blur-[2px] sm:px-8 sm:py-11">
            <div className="pointer-events-none absolute inset-[5px] border border-gold/12" aria-hidden="true" />
            <CornerCurl className="absolute -left-[2px] -top-[2px] h-7 w-7 text-gold/55" />
            <CornerCurl className="absolute -right-[2px] -top-[2px] h-7 w-7 text-gold/55 [transform:scaleX(-1)]" />
            <CornerCurl className="absolute -bottom-[2px] -left-[2px] h-7 w-7 text-gold/55 [transform:scaleY(-1)]" />
            <CornerCurl className="absolute -bottom-[2px] -right-[2px] h-7 w-7 text-gold/55 [transform:scale(-1)]" />

            <AnimatePresence mode="wait" initial={false}>
              {t.done ? (
                <motion.div
                  key="celebrate"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.1, ease: EASE }}
                  className="flex flex-col items-center px-2 text-center"
                >
                  <p className="font-serif italic text-champagne" style={{ fontSize: 'clamp(1.15rem,4.6vw,1.6rem)' }}>
                    {wedding.texts.celebration}
                  </p>
                  <Divider className="my-5" max="max-w-[9rem]" />
                  <p className="mx-auto max-w-[30ch] font-serif text-[clamp(0.85rem,3.2vw,1rem)] italic leading-relaxed text-champagne/70">
                    {wedding.texts.celebrationSub}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="clock"
                  initial={false}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.8, ease: EASE }}
                  className="grid grid-cols-4 gap-2 sm:gap-4"
                >
                  {units.map((u) => (
                    <div
                      key={u.label}
                      className="relative flex flex-col items-center border border-gold/25 bg-black/20 px-1 py-4 shadow-[inset_0_0_20px_rgba(182,154,96,0.06)] sm:py-6"
                      style={{ borderRadius: '999px 999px 6px 6px' }}
                    >
                      <Digit value={u.value} pad={u.pad} reduced={reduce} />
                      <span className="mt-2.5 font-sans text-[0.5rem] uppercase tracking-[0.14em] text-champagne/72 sm:mt-3 sm:text-[0.58rem] sm:tracking-[0.28em]">
                        {u.label}
                      </span>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>

        {!t.done && (
          <Reveal delay={0.24} y={16} className="mt-8 flex flex-col items-center gap-6 text-center">
            <p className="mx-auto max-w-[28ch] font-serif text-[clamp(0.85rem,3.1vw,0.98rem)] italic leading-relaxed text-champagne/55">
              Every passing moment brings us closer to the blessing.
            </p>
            <button
              type="button"
              onClick={onSaveDate}
              className="btn-gold min-w-[14.5rem]"
            >
              {saved ? (
                <CalendarCheck className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <CalendarPlus className="h-3.5 w-3.5" strokeWidth={1.4} aria-hidden="true" />
              )}
              <span className="relative z-10">{saved ? 'Saved to Calendar' : wedding.texts.saveDate}</span>
            </button>
          </Reveal>
        )}
      </div>
    </section>
  )
}

function Digit({ value, pad, reduced }) {
  const text = String(Math.max(0, value)).padStart(pad, '0')
  return (
    <span
      className="relative flex items-center justify-center overflow-hidden font-display font-normal tabular-nums text-ivory"
      style={{
        fontSize: 'clamp(1.6rem, 7.5vw, 2.95rem)',
        lineHeight: 1.08,
        height: '1.2em',
      }}
    >
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={text}
          initial={reduced ? false : { y: '-45%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={reduced ? {} : { y: '45%', opacity: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="block"
          style={{ letterSpacing: '0.02em' }}
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
