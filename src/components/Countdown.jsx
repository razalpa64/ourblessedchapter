import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { CalendarCheck, CalendarPlus } from 'lucide-react'
import { wedding } from '../data/wedding'
import { downloadWeddingCalendar } from '../utils/calendar'
import { Divider, Motif } from './Ornaments'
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
      className="lazy-section relative isolate px-4 pb-14 pt-0 sm:pb-20 sm:pt-2"
    >
      {/* atmosphere (seamless over continuous paper — no top/bottom edge jumps) */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(65%_55%_at_50%_50%,rgba(182,154,96,0.1),transparent_74%)]" />
        <motion.img
          src="/media/floral-wreath-light.webp"
          alt=""
          loading="lazy"
          decoding="async"
          style={{ y: driftA }}
          className="absolute left-1/2 top-[46%] w-[132vw] max-w-[700px] -translate-x-1/2 -translate-y-1/2 opacity-[0.12] sm:w-[58vw] sm:max-w-[800px]"
        />
        {/* desktop-only flank fillers — countdown's sides were completely bare */}
        <img
          src="/media/floral-garland-dark.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute -left-[4%] top-[18%] hidden w-[24vw] max-w-[400px] opacity-[0.36] sm:block sm:w-[26vw]"
        />
        <img
          src="/media/floral-garland-dark.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute -right-[4%] bottom-[14%] hidden w-[26vw] max-w-[420px] rotate-180 opacity-[0.34] sm:block sm:w-[28vw]"
        />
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
          <p className="mt-5 font-sans text-[clamp(0.66rem,2vw,0.76rem)] font-normal uppercase tracking-[0.24em] text-champagne/90">
            {wedding.date.full}
          </p>
          <p className="mx-auto mt-1.5 max-w-[34ch] font-sans text-[clamp(0.58rem,1.8vw,0.68rem)] uppercase leading-relaxed tracking-[0.18em] text-champagne/75">
            Nikkah {wedding.time.nikkahShort} <span aria-hidden="true">·</span> Ceremony {wedding.time.display}
          </p>
        </Reveal>

        {/* framed countdown */}
        <Reveal delay={0.12} y={26} className="relative mt-8 sm:mt-10">
          <div className="relative rounded-[1.25rem] border border-gold/35 bg-gradient-to-br from-[#2b3b2d]/90 via-[#1c2b22]/95 to-[#142119]/95 px-2 py-5 shadow-[0_28px_68px_-34px_rgba(0,0,0,0.8)] sm:px-8 sm:py-8">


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
                  className="grid grid-cols-4 divide-x divide-gold/25"
                >
                  {units.map((u) => (
                    <div
                      key={u.label}
                      className="relative flex min-w-0 flex-col items-center px-1 py-2.5 sm:py-3.5"
                    >
                      <Digit value={u.value} pad={u.pad} reduced={reduce} />
                      <span className="mt-2.5 font-sans text-[0.54rem] font-normal uppercase tracking-[0.18em] text-champagne/90 sm:mt-3 sm:text-[0.64rem] sm:tracking-[0.26em]">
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
            <p className="mx-auto max-w-[28ch] font-serif text-[clamp(0.92rem,3.4vw,1.06rem)] italic leading-relaxed text-champagne/75">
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
        fontSize: 'clamp(2.1rem, 10.4vw, 3.55rem)',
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
