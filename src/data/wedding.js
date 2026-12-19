/**
 * Single source of truth for the wedding details.
 * Nothing here may be invented — every value is supplied by the couple.
 */
export const wedding = {
  bride: 'Sifna K',
  groom: 'Mohammed Fazil',
  brideDisplay: 'SIFNA K',
  groomDisplay: 'MOHAMMED FAZIL',
  brideParents: 'Daughter of Kunhi Mohammed & Mumthaz',
  groomParents: 'Son of Faizal & Sulaika',
  initials: { left: 'S', right: 'F' },
  monogram: 'S · F',
  /* two wedding functions on the same day — order is the order of the day */
  couples: [
    {
      id: 'sifna-fazil',
      bride: 'Sifna K',
      brideDisplay: 'SIFNA K',
      brideParents: 'Daughter of Kunhi Mohammed & Mumthaz',
      groom: 'Mohammed Fazil',
      groomDisplay: 'MOHAMMED FAZIL',
      groomParents: 'Son of Faizal & Sulaika',
    },
    {
      id: 'safna-ameer',
      bride: 'Safna',
      brideDisplay: 'SAFNA',
      brideParents: 'Daughter of Kunhi Mohammed & Mumthaz',
      groom: 'Ameer',
      groomDisplay: 'AMEER',
      groomParents: 'Son of Kunjalavihaji & Fathima',
    },
  ],
  /* embossed on the wax seal: S·F · S·A */
  sealInitials: ['S', 'F', 'S', 'A'],
  // Sunday, 17 January 2027, Nikkah 9:00–10:00 AM, Wedding Ceremony starting 11:00 AM IST
  dateISO: '2027-01-17T09:00:00+05:30',
  date: {
    weekday: 'Sunday',
    weekdayDisplay: 'SUNDAY',
    day: '17',
    month: 'January',
    monthDisplay: 'JANUARY',
    year: '2027',
    numeric: '17.01.2027',
    full: 'Sunday, 17 January 2027',
  },
  time: {
    display: '11:00 AM',
    label: 'STARTING 11:00 AM',
    nikkah: '9:00 AM – 10:00 AM',
    nikkahShort: '9:00 – 10:00 AM',
    ceremony: 'Starting 11:00 AM',
    ceremonyShort: '11:00 AM Onwards',
  },
  schedule: [
    { label: 'Nikkah', time: '9:00 AM – 10:00 AM' },
    { label: 'Wedding Ceremony', time: 'Starting 11:00 AM' },
  ],
  venue: {
    name: 'KNG Auditorium',
    nameDisplay: 'KNG AUDITORIUM',
    lines: ['Kalluvettupaara, Swagathamad,', 'Kottakkal, Kerala.'],
    oneLine: 'Kalluvettupaara, Swagathamad, Kottakkal, Kerala',
  },
  arabic: {
    bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    bismillahMeaning: 'In the name of Allah, the Most Gracious, the Most Merciful',
    ayah: 'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً',
    ayahLines: [
      'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا',
      'لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً',
    ],
    ayahTranslation:
      'And among His signs is that He created for you spouses from among yourselves, that you may find tranquillity in them, and He placed between you affection and mercy.',
    ayahRef: 'Surah Ar-Rum · 30:21',
    dua: 'بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
    duaLines: [
      'بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا',
      'وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
    ],
    duaTranslation:
      'May Allah bless you both, shower His blessings upon you, and unite you together in goodness.',
  },
  mapsQuery: 'KNG Auditorium, Kalluvettupaara, Swagathamad, Kottakkal, Kerala',
  texts: {
    openingEyebrow: "You're Invited",
    openingBride: 'We would be honoured by your presence',
    openHint: 'Tap the wax seal or ribbon to unseal',
    open: 'Open Invitation',
    withFamilies: 'Together with their families',
    request: 'Request the honour of your presence at their wedding celebration',
    venueLabel: 'Venue',
    blessing:
      'With the blessings of Allah, we look forward to celebrating this special occasion with you.',
    counting: 'Counting Down to Forever',
    detailsTitle: 'The Celebration',
    directions: 'Get Directions',
    saveDate: 'Save the Date',
    replay: 'Replay Envelope',
    closingTitle: 'Two Hearts, One Journey',
    closingBlessing:
      'May Allah bless this beautiful union with love, happiness, and endless blessings.',
    celebration: 'Alhamdulillah — the blessed day has arrived',
    celebrationSub: 'May Allah bless this beautiful union with love and endless barakah.',
  },
}

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  wedding.mapsQuery
)}`

/* the studio behind this invitation — shown in the footer so guests who
   love the design can find more of this work */
export const credits = {
  studio: 'Invytra Events',
  eyebrow: 'Invitation crafted by',
  site: 'https://events.invytra.in',
  siteLabel: 'events.invytra.in',
  instagram: 'https://www.instagram.com/invytra_events/',
  instagramHandle: '@invytra_events',
}

/* live map — the browser geocodes the venue address with OpenStreetMap
   Nominatim (viewbox-biased to Kottakkal) and drops the pin on the real
   building; the town-centre point below is a verified published fallback
   (Kottakkal, Kerala — 11.000112, 75.998833, latlong.net) so nothing is
   ever invented. */
export const venueGeo = {
  query: wedding.mapsQuery,
  fallbackQuery: 'Kalluvettupara, Kottakkal, Kerala',
  defaultCenter: [11.000112, 75.998833],
  defaultZoom: 14,
  geocodedZoom: 16,
}

export const mapsDirections = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  wedding.mapsQuery
)}`

export const calendarCells = [
  { value: wedding.date.day, label: wedding.date.monthDisplay },
]
