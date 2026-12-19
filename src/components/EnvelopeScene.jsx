import { useCallback, useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { wedding } from '../data/wedding'
import WaxSeal from './WaxSeal'
import RibbonBow from './RibbonBow'
import Petals from './Petals'
import GoldMotes from './GoldMotes'
import { CornerCurl, Divider, Motif } from './Ornaments'

const EASE = [0.22, 1, 0.36, 1]
const SILK = [0.28, 0.85, 0.32, 1]

/**
 * ACT I — the sealed envelope.
 *
 * Physically grounded sequence:
 *   0.00s ribbonUntie — bow loops draw inward through the knot as tails tug out
 *   0.46s ribbonGone  — ribbon sashes retract cleanly inside envelope edges & fade
 *   0.82s sealCrack   — golden hairline fracture appears across the wax seal
 *   1.08s sealBreak   — wax halves split apart and tumble with golden flecks
 *   1.42s flapOpen    — header lifts away; 3D flap folds open (-174deg), revealing
 *                       the emerald botanical liner & pocket mouth
 *   2.15s letterRise  — arched ivory card slides smoothly UP out of the pocket
 *                       while remaining visibly tucked at its base (NO floating gap!)
 *   3.45s exit        — after a readable hold, the envelope sinks away below while
 *                       the card blooms seamlessly into the full InvitationCard
 *   4.33s onComplete  — unmounts scene & focuses #invitation
 */
export default function EnvelopeScene({ onComplete, onReveal }) {
  const reduce = useReducedMotion()
  const [stage, setStage] = useState('sealed')
  const [flapBehind, setFlapBehind] = useState(false)
  const [busy, setBusy] = useState(false)
  const timers = useRef([])
  const alive = useRef(true)

  useEffect(() => {
    alive.current = true
    const list = timers.current
    return () => {
      alive.current = false
      list.forEach(clearTimeout)
    }
  }, [])

  /* soft pointer parallax (pointer devices only) */
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 55, damping: 18, mass: 0.7 })
  const sy = useSpring(my, { stiffness: 55, damping: 18, mass: 0.7 })
  const rotateY = useTransform(sx, [-1, 1], [4.5, -4.5])
  const rotateX = useTransform(sy, [-1, 1], [-3.5, 3.5])
  const floralX = useTransform(sx, [-1, 1], [14, -14])
  const floralY = useTransform(sy, [-1, 1], [10, -10])

  const onPointerMove = (e) => {
    if (reduce || stage !== 'sealed' || e.pointerType === 'touch') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2)
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2)
  }
  const onPointerLeave = () => {
    mx.set(0)
    my.set(0)
  }

  const open = useCallback(() => {
    if (busy || stage !== 'sealed') return
    setBusy(true)
    const speed = reduce ? 0.25 : 1
    const at = (ms, fn) =>
      timers.current.push(setTimeout(() => alive.current && fn(), ms * speed))

    at(0, () => setStage('ribbonUntie'))
    at(460, () => setStage('ribbonGone'))
    at(820, () => setStage('sealCrack'))
    at(1080, () => setStage('sealBreak'))
    at(1420, () => setStage('flapOpen'))
    at(1840, () => setFlapBehind(true))
    at(2150, () => setStage('letterRise'))
    at(3450, () => {
      setStage('exit')
      onReveal?.()
    })
    at(4330, () => onComplete())
  }, [busy, stage, reduce, onComplete, onReveal])

  const bowPhase =
    stage === 'sealed'
      ? 'idle'
      : stage === 'ribbonUntie'
        ? 'untie'
        : 'gone'

  const ribbonUntied = stage !== 'sealed'
  const ribbonGone = [
    'ribbonGone',
    'sealCrack',
    'sealBreak',
    'flapOpen',
    'letterRise',
    'exit',
  ].includes(stage)
  const sealCracked = [
    'sealCrack',
    'sealBreak',
    'flapOpen',
    'letterRise',
    'exit',
  ].includes(stage)
  const sealBroken = ['sealBreak', 'flapOpen', 'letterRise', 'exit'].includes(stage)
  const flapOpening = ['flapOpen', 'letterRise', 'exit'].includes(stage)
  const letterUp = ['letterRise', 'exit'].includes(stage)
  const exiting = stage === 'exit'

  return (
    <motion.div
      className="fixed inset-0 z-50 paper-green overflow-hidden"
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{ duration: reduce ? 0.2 : 0.85, ease: EASE }}
      style={{ pointerEvents: exiting ? 'none' : 'auto', willChange: 'opacity' }}
    >
      <SceneAtmosphere floralX={floralX} floralY={floralY} dim={letterUp} />
      <GoldMotes count={20} className="z-0 opacity-85" />
      <Petals
        count={9}
        variant="light"
        size={[15, 34]}
        className="z-0 opacity-85"
      />

      {/* thin gold frame + corner curls */}
      <div className="pointer-events-none absolute inset-3 z-20 sm:inset-5">
        <div className="absolute inset-0 border border-gold/25" />
        <div className="absolute inset-[5px] border border-gold/10" />
        <CornerCurl className="absolute -left-[3px] -top-[3px] h-8 w-8 text-gold/55 sm:h-11 sm:w-11" />
        <CornerCurl className="absolute -right-[3px] -top-[3px] h-8 w-8 text-gold/55 [transform:scaleX(-1)] sm:h-11 sm:w-11" />
        <CornerCurl className="absolute -bottom-[3px] -left-[3px] h-8 w-8 text-gold/55 [transform:scaleY(-1)] sm:h-11 sm:w-11" />
        <CornerCurl className="absolute -bottom-[3px] -right-[3px] h-8 w-8 text-gold/55 [transform:scale(-1)] sm:h-11 sm:w-11" />
      </div>

      <motion.div
        className="scene-height relative z-10 flex flex-col items-center justify-center px-4 pb-6 pt-5 sm:px-10 sm:py-6"
        animate={exiting ? { scale: reduce ? 1 : 1.03 } : { scale: 1 }}
        transition={{ duration: reduce ? 0.2 : 0.85, ease: EASE }}
      >
        {/* ——— the invitation header ——— */}
        <motion.div
          className="flex flex-col items-center text-center"
          initial={{ opacity: 0, y: 12 }}
          animate={{
            opacity: exiting ? 0 : flapOpening ? 0 : 1,
            y: flapOpening ? -20 : 0,
          }}
          transition={{
            duration: flapOpening ? (reduce ? 0.2 : 0.65) : 1.05,
            ease: EASE,
            delay: flapOpening ? 0 : reduce ? 0 : 0.08,
          }}
        >
          <Motif className="mb-2 h-5 w-5 text-gold/65" />
          <p className="eyebrow text-[0.58rem] text-gold/90 sm:text-[0.62rem]">
            {wedding.texts.openingEyebrow}
          </p>

          <h1 className="mt-2 flex flex-col items-center font-display font-normal leading-[1.15] text-ivory/95 sm:mt-2.5">
            {wedding.couples.map((c, i) => (
              <span key={c.id} className="flex flex-col items-center">
                {i > 0 && (
                  <span aria-hidden="true" className="my-1.5 flex items-center gap-2 text-gold">
                    <span className="h-px w-6 bg-gold/45" />
                    <span className="font-serif text-[0.62em] italic">◆</span>
                    <span className="h-px w-6 bg-gold/45" />
                  </span>
                )}
                <span
                  className="font-display text-[clamp(1rem,4.4vw,1.9rem)] tracking-[0.1em]"
                  style={{ lineHeight: 1.5, textShadow: '0 2px 16px rgba(0,0,0,0.55)' }}
                >
                  {c.brideDisplay}{' '}
                  <span className="font-script text-gold" style={{ letterSpacing: 0, fontSize: '1.18em' }}>
                    &amp;
                  </span>{' '}
                  {c.groomDisplay}
                </span>
              </span>
            ))}
          </h1>

          <Divider className="mt-2.5 sm:mt-3" max="max-w-[11rem]" />

          <p className="mt-3 font-sans text-[clamp(0.6rem,1.5vw,0.7rem)] font-normal uppercase tracking-[0.38em] text-champagne/90">
            {wedding.date.weekdayDisplay} · {wedding.date.day}{' '}
            {wedding.date.monthDisplay} {wedding.date.year}
          </p>

          <p className="mt-1.5 max-w-[30ch] font-serif text-[clamp(0.8rem,2vw,1rem)] italic leading-snug text-champagne/65">
            {wedding.texts.openingBride}
          </p>
        </motion.div>

        {/* ——— the envelope ——— */}
        <motion.div
          className="envelope-size relative z-10 mt-[clamp(0.8rem,2.4vh,1.6rem)]"
          style={{ aspectRatio: '1.46 / 1', perspective: 1600 }}
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.05, ease: EASE }}
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
        >
          {/* warm candlelight halo behind the envelope */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-14 -z-10 rounded-[50%]"
            style={{
              background:
                'radial-gradient(closest-side, rgba(230,206,158,0.24), rgba(214,184,126,0.08) 56%, transparent 78%)',
            }}
            animate={{ opacity: letterUp ? 0.5 : 1, scale: [1, 1.07, 1] }}
            transition={{
              opacity: { duration: 0.9 },
              scale: { duration: 7.5, repeat: Infinity, ease: 'easeInOut' },
            }}
          />

          <motion.div
            className="relative h-full w-full"
            style={{ rotateX, rotateY }}
          >
            <Envelope
              bowPhase={bowPhase}
              ribbonUntied={ribbonUntied}
              ribbonGone={ribbonGone}
              sealCracked={sealCracked}
              sealBroken={sealBroken}
              flapOpening={flapOpening}
              flapBehind={flapBehind}
              letterUp={letterUp}
              exiting={exiting}
              reduce={reduce}
            />
          </motion.div>

          {/* tap target on the envelope itself */}
          {!ribbonUntied && (
            <button
              type="button"
              onClick={open}
              tabIndex={-1}
              aria-hidden="true"
              className="group absolute inset-0 z-50 cursor-pointer bg-transparent"
            />
          )}

          {/* contact shadow on the table */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-5 left-1/2 h-7 w-[88%] -translate-x-1/2 rounded-[50%] bg-black/55 blur-xl"
            animate={{
              opacity: letterUp ? 0.16 : 0.54,
              scaleY: letterUp ? 0.48 : 1,
              y: letterUp ? 56 : 0,
            }}
            transition={{ duration: 1.0, ease: EASE }}
          />
        </motion.div>

        {/* ——— call to action ——— */}
        <motion.div
          className="mt-[clamp(1rem,2.8vh,1.85rem)] flex flex-col items-center gap-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: ribbonUntied ? 0 : 1, y: ribbonUntied ? 8 : 0 }}
          transition={{
            duration: 0.55,
            ease: EASE,
            delay: ribbonUntied ? 0 : reduce ? 0 : 0.6,
          }}
          style={{ pointerEvents: ribbonUntied ? 'none' : 'auto' }}
        >
          <button
            type="button"
            onClick={open}
            disabled={busy}
            aria-label="Open the wedding invitation"
            className="btn-gold group min-w-[15.5rem] touch-manipulation disabled:cursor-default"
          >
            <span className="relative z-10">{wedding.texts.open}</span>
          </button>

          <p className="flex items-center gap-2.5 font-sans text-[0.5rem] uppercase tracking-[0.3em] text-champagne/68">
            <span aria-hidden="true" className="h-px w-5 bg-gold/35" />
            {wedding.texts.openHint}
            <span aria-hidden="true" className="h-px w-5 bg-gold/35" />
          </p>
        </motion.div>
      </motion.div>

      <span className="sr-only">
        An invitation from Sifna K and Mohammed Fazil. Activate “Open the wedding
        invitation” to reveal it.
      </span>
    </motion.div>
  )
}

/* ─────────────────────────────────────────────────────────────
   The physical envelope assembly.
   LetterFace stays at zIndex=14 (behind Pocket zIndex=25, in front
   of Interior zIndex=6 and open Flap zIndex=4) so its base remains
   physically tucked inside the pocket as it rises out!
   ───────────────────────────────────────────────────────────── */
function Envelope({
  bowPhase,
  ribbonUntied,
  ribbonGone,
  sealCracked,
  sealBroken,
  flapOpening,
  flapBehind,
  letterUp,
  exiting,
  reduce,
}) {
  const dur = reduce ? 0.22 : undefined

  const envelopeSink = exiting
    ? { y: 145, scale: 0.88, rotate: -0.8, opacity: 0 }
    : letterUp
      ? { y: 58, scale: 0.94, rotate: -0.4, opacity: 1 }
      : { y: 0, scale: 1, rotate: 0, opacity: 1 }

  const sinkTransition = {
    duration: dur ?? (exiting ? 0.78 : 0.98),
    ease: EASE,
    opacity: { duration: exiting ? (reduce ? 0.18 : 0.52) : 0.35 },
  }

  return (
    <div className="relative h-full w-full">
      {/* 1. Envelope cast shadow */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[4px]"
        style={{
          zIndex: 1,
          boxShadow:
            '0 36px 65px -26px rgba(0,0,0,0.78), 0 8px 20px -8px rgba(0,0,0,0.48)',
        }}
        animate={envelopeSink}
        transition={sinkTransition}
      />

      {/* 2. 3D Triangular Flap */}
      <motion.div
        className="absolute inset-x-0 top-0"
        style={{
          height: '62%',
          perspective: 1400,
          zIndex: flapBehind ? 4 : 34,
        }}
        animate={envelopeSink}
        transition={sinkTransition}
      >
        <motion.div
          className="relative h-full w-full"
          style={{
            transformOrigin: 'top center',
            transformStyle: 'preserve-3d',
            willChange: 'transform',
          }}
          animate={
            flapOpening
              ? { rotateX: reduce ? -160 : -174 }
              : { rotateX: 0 }
          }
          transition={{
            duration: dur ?? 0.95,
            ease: SILK,
          }}
        >
          {/* Front ivory face */}
          <div
            className="absolute inset-0 overflow-hidden rounded-t-[4px]"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
            }}
          >
            <div className="paper-ivory absolute inset-0" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#f8f1e4]/70 via-[#efe6d3]/35 to-[#dfd2b9]/55" />
            <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent" />
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 100 41.3"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M0 0 L50 41.3 L100 0"
                fill="none"
                stroke="#b69a60"
                strokeOpacity="0.58"
                strokeWidth="1.2"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>

          {/* Inner botanical liner face */}
          <div
            className="absolute inset-0 overflow-hidden rounded-b-[4px]"
            style={{
              clipPath: 'polygon(50% 0, 100% 100%, 0 100%)',
              transform: 'rotateX(180deg)',
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              background: '#1f3024',
            }}
          >
            <div className="h-full w-full" style={{ transform: 'scaleY(-1)' }}>
              <img decoding="async"
                src="/media/envelope-liner-damask.webp"
                alt=""
                aria-hidden="true"
                className="h-full w-full object-cover object-bottom opacity-95"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgba(10,18,12,0.28)_0%,rgba(10,18,12,0.05)_55%,rgba(255,245,220,0.08)_100%)]" />
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 100 41.3"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M0 41.3 L50 0 L100 41.3"
                fill="none"
                stroke="#f3ebdd"
                strokeOpacity="0.88"
                strokeWidth="3.2"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M0 41.3 L50 0 L100 41.3"
                fill="none"
                stroke="#b69a60"
                strokeOpacity="0.65"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
        </motion.div>
      </motion.div>

      {/* 3. Envelope Interior */}
      <motion.div
        className="absolute inset-0 overflow-hidden rounded-[4px]"
        style={{
          zIndex: 6,
          background: '#1f3024',
          boxShadow: 'inset 0 4px 20px rgba(0,0,0,0.48)',
        }}
        animate={envelopeSink}
        transition={sinkTransition}
      >
        <img decoding="async"
          src="/media/envelope-liner-damask.webp"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-bottom opacity-95"
        />
        <div className="absolute inset-0 bg-[radial-gradient(80%_65%_at_50%_60%,transparent_40%,rgba(12,20,14,0.36)_100%)]" />
        <div className="absolute inset-0 ring-1 ring-inset ring-gold/35" />
        <div className="absolute inset-[5px] border border-gold/20" />
        <motion.div
          className="absolute inset-x-0 top-0 h-[18%] bg-gradient-to-b from-black/25 to-transparent"
          animate={{ opacity: flapOpening ? 1 : 0 }}
          transition={{ duration: dur ?? 0.85, ease: EASE }}
        />
      </motion.div>

      {/* 4. The Arched Floral Invitation Card — slides straight out of the pocket (base stays tucked inside!) */}
      <motion.div
        className="absolute left-[10%] right-[10%] top-[8%] h-[86%]"
        initial={false}
        animate={
          exiting
            ? { y: '-60%', scale: 1.22, rotate: 0, opacity: 0 }
            : letterUp
              ? { y: '-48%', scale: 1.04, rotate: -0.4, opacity: 1 }
              : { y: '6%', scale: 0.96, rotate: 0, opacity: 1 }
        }
        transition={{
          duration: dur ?? (exiting ? 0.78 : 0.98),
          ease: EASE,
          opacity: { duration: exiting ? (reduce ? 0.18 : 0.56) : 0.3, ease: EASE },
        }}
        style={{
          zIndex: exiting ? 36 : 14,
          willChange: 'transform, opacity',
        }}
      >
        <LetterFace visible={letterUp} />
      </motion.div>

      {/* 5. Front Pocket + V-crease */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{ zIndex: 25 }}
        animate={envelopeSink}
        transition={sinkTransition}
      >
        <div
          className="paper-ivory absolute inset-0 overflow-hidden rounded-[4px]"
          style={{
            clipPath: 'polygon(0 0, 50% 28%, 100% 0, 100% 100%, 0 100%)',
            boxShadow: 'inset 0 -16px 32px -18px rgba(88,68,38,0.58)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#f3ecdd]/75 via-transparent to-[#d5c6ab]/52" />
          <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-[#cbbba0]/35 to-transparent" />
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
            viewBox="0 0 100 68.5"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 68.5 L38 22 M100 68.5 L62 22"
              stroke="#9c804e"
              strokeOpacity="0.22"
              strokeWidth="0.9"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M0.4 68.5 L38.4 22.4 M99.6 68.5 L61.6 22.4"
              stroke="#fffdf7"
              strokeOpacity="0.35"
              strokeWidth="0.8"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <div className="absolute inset-x-0 bottom-0 h-px bg-white/45" />
        </div>

        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 100 68.5"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <filter
              id="creaseBlur"
              x="-20%"
              y="-40%"
              width="140%"
              height="180%"
            >
              <feGaussianBlur stdDeviation="1.1" />
            </filter>
            <linearGradient id="creaseFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6b5024" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#6b5024" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M1 1 L50 19.6 L99 1 L99 4.8 L50 23.4 L1 4.8 Z"
            fill="url(#creaseFade)"
            filter="url(#creaseBlur)"
            opacity="0.75"
          />
          <path
            d="M0 0 L50 19.2 L100 0"
            fill="none"
            stroke="#a3854f"
            strokeOpacity="0.45"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M0 0.8 L50 20 L100 0.8"
            fill="none"
            stroke="#fffaf0"
            strokeOpacity="0.38"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </motion.div>

      {/* 6. Ribbon, Silk Bow, Wax Seal & Petal Burst */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{ zIndex: 40 }}
        animate={envelopeSink}
        transition={sinkTransition}
      >
        <Ribbon
          bowPhase={bowPhase}
          untied={ribbonUntied}
          gone={ribbonGone}
          sealCracked={sealCracked}
          sealBroken={sealBroken}
          flapOpening={flapOpening}
          reduce={reduce}
        />
      </motion.div>
    </div>
  )
}

/* Miniature floral-crowned card emerging seamlessly from the pocket */
function LetterFace({ visible }) {
  return (
    <div
      className="paper-ivory relative h-full w-full overflow-hidden rounded-t-[88px] rounded-b-[6px]"
      style={{
        fontSize: 'clamp(7.5px, 2.25vw, 10.5px)',
        boxShadow:
          '0 28px 50px -18px rgba(18,14,8,0.68), 0 4px 12px -2px rgba(26,20,10,0.35), inset 0 0 0 1px rgba(255,255,255,0.45)',
      }}
    >
      <div className="pointer-events-none absolute inset-[0.48em] rounded-t-[84px] rounded-b-[4px] border border-gold/55" />
      <div className="pointer-events-none absolute inset-[0.76em] rounded-t-[80px] rounded-b-[2px] border border-gold/25" />

      <img decoding="async"
        src="/media/floral-arch-crown.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[0.3rem] mx-auto w-[56%] opacity-90"
      />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 w-[64%]"
        style={{
          background:
            'linear-gradient(100deg, transparent 0%, rgba(255,252,240,0.58) 50%, transparent 100%)',
        }}
        initial={{ x: '-130%' }}
        animate={{ x: visible ? '230%' : '-130%' }}
        transition={{ duration: 1.4, ease: 'easeInOut', delay: visible ? 0.2 : 0 }}
      />

      <div className="relative flex h-full flex-col items-center justify-center px-[1.5em] pt-[18%] text-center">
        <p
          className="font-display leading-none text-gold/90"
          style={{ fontSize: '0.58em', letterSpacing: '0.4em' }}
        >
          S · F &nbsp;·&nbsp; S · A
        </p>

        <p
          dir="rtl"
          lang="ar"
          className="mt-[0.35em] font-arabic leading-[1.5] text-goldMuted"
          style={{ fontSize: '0.9em' }}
        >
          {wedding.arabic.bismillah}
        </p>

        {wedding.couples.map((c, i) => (
          <span key={c.id} className="flex flex-col items-center">
            {i > 0 && (
              <span aria-hidden="true" className="my-[0.18em] h-px w-[3.4em] bg-gold/45" />
            )}
            <p
              className="font-display text-darkOlive"
              style={{ fontSize: '1.06em', letterSpacing: '0.07em', lineHeight: 1.6 }}
            >
              {c.brideDisplay}{' '}
              <span className="font-script text-gold" style={{ letterSpacing: 0 }}>
                &amp;
              </span>{' '}
              {c.groomDisplay}
            </p>
          </span>
        ))}

        <div aria-hidden="true" className="mt-[0.55em] h-px w-[4em] bg-gold/45" />

        <p
          className="mt-[0.45em] font-sans uppercase text-darkOlive/85"
          style={{ fontSize: '0.45em', letterSpacing: '0.24em' }}
        >
          {wedding.date.weekdayDisplay} · {wedding.date.day}{' '}
          {wedding.date.monthDisplay} {wedding.date.year}
        </p>
      </div>

      <img decoding="async"
        src="/media/floral-bouquet-corner.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[4%] -left-[4%] w-[24%] -rotate-90 opacity-75"
      />
      <img decoding="async"
        src="/media/floral-bouquet-corner.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[4%] -right-[4%] w-[24%] rotate-180 opacity-75"
      />
    </div>
  )
}

/* Satin ribbon sash (clipped cleanly to the envelope so it never sticks out like rigid bars),
   animated silk bow, and tactile wax seal break */
function Ribbon({
  bowPhase,
  untied,
  gone,
  sealCracked,
  sealBroken,
  flapOpening,
  reduce,
}) {
  const [waxCleared, setWaxCleared] = useState(false)
  useEffect(() => {
    if (!sealBroken) {
      setWaxCleared(false)
      return undefined
    }
    const id = setTimeout(() => setWaxCleared(true), 760)
    return () => clearTimeout(id)
  }, [sealBroken])

  const bandStyle = {
    background:
      'linear-gradient(180deg, #FFFDF6 0%, #F4E9D2 18%, #E5D4B3 46%, #CCB68D 64%, #EADCC0 84%, #FCF4E3 100%)',
    boxShadow:
      '0 4px 9px -3px rgba(52,38,16,0.4), 0 1px 0 rgba(255,255,255,0.75) inset, 0 -1px 0 rgba(120,98,60,0.28) inset',
  }

  return (
    <>
      {/* Ribbon bands clipped cleanly within envelope silhouette */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[4px]">
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0"
          style={{
            top: '39.5%',
            height: 'clamp(12px, 5.2%, 18px)',
            background:
              'linear-gradient(180deg, rgba(48,34,12,0.2), rgba(48,34,12,0.04))',
            filter: 'blur(3px)',
          }}
          animate={{ opacity: gone ? 0 : untied ? 0.45 : 0.85 }}
          transition={{ duration: reduce ? 0.18 : 0.4 }}
        />

        {/* Left sash retracts smoothly around the left edge of the envelope */}
        <motion.div
          className="absolute origin-left border-y border-gold/30"
          style={{
            top: '38%',
            left: 0,
            width: '50.5%',
            height: 'clamp(11px, 4.8%, 17px)',
            willChange: 'transform, opacity',
            ...bandStyle,
          }}
          animate={
            gone
              ? { scaleX: 0, opacity: 0, y: 2 }
              : untied
                ? { scaleX: 0.96, opacity: 0.95, y: 1 }
                : { scaleX: 1, opacity: 1, y: 0 }
          }
          transition={{
            duration: reduce ? 0.2 : gone ? 0.48 : 0.42,
            ease: SILK,
          }}
        />

        {/* Right sash retracts smoothly around the right edge of the envelope */}
        <motion.div
          className="absolute origin-right border-y border-gold/30"
          style={{
            top: '38%',
            right: 0,
            width: '50.5%',
            height: 'clamp(11px, 4.8%, 17px)',
            willChange: 'transform, opacity',
            ...bandStyle,
          }}
          animate={
            gone
              ? { scaleX: 0, opacity: 0, y: 2 }
              : untied
                ? { scaleX: 0.96, opacity: 0.95, y: 1 }
                : { scaleX: 1, opacity: 1, y: 0 }
          }
          transition={{
            duration: reduce ? 0.2 : gone ? 0.48 : 0.42,
            ease: SILK,
          }}
        />
      </div>

      {/* Silk Bow */}
      <div
        className="pointer-events-none absolute"
        style={{
          top: '38%',
          left: '50%',
          width: 'clamp(74px, 34%, 162px)',
          transform: 'translate(-50%, -27%)',
        }}
      >
        <motion.div
          className="relative w-full"
          style={{ willChange: 'transform, opacity' }}
          animate={
            gone
              ? { opacity: 0, y: 14, scale: 0.88 }
              : untied
                ? { opacity: 1, y: 2, scale: 1 }
                : { opacity: 1, y: 0, scale: 1 }
          }
          transition={{
            duration: reduce ? 0.18 : 0.46,
            ease: EASE,
          }}
        >
          <RibbonBow
            className="h-auto w-full drop-shadow-[0_6px_8px_rgba(46,32,12,0.34)]"
            phase={bowPhase}
          />
        </motion.div>
      </div>

      {/* Wax Seal */}
      <div
        className="pointer-events-none absolute"
        style={{
          top: '63.5%',
          left: '50%',
          width: 'clamp(52px, 20%, 96px)',
          aspectRatio: '1 / 1',
          transform: 'translate(-50%, -50%)',
        }}
      >
        {/* soft golden pulse on idle */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-[-24%] rounded-full"
          style={{
            background:
              'radial-gradient(closest-side, rgba(226,188,118,0.36), rgba(214,178,110,0.08) 56%, transparent 78%)',
          }}
          initial={false}
          animate={{ opacity: untied ? 0 : [0.42, 0.88, 0.42] }}
          transition={{ duration: 4.2, repeat: untied ? 0 : Infinity, ease: 'easeInOut' }}
        />

        {/* seal contact shadow */}
        {!sealBroken && (
          <div
            aria-hidden="true"
            className="absolute inset-[6%] rounded-full"
            style={{
              background:
                'radial-gradient(closest-side, rgba(46,32,12,0.34), rgba(46,32,12,0.12) 58%, transparent 76%)',
              transform: 'translateY(7%) scale(1.04)',
            }}
          />
        )}

        {/* intact / hairline-cracked seal (unmounts the instant it splits for crisp 60fps) */}
        {!sealBroken && (
          <motion.div
            className="absolute inset-0"
            style={{ willChange: 'transform' }}
            animate={sealCracked ? { scale: [1, 0.95, 1.04] } : { scale: 1 }}
            transition={{ duration: reduce ? 0.14 : 0.24, ease: EASE }}
          >
            <WaxSeal size="100%" className="h-full w-full" initials={wedding.sealInitials} cracked={sealCracked} />
          </motion.div>
        )}

        {/* brief warm golden flash along the crack */}
        {sealCracked && !waxCleared && (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(255,248,220,0.9) 0%, rgba(216,182,110,0.4) 45%, transparent 75%)',
            }}
            initial={{ scale: 0.4, opacity: 0.95 }}
            animate={{ scale: 1.9, opacity: 0 }}
            transition={{ duration: reduce ? 0.18 : 0.42, ease: 'easeOut' }}
          />
        )}

        {/* split wax halves peeling apart & tumbling downward */}
        {sealBroken && !waxCleared && (
          <>
            <motion.div
              className="absolute inset-0"
              style={{
                willChange: 'transform, opacity',
                clipPath:
                  'polygon(0 0, 52% 0, 46% 18%, 55% 34%, 46% 52%, 54% 70%, 46% 86%, 51% 100%, 0 100%)',
              }}
              initial={{ x: 0, y: 0, rotate: 0, scale: 1.02, opacity: 1 }}
              animate={{ x: '-38%', y: '52%', rotate: -34, scale: 0.86, opacity: 0 }}
              transition={{
                duration: reduce ? 0.22 : 0.68,
                ease: SILK,
                opacity: { duration: reduce ? 0.18 : 0.38, delay: reduce ? 0 : 0.22 },
              }}
            >
              <WaxSeal size="100%" className="h-full w-full" initials={wedding.sealInitials} />
            </motion.div>
            <motion.div
              className="absolute inset-0"
              style={{
                willChange: 'transform, opacity',
                clipPath:
                  'polygon(52% 0, 100% 0, 100% 100%, 51% 100%, 46% 86%, 54% 70%, 46% 52%, 55% 34%, 46% 18%)',
              }}
              initial={{ x: 0, y: 0, rotate: 0, scale: 1.02, opacity: 1 }}
              animate={{ x: '38%', y: '52%', rotate: 34, scale: 0.86, opacity: 0 }}
              transition={{
                duration: reduce ? 0.22 : 0.68,
                ease: SILK,
                opacity: { duration: reduce ? 0.18 : 0.38, delay: reduce ? 0 : 0.24 },
                delay: reduce ? 0 : 0.03,
              }}
            >
              <WaxSeal size="100%" className="h-full w-full" initials={wedding.sealInitials} />
            </motion.div>
          </>
        )}
      </div>

      <AnimatePresence>
        {flapOpening && !reduce && <PetalBurst />}
      </AnimatePresence>
    </>
  )
}

/* Petals & golden sparkles lifting out of the freshly unsealed envelope */
function PetalBurst() {
  const petals = [
    { x: -84, y: -106, r: -54, s: 0.95, d: 0 },
    { x: -34, y: -142, r: 32, s: 1.1, d: 0.08 },
    { x: 28, y: -128, r: -28, s: 0.9, d: 0.14 },
    { x: 80, y: -96, r: 62, s: 1.05, d: 0.04 },
    { x: -116, y: -56, r: 18, s: 0.75, d: 0.2 },
    { x: 110, y: -50, r: -40, s: 0.8, d: 0.12 },
  ]
  const sparks = [
    { x: -46, y: -88, d: 0.04 },
    { x: -14, y: -115, d: 0.1 },
    { x: 18, y: -105, d: 0.06 },
    { x: 52, y: -82, d: 0.14 },
    { x: -68, y: -64, d: 0.18 },
    { x: 64, y: -58, d: 0.08 },
  ]

  return (
    <div
      className="pointer-events-none absolute inset-0 z-50"
      aria-hidden="true"
    >
      {petals.map((p, i) => (
        <motion.img decoding="async"
          key={`petal-${i}`}
          src="/media/floral-bloom-light.webp"
          alt=""
          className="absolute left-1/2 top-[38%]"
          style={{ width: 16 * p.s }}
          initial={{ x: 0, y: 0, opacity: 0, scale: 0.35, rotate: 0 }}
          animate={{
            x: p.x,
            y: p.y,
            opacity: [0, 0.72, 0],
            scale: [0.35, p.s, p.s * 0.9],
            rotate: p.r,
          }}
          transition={{
            duration: 3.0,
            ease: 'easeOut',
            delay: p.d,
            times: [0, 0.32, 1],
          }}
        />
      ))}
      {sparks.map((s, i) => (
        <motion.span
          key={`spark-${i}`}
          className="absolute left-1/2 top-[40%] h-1.5 w-1.5 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255,248,225,1) 0%, rgba(214,178,108,0.7) 60%, transparent 100%)',
            boxShadow: '0 0 8px rgba(226,196,132,0.85)',
          }}
          initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
          animate={{
            x: s.x,
            y: s.y,
            opacity: [0, 0.9, 0],
            scale: [0.4, 1.2, 0.5],
          }}
          transition={{
            duration: 2.0,
            ease: 'easeOut',
            delay: s.d,
            times: [0, 0.3, 1],
          }}
        />
      ))}
    </div>
  )
}

/* Luminous botanical garlands + background wreath framing the dark table */
function SceneAtmosphere({ floralX, floralY, dim }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <motion.img decoding="async"
        src="/media/floral-wreath-light.webp"
        alt=""
        className="absolute inset-x-0 top-[8%] mx-auto w-[110vw] max-w-[680px] opacity-[0.09] sm:w-[46vw]"
        style={{ x: floralY }}
      />
      <motion.img decoding="async"
        src="/media/floral-garland-dark.webp"
        alt=""
        className="absolute -left-[6%] -top-[4%] w-[58vw] max-w-[320px] opacity-[0.48] sm:-left-[2%] sm:-top-[2%] sm:w-[25vw] sm:max-w-[340px]"
        style={{ x: floralX, y: floralY }}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: dim ? 0.16 : 0.48, scale: 1 }}
        transition={{ duration: 2.0, ease: EASE, delay: 0.2 }}
      />
      <motion.img decoding="async"
        src="/media/floral-garland-dark.webp"
        alt=""
        className="absolute -bottom-[4%] -right-[6%] w-[58vw] max-w-[320px] opacity-[0.45] sm:-bottom-[3%] sm:-right-[2%] sm:w-[25vw] sm:max-w-[340px]"
        style={{ x: floralX, y: floralY, rotate: 180 }}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: dim ? 0.14 : 0.45, scale: 1 }}
        transition={{ duration: 2.2, ease: EASE, delay: 0.35 }}
      />
      <motion.img decoding="async"
        src="/media/floral-jasmine-light.webp"
        alt=""
        className="absolute -right-[16%] top-[10%] w-[44vw] max-w-[230px] opacity-[0.18] sm:-right-[4%] sm:w-[17vw]"
        style={{ x: floralY, rotate: 172 }}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: dim ? 0.08 : 0.18, scale: 1 }}
        transition={{ duration: 2.2, ease: EASE, delay: 0.45 }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_42%,transparent_28%,rgba(8,14,10,0.62)_100%)]" />
    </div>
  )
}
