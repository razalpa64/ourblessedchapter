import { wedding } from '../data/wedding'

/**
 * Generates and downloads a standards-compliant .ics calendar invite
 * for the wedding day (17 January 2027, Nikkah 9:00 AM IST = 03:30 UTC,
 * Wedding Ceremony starting 11:00 AM IST).
 */
export function downloadWeddingCalendar() {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Sifna & Mohammed Fazil//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:sifna-fazil-wedding-20270117@invitation',
    'DTSTAMP:20261217T120000Z',
    'DTSTART:20270117T033000Z',
    'DURATION:PT4H',
    `SUMMARY:Wedding of ${wedding.bride} & ${wedding.groom}`,
    `DESCRIPTION:Nikkah: ${wedding.time.nikkah} | Wedding Ceremony: ${wedding.time.ceremony} — ${wedding.bride} (${wedding.brideParents}) & ${wedding.groom} (${wedding.groomParents})`,
    `LOCATION:${wedding.venue.name}, ${wedding.venue.oneLine}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ]

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'Sifna-and-Mohammed-Fazil-Wedding.ics'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
