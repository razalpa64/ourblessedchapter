import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { CalendarCheck, CalendarDays, CalendarPlus, Clock, ExternalLink, HeartHandshake, MapPin, Navigation } from 'lucide-react'
import { mapsDirections, mapsUrl, venueGeo, wedding } from '../data/wedding'
import { downloadWeddingCalendar } from '../utils/calendar'
import { CornerCurl, Divider, Flourish } from './Ornaments'
import { Reveal } from './Reveal'

const EASE = [0.22, 1, 0.36, 1]

const details = [
  {
    icon: CalendarDays,
    label: 'The Day',
    value: '17 January 2027',
    sub: wedding.date.weekday,
  },
  {
    icon: MapPin,
    label: 'The Venue',
    value: wedding.venue.name,
    sub: 'Kottakkal, Kerala',
  },
  {
    icon: HeartHandshake,
    label: 'Nikkah',
    value: wedding.time.nikkah,
    sub: 'Indian Standard Time',
  },
  {
    icon: Clock,
    label: 'Wedding Ceremony',
    value: wedding.time.ceremony,
    sub: 'Indian Standard Time',
  },
]

/**
 * SECTION 4 — event details & venue map on a warm ivory band.
 */
export default function EventDetails() {
  const [saved, setSaved] = useState(false)
  const [tilesReady, setTilesReady] = useState(false)
  const mapElRef = useRef(null)

  /* Live OpenStreetMap — no key, no embed frame that a proxy can block.
     The sketch underneath stays visible until the tiles actually arrive,
     and the pin starts on the verified town centre then flies to the
     building once Nominatim geocodes the real address. */
  useEffect(() => {
    if (!mapElRef.current) return undefined
    setTilesReady(false)
    const mobile = window.matchMedia('(hover: none), (max-width: 640px)').matches
    const map = L.map(mapElRef.current, {
      zoomControl: false,
      scrollWheelZoom: false,
      dragging: !mobile,
      // a click anywhere on the map opens Google Maps (see below), so
      // double-click zoom would fight the navigation — and keyboard pan
      // gives way to Enter/Space opening the link instead
      doubleClickZoom: false,
      keyboard: false,
      attributionControl: true,
      fadeAnimation: true,
    })
    map.attributionControl.setPrefix('')
    const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap contributors',
    })
    tiles.on('load', () => setTilesReady(true))
    tiles.addTo(map)

    const goldPin = L.divIcon({
      className: '',
      iconSize: [26, 34],
      iconAnchor: [13, 32],
      html:
        '<span style="display:block;filter:drop-shadow(0 3px 4px rgba(30,20,8,0.45))">' +
        '<svg viewBox="0 0 26 34" width="26" height="34" aria-hidden="true">' +
        '<path d="M13 1C6.4 1 1 6.4 1 13c0 8.6 12 20 12 20s12-11.4 12-20C25 6.4 19.6 1 13 1z" fill="#b69a60" stroke="#77572a" stroke-width="1.4"/>' +
        '<circle cx="13" cy="13" r="4.6" fill="#2b2213"/></svg></span>',
    })
    const marker = L.marker(venueGeo.defaultCenter, { icon: goldPin, keyboard: false }).addTo(map)
    map.setView(venueGeo.defaultCenter, venueGeo.defaultZoom, { animate: false })

    // tap/click the map → jump to the same location in Google Maps.
    // Leaflet suppresses clicks after its own drags, but dragging is
    // disabled on touch widths — so track pointer movement ourselves
    // and ignore anything that moved more than a tap's worth.
    const container = map.getContainer()
    let downX = 0
    let downY = 0
    let isDown = false
    let moved = false
    container.addEventListener('pointerdown', (e) => {
      isDown = true
      moved = false
      downX = e.clientX
      downY = e.clientY
    })
    container.addEventListener(
      'pointermove',
      (e) => {
        if (isDown && Math.hypot(e.clientX - downX, e.clientY - downY) > 8) {
          moved = true
        }
      },
      { passive: true },
    )
    container.addEventListener('pointerup', () => {
      isDown = false
    })
    container.addEventListener('pointercancel', () => {
      isDown = false
    })
    map.on('click', () => {
      if (moved) return
      window.open(mapsUrl, '_blank', 'noopener,noreferrer')
    })

    // refine the pin with a live geocode of the supplied address
    let cancelled = false
    ;(async () => {
      for (const q of [venueGeo.query, venueGeo.fallbackQuery]) {
        try {
          const url =
            'https://nominatim.openstreetmap.org/search?format=json&limit=1' +
            '&viewbox=75.90,11.06,76.06,10.94&bounded=1&q=' +
            encodeURIComponent(q)
          const res = await fetch(url, { headers: { Accept: 'application/json' } })
          if (!res.ok) continue
          const data = await res.json()
          if (!cancelled && Array.isArray(data) && data.length) {
            const ll = [parseFloat(data[0].lat), parseFloat(data[0].lon)]
            if (ll.every(Number.isFinite)) {
              marker.setLatLng(ll)
              map.flyTo(ll, venueGeo.geocodedZoom, { duration: 1.4 })
              break
            }
          }
        } catch {
          /* network blocked → keep the verified fallback pin */
        }
      }
    })()

    // the map mounts mid-reveal; give its container a beat to settle
    const t = window.setTimeout(() => map.invalidateSize(), 700)
    return () => {
      cancelled = true
      window.clearTimeout(t)
      map.remove()
    }
  }, [])

  const onSaveDate = () => {
    downloadWeddingCalendar()
    setSaved(true)
    window.setTimeout(() => setSaved(false), 2600)
  }

  return (
    <section
      id="details"
      aria-labelledby="details-title"
      className="paper-ivory relative isolate z-10 overflow-hidden px-4 py-24 text-darkOlive shadow-[0_-24px_50px_-22px_rgba(0,0,0,0.55),0_24px_50px_-22px_rgba(0,0,0,0.55)] sm:py-32"
    >
      {/* lush bespoke rose & jasmine corner sprays */}
      <img
        src="/media/floral-bouquet-corner.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute bottom-[7%] right-0 w-[min(42vw,12rem)] rotate-180 opacity-60 sm:bottom-[6%] sm:right-0 sm:w-[min(23vw,15rem)] sm:opacity-75"
      />
      <img
        src="/media/floral-bouquet-corner.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute left-0 top-0 w-[min(34vw,9rem)] opacity-55 sm:left-0 sm:top-0 sm:w-[min(19vw,12rem)] sm:opacity-75"
      />

      {/* top & bottom double gold cardstock seams */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gold/55" />
      <div aria-hidden="true" className="absolute inset-x-0 top-[4px] h-px bg-gold/20" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-[4px] h-px bg-gold/20" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-gold/55" />

      <img
        src="/media/floral-arch-crown.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute left-1/2 top-[16%] w-[82vw] max-w-[34rem] -translate-x-1/2 opacity-[0.12] sm:top-[12%] sm:w-[40vw]"
      />
      <img
        src="/media/floral-jasmine-gold.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute -left-8 top-[44%] hidden w-[14vw] max-w-[11rem] opacity-40 mix-blend-multiply sm:block"
      />
      <img
        src="/media/floral-jasmine-gold.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute -right-8 top-[42%] hidden w-[14vw] max-w-[11rem] scale-x-[-1] opacity-40 mix-blend-multiply sm:block"
      />

      <div className="relative mx-auto w-full max-w-[54rem]">
        <Reveal className="flex flex-col items-center text-center">
          <p className="eyebrow text-goldMuted">{wedding.texts.detailsTitle}</p>
          <h2
            id="details-title"
            className="mt-4 flex flex-col items-center font-display leading-[1.5] text-darkOlive"
            style={{ fontSize: 'clamp(1.2rem, 4.5vw, 1.95rem)', letterSpacing: '0.1em' }}
          >
            {wedding.couples.map((c, i) => (
              <span key={c.id} className="flex items-baseline gap-2">
                {i > 0 && (
                  <span aria-hidden="true" className="mr-1 font-serif text-[0.42em] text-goldMuted">
                    ◆
                  </span>
                )}
                <span>
                  {c.brideDisplay}{' '}
                  <span className="font-serif italic text-goldMuted">&amp;</span>{' '}
                  {c.groomDisplay}
                </span>
              </span>
            ))}
          </h2>
          <Flourish className="mt-5 h-3 w-[10rem] text-gold" />
          <p className="mt-5 max-w-[42ch] font-serif text-[clamp(0.92rem,3.4vw,1.05rem)] italic leading-relaxed text-darkOlive/72">
            Each celebration includes its own nikkah and ceremony — held back to back on the
            same day.
          </p>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-[38rem] gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5">
          {details.map((d, i) => (
            <Reveal key={d.label} delay={0.1 + i * 0.1} y={24}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ duration: 0.55, ease: EASE }}
                className="group relative flex h-full flex-col items-center border border-gold/45 bg-gradient-to-b from-white/55 to-white/25 px-4 py-7 text-center shadow-[0_16px_36px_-24px_rgba(38,28,12,0.45)] backdrop-blur-[1px] transition-all duration-500 hover:border-gold/85 hover:from-white/70 hover:shadow-[0_24px_46px_-24px_rgba(168,138,83,0.48)]"
              >
                <span aria-hidden="true" className="absolute inset-x-8 top-0 h-[2px] bg-gradient-to-r from-transparent via-gold/55 to-transparent transition-opacity duration-500 group-hover:via-gold" />
                <CornerCurl className="absolute left-1 top-1 h-5 w-5 text-gold/50 transition-colors duration-300 group-hover:text-gold" />
                <CornerCurl className="absolute bottom-1 right-1 h-5 w-5 text-gold/50 [transform:scale(-1)] transition-colors duration-300 group-hover:text-gold" />

                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/10 ring-1 ring-gold/30 transition-all duration-500 group-hover:scale-110 group-hover:bg-gold/15 group-hover:ring-gold/55">
                  <d.icon
                    className="h-[1.15rem] w-[1.15rem] text-goldMuted"
                    strokeWidth={1.3}
                    aria-hidden="true"
                  />
                </span>
                <p className="eyebrow mt-4 text-goldMuted">{d.label}</p>
                <p
                  className="mt-2.5 font-display leading-snug text-darkOlive"
                  style={{ fontSize: 'clamp(0.95rem, 3.4vw, 1.08rem)', letterSpacing: '0.06em' }}
                >
                  {d.value}
                </p>
                <p className="mt-1.5 font-sans text-[0.55rem] uppercase tracking-[0.22em] text-darkOlive/55">
                  {d.sub}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* live map */}
        <Reveal delay={0.42} className="mt-12 w-full">
          <div className="mx-auto w-full max-w-[35rem]">
            <div className="relative border border-gold/45 bg-white/45 p-2 shadow-[0_24px_52px_-30px_rgba(38,28,12,0.72)] sm:p-2.5">
              <CornerCurl className="pointer-events-none absolute -left-[2px] -top-[2px] h-6 w-6 text-gold/60" />
              <CornerCurl className="pointer-events-none absolute -right-[2px] -top-[2px] h-6 w-6 text-gold/60 [transform:scaleX(-1)]" />
              <CornerCurl className="pointer-events-none absolute -bottom-[2px] -left-[2px] h-6 w-6 text-gold/60 [transform:scaleY(-1)]" />
              <CornerCurl className="pointer-events-none absolute -bottom-[2px] -right-[2px] h-6 w-6 text-gold/60 [transform:scale(-1)]" />

              {/* live map over the venue sketch: the sketch shows through
                  until the OpenStreetMap tiles are actually loaded.
                  The wrapper carries the height (all children are absolute) */}
              <div className="relative h-[230px] overflow-hidden bg-[#e8e0d0] sm:h-[270px]">
                <img
                  src="/media/venue-sketch.webp"
                  alt=""
                  aria-hidden="true"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                {/* className is pinned (incl. leaflet-container) so React
                    re-renders never wipe the classes Leaflet adds at init;
                    opacity lives in style, which React updates per-property */}
                <div
                  ref={mapElRef}
                  role="link"
                  tabIndex={0}
                  aria-label={`Open ${wedding.venue.name} in Google Maps — Kottakkal, Kerala`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      window.open(mapsUrl, '_blank', 'noopener,noreferrer')
                    }
                  }}
                  className="leaflet-container absolute inset-0 h-[230px] w-full transition-opacity duration-700 sm:h-[270px]"
                  style={{
                    background: 'transparent',
                    isolation: 'isolate',
                    filter: 'saturate(0.76) sepia(0.06) contrast(1.03)',
                    opacity: tilesReady ? 1 : 0,
                    cursor: 'pointer',
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 border border-darkOlive/10"
                />
              </div>

              <div className="flex items-start justify-between gap-3 px-2 pb-1.5 pt-3.5 text-left">
                <div>
                  <p className="flex items-center gap-1.5 font-sans text-[0.52rem] uppercase tracking-[0.24em] text-darkOlive/70">
                    <MapPin className="h-3 w-3 shrink-0 text-goldMuted" strokeWidth={1.5} aria-hidden="true" />
                    {wedding.venue.nameDisplay}
                  </p>
                  <p className="mt-1.5 pl-[1.1rem] font-sans text-[0.56rem] font-light leading-[1.7] tracking-[0.12em] text-darkOlive/55">
                    {wedding.venue.oneLine}
                  </p>
                </div>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-flex shrink-0 items-center gap-1.5 font-sans text-[0.52rem] uppercase tracking-[0.22em] text-darkOlive/75 underline decoration-gold/55 decoration-1 underline-offset-4 transition-colors duration-300 hover:text-darkOlive"
                >
                  Open in Maps
                  <ExternalLink className="h-2.5 w-2.5" strokeWidth={1.8} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-3.5">
              <a
                href={mapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold btn-gold-ink w-full max-w-[16.5rem] sm:w-auto sm:min-w-[14rem]"
                aria-label={`Get directions to ${wedding.venue.name}, Kottakkal, Kerala — opens Google Maps`}
              >
                <Navigation className="h-3.5 w-3.5" strokeWidth={1.4} aria-hidden="true" />
                <span className="relative z-10">{wedding.texts.directions}</span>
              </a>
              <button
                type="button"
                onClick={onSaveDate}
                className="btn-gold btn-gold-ink w-full max-w-[16.5rem] sm:w-auto sm:min-w-[13.5rem]"
              >
                {saved ? (
                  <CalendarCheck className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                ) : (
                  <CalendarPlus className="h-3.5 w-3.5" strokeWidth={1.4} aria-hidden="true" />
                )}
                <span className="relative z-10">{saved ? 'Saved to Calendar' : wedding.texts.saveDate}</span>
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.54} className="mt-11 flex justify-center">
          <Divider max="max-w-[8rem]" color="rgba(52,58,43,0.28)" />
        </Reveal>
      </div>
    </section>
  )
}
