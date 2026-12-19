import { wedding } from '../data/wedding'

/**
 * Generates and downloads a standards-compliant .ics calendar invite with
 * both functions of the day (17 January 2027 — Nikkah 9:00–10:00 AM IST,
 * Wedding Ceremony starting 11:00 AM IST).
 */
export function downloadWeddingCalendar() {
  const coupleLine = wedding.couples
    .map((c) => `${c.bride} & ${c.groom}`)
    .join(' · ')
  const location = `${wedding.venue.name}, ${wedding.venue.oneLine}`

  const events = [
    {
      uid: 'nikkah-20270117@invitation',
      start: '20270117T033000Z', // 09:00 IST
      duration: 'PT1H',
      summary: `Nikkah — ${coupleLine}`,
      description: `Nikkah: ${wedding.time.nikkah} — ${coupleLine}. Each celebration includes its own nikkah and ceremony, held back to back.`,
    },
    {
      uid: 'ceremony-20270117@invitation',
      start: '20270117T050000Z', // 11:00 IST
      duration: 'PT3H',
      summary: `Wedding Ceremony — ${coupleLine}`,
      description: `Wedding Ceremony: ${wedding.time.ceremony} — ${coupleLine}. Each celebration includes its own nikkah and ceremony, held back to back.`,
    },
  ]

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Sifna & Safna Weddings//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
  ]

  for (const e of events) {
    lines.push(
      'BEGIN:VEVENT',
      `UID:${e.uid}`,
      'DTSTAMP:20261217T120000Z',
      `DTSTART:${e.start}`,
      `DURATION:${e.duration}`,
      `SUMMARY:${e.summary}`,
      `DESCRIPTION:${e.description}`,
      `LOCATION:${location}`,
      'STATUS:CONFIRMED',
      'END:VEVENT'
    )
  }

  lines.push('END:VCALENDAR')

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'Wedding-17-January-2027.ics'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
