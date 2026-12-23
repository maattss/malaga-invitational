export type BlockTone = 'yellow' | 'red' | 'white' | 'mint'

export interface CourseTeaser {
  rounds: number
  tone: BlockTone
  name: string
  claim: string
  /** Banenavnet er ikke offentliggjort ennå */
  secret?: boolean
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
    name: 'Camiral Golf',
    claim: 'Her spilles Ryder Cup i 2031. Vi tar tre runder først.',
  },
  {
    rounds: 3,
    tone: 'red',
    name: 'Real Club de Golf El Prat',
    claim: 'Vertskap for DP World Tour det siste tiåret, og rangert som nummer 7 i Spania.',
  },
  {
    rounds: 2,
    tone: 'white',
    name: 'Topp 10 i Spania',
    claim: 'Hvilken bane det blir, kommer senere.',
    secret: true,
  },
  {
    rounds: 2,
    tone: 'mint',
    name: 'Topp 30 i Spania',
    claim: 'Også denne holder vi tett om litt til.',
    secret: true,
  },
]
