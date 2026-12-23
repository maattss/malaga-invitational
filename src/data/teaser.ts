export type BlockTone = 'yellow' | 'red' | 'white' | 'mint'

export interface CourseTeaser {
  rounds: number
  tone: BlockTone
  name: string
  claim: string
  /** Banens egen nettside. Utelates når banen ikke er bestemt. */
  url?: string
}

export const teaser = {
  // Lokal dato (år, måned - 1, dag) for avreise og hjemreise
  start: new Date(2027, 5, 25),
  end: new Date(2027, 6, 2),
}

export const courses: CourseTeaser[] = [
  {
    rounds: 3,
    tone: 'yellow',
    name: 'Camiral Stadium Course',
    claim: 'Her spilles Ryder Cup i 2031.',
    url: 'https://www.camiral.com/en/golf/stadium-course',
  },
  {
    rounds: 3,
    tone: 'red',
    name: 'Real Club de Golf El Prat',
    claim: 'Vertskap for DP World Tour det siste tiåret, og rangert som nummer 7 i Spania.',
    url: 'https://www.realclubdegolfelprat.com/en/',
  },
  {
    rounds: 2,
    tone: 'white',
    name: 'Camiral Tour Course',
    claim: 'Topp 10-bane i Spania, på samme anlegg som Ryder Cup-banen.',
    url: 'https://www.camiral.com/en/golf/tour-course',
  },
  {
    rounds: 2,
    tone: 'mint',
    name: 'Empordà Golf',
    claim: 'Topp 30-bane i Spania, ved Costa Brava.',
    url: 'https://www.empordagolf.com/en',
  },
]

export interface FlightTeaser {
  label: string
  date: string
  from: string
  to: string
  departs: string
  arrives: string
}

// Direktefly med Norwegian. Tider hentet fra norwegian.com 23. desember 2026.
export const flights: FlightTeaser[] = [
  {
    label: 'Ut',
    date: 'Fredag 25. juni',
    from: 'Stavanger',
    to: 'Barcelona',
    departs: '11:45',
    arrives: '14:45',
  },
  {
    label: 'Hjem',
    date: 'Fredag 2. juli',
    from: 'Barcelona',
    to: 'Stavanger',
    departs: '08:00',
    arrives: '11:05',
  },
]

// Foreløpig plan. Rekkefølge og netter er ikke bestemt.
export const hotels = [
  {
    name: 'Gran Hotel Verdi',
    place: 'I Sabadell, et kvarter fra El Prat og en halvtime fra Barcelona',
  },
  { name: 'Camiral', place: 'På golfanlegget sør for Girona, drøyt en time fra Barcelona' },
  { name: 'Empordà Golf Resort', place: 'I Gualta ved Costa Brava, knappe to timer fra Barcelona' },
]
