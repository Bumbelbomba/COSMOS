export interface Nebula {
  id: string
  name: string
  catalog: string
  type: string
  distance: string
  constellation: string
  image: string
  imageAlt: string
  credit: string
  description: string
  fact: string
}

export const NEBULAE: Nebula[] = [
  {
    id: 'carina',
    name: 'Carina Nebula',
    catalog: 'NGC 3324 · “Cosmic Cliffs”',
    type: 'Emission nebula · star-forming region',
    distance: '≈ 7,600 ly',
    constellation: 'Carina',
    image: '/images/carina.webp',
    imageAlt:
      'Webb’s Cosmic Cliffs: a golden-orange wall of gas and dust beneath a blue star-filled cavity',
    credit: 'NASA, ESA, CSA, STScI',
    description:
      'James Webb’s “Cosmic Cliffs” shows the edge of a giant gas cavity in NGC 3324, carved out by the winds and ultraviolet radiation of hot young stars. Dusty pillars and a curtain of hot ionised gas rise above a stellar nursery roughly 7,600 light-years away.',
    fact: 'Webb’s infrared cameras peer through the dust to reveal protostars and jets that were hidden in visible light.',
  },
  {
    id: 'orion',
    name: 'Orion Nebula',
    catalog: 'M42 · NGC 1976',
    type: 'Emission and reflection nebula',
    distance: '≈ 1,344 ly',
    constellation: 'Orion',
    image: '/images/orion.webp',
    imageAlt: 'Infrared view of the Orion Nebula with glowing orange and blue gas filaments',
    credit: 'NASA/JPL-Caltech',
    description:
      'The closest massive star-forming region to Earth, the Orion Nebula is a blister of glowing gas sculpted by the young, hot stars of the Trapezium cluster. Thousands of stars are forming inside, many surrounded by planet-building disks.',
    fact: 'In infrared light, dusty filaments glow and infant stars shine through gas that hides them from visible-light telescopes.',
  },
  {
    id: 'helix',
    name: 'Helix Nebula',
    catalog: 'NGC 7293 · “Eye of God”',
    type: 'Planetary nebula',
    distance: '≈ 650 ly',
    constellation: 'Aquarius',
    image: '/images/helix.webp',
    imageAlt: 'The Helix Nebula: a glowing ring with a turquoise centre and red-orange outer shell',
    credit: 'NASA/JPL-Caltech',
    description:
      'A planetary nebula is not a planet at all: it is the cast-off envelope of a dying Sun-like star. In the Helix, ultraviolet light from the hot white-dwarf core energises the expelled gas, lighting up a ring braided with knots and comet-like globules.',
    fact: 'At roughly 650 light-years away, it is one of the closest planetary nebulae to Earth.',
  },
  {
    id: 'crab',
    name: 'Crab Nebula',
    catalog: 'M1 · NGC 1952',
    type: 'Supernova remnant',
    distance: '≈ 6,500 ly',
    constellation: 'Taurus',
    image: '/images/crab.webp',
    imageAlt: 'The Crab Nebula: a tangled, colourful web of gas filaments around a glowing core',
    credit: 'NASA · ESA · Hubble',
    description:
      'The shredded remains of a star that exploded in 1054 CE — recorded by Chinese and other astronomers as a “guest star” bright enough to see in daylight. At its heart, a neutron star spins about 30 times per second, driving a pulsar wind that lights up the filaments.',
    fact: 'The Crab Nebula is still expanding outward at roughly 1,500 km/s.',
  },
]

export interface TrappistPlanet {
  id: string
  letter: string
  name: string
  period: number
  radius: number
  semiMajor: number
  eqTemp: number
  inHZ: boolean
  note: string
}

export const TRAPPIST_SYSTEM = {
  name: 'TRAPPIST-1',
  distance: '40.7 ly',
  constellation: 'Aquarius',
  star: 'Ultracool M8 dwarf · ≈ 9% of the Sun’s mass · 2,566 K',
  overview:
    'A tiny, cool red dwarf 40.7 light-years away, orbited by seven Earth-sized, rocky worlds. Three of them — e, f and g — circle in the habitable zone, where liquid water could survive on a suitable surface.',
  hzInner: 0.027,
  hzOuter: 0.049,
  maxOrbit: 0.065,
  planets: [
    {
      id: 'b',
      letter: 'b',
      name: 'TRAPPIST-1 b',
      period: 1.5109,
      radius: 1.116,
      semiMajor: 0.01154,
      eqTemp: 400,
      inHZ: false,
      note: 'Innermost and hottest of the seven. JWST’s 2023 dayside measurement — about 230 °C — found little evidence of a thick atmosphere.',
    },
    {
      id: 'c',
      letter: 'c',
      name: 'TRAPPIST-1 c',
      period: 2.4218,
      radius: 1.097,
      semiMajor: 0.0158,
      eqTemp: 342,
      inHZ: false,
      note: 'Likely rocky, but it receives too much radiation for liquid water to survive on an exposed surface.',
    },
    {
      id: 'd',
      letter: 'd',
      name: 'TRAPPIST-1 d',
      period: 4.0496,
      radius: 0.788,
      semiMajor: 0.02227,
      eqTemp: 288,
      inHZ: false,
      note: 'The lightest of the seven and just inside the inner edge of the habitable zone. Its atmosphere is unknown.',
    },
    {
      id: 'e',
      letter: 'e',
      name: 'TRAPPIST-1 e',
      period: 6.0996,
      radius: 0.92,
      semiMajor: 0.02925,
      eqTemp: 251,
      inHZ: true,
      note: 'One of three planets in the habitable zone and a prime target in the search for atmospheres and possible surface water.',
    },
    {
      id: 'f',
      letter: 'f',
      name: 'TRAPPIST-1 f',
      period: 9.2067,
      radius: 1.045,
      semiMajor: 0.03849,
      eqTemp: 219,
      inHZ: true,
      note: 'Sits near the middle of the habitable zone, where liquid water could persist on a rocky surface with a suitable atmosphere.',
    },
    {
      id: 'g',
      letter: 'g',
      name: 'TRAPPIST-1 g',
      period: 12.3529,
      radius: 1.129,
      semiMajor: 0.04683,
      eqTemp: 199,
      inHZ: true,
      note: 'The largest of the seven, near the outer edge of the habitable zone.',
    },
    {
      id: 'h',
      letter: 'h',
      name: 'TRAPPIST-1 h',
      period: 18.767,
      radius: 0.775,
      semiMajor: 0.06189,
      eqTemp: 171,
      inHZ: false,
      note: 'The outermost and coldest: a small, likely rocky world beyond the habitable zone.',
    },
  ] satisfies TrappistPlanet[],
}

export interface NotableExoplanet {
  id: string
  name: string
  stat: string
  statLabel: string
  text: string
}

export const NOTABLE_EXOPLANETS: NotableExoplanet[] = [
  {
    id: 'proxima-b',
    name: 'Proxima Centauri b',
    stat: '4.24 ly',
    statLabel: 'nearest known exoplanet',
    text: 'At least as massive as Earth, orbiting in the habitable zone of the nearest star to the Sun. Discovered in 2016.',
  },
  {
    id: '51-peg-b',
    name: '51 Pegasi b',
    stat: '1995',
    statLabel: 'first planet found around a Sun-like star',
    text: 'A “hot Jupiter” about 50 light-years away, racing around its star every 4.2 days. Its discovery opened the exoplanet era and earned the 2019 Nobel Prize in Physics.',
  },
  {
    id: 'kepler-16b',
    name: 'Kepler-16b',
    stat: '245 ly',
    statLabel: 'a world with two suns',
    text: 'A Saturn-mass gas giant orbiting a pair of stars — the real-life counterpart to Tatooine, found by NASA’s Kepler mission in 2011.',
  },
  {
    id: 'wasp-39b',
    name: 'WASP-39b',
    stat: 'CO₂',
    statLabel: 'first clear exoplanet detection, 2022',
    text: 'JWST’s transmission spectrum of this hot gas giant, about 700 light-years away, revealed carbon dioxide — the first definitive detection of the molecule in an exoplanet atmosphere.',
  },
  {
    id: 'k2-18b',
    name: 'K2-18b',
    stat: '124 ly',
    statLabel: 'a sub-Neptune in the habitable zone',
    text: 'JWST detected methane and carbon dioxide in its atmosphere in 2023. Whether it is a rocky world with liquid water or a gas-rich “Hycean” planet is still debated.',
  },
]

export interface CosmicStructure {
  id: string
  name: string
  stat: string
  statLabel: string
  text: string
}

export const COSMIC_STRUCTURES: CosmicStructure[] = [
  {
    id: 'web',
    name: 'The cosmic web',
    stat: '~10⁸ ly',
    statLabel: 'typical filament spacing',
    text: 'Galaxies are not scattered at random. Gravity has arranged matter into a vast network of filaments and sheets wrapped around enormous voids, with dark matter forming the scaffolding.',
  },
  {
    id: 'laniakea',
    name: 'Laniakea Supercluster',
    stat: '≈ 520 million ly',
    statLabel: 'across · about 100,000 galaxies',
    text: 'The supercluster that contains the Milky Way. Its galaxies share a common flow toward the Great Attractor, which is how astronomers defined its boundaries in 2014.',
  },
  {
    id: 'bootes',
    name: 'Boötes Void',
    stat: '≈ 330 million ly',
    statLabel: 'across · only a few dozen galaxies known',
    text: 'One of the largest known voids: a nearly empty expanse of space discovered in 1981, sometimes called the Great Nothing.',
  },
  {
    id: 'great-wall',
    name: 'Hercules–Corona Borealis Great Wall',
    stat: '≈ 10 billion ly',
    statLabel: 'candidate superstructure',
    text: 'A possible wall of galaxy clusters identified in 2014 from the distribution of gamma-ray bursts. Its existence and true extent remain actively debated.',
  },
  {
    id: 'cmb',
    name: 'Cosmic microwave background',
    stat: '380,000 yrs',
    statLabel: 'after the Big Bang',
    text: 'The oldest light in the universe: the cooled afterglow of the hot early cosmos, now at 2.725 K. Its tiny temperature ripples became the seeds of every galaxy.',
  },
]

export interface JwstDiscovery {
  id: string
  date: string
  title: string
  text: string
  image?: string
  imageAlt?: string
  credit: string
  url: string
}

export const JWST_DISCOVERIES: JwstDiscovery[] = [
  {
    id: 'deep-field',
    date: 'Jul 2022',
    title: 'Webb’s First Deep Field',
    text: 'A patch of sky the size of a grain of sand held at arm’s length, packed with thousands of galaxies. The foreground cluster SMACS 0723 acts as a gravitational lens, magnifying galaxies from the early universe.',
    image: '/images/deep-field.webp',
    imageAlt: 'Webb’s First Deep Field: thousands of galaxies and gravitationally lensed arcs',
    credit: 'NASA, ESA, CSA, STScI',
    url: 'https://science.nasa.gov/mission/webb/first-images/',
  },
  {
    id: 'cosmic-cliffs',
    date: 'Jul 2022',
    title: 'The Cosmic Cliffs of Carina',
    text: 'Webb’s infrared view of NGC 3324 revealed star-forming nurseries, protostellar jets and previously hidden stars at the edge of a cavernous gas bubble about 7,600 light-years away.',
    image: '/images/carina.webp',
    imageAlt: 'The Cosmic Cliffs in the Carina Nebula',
    credit: 'NASA, ESA, CSA, STScI',
    url: 'https://science.nasa.gov/mission/webb/first-images/',
  },
  {
    id: 'wasp-39b',
    date: 'Aug 2022',
    title: 'Carbon dioxide on a distant world',
    text: 'Webb detected a clear signature of CO₂ in the atmosphere of WASP-39b, a hot gas giant about 700 light-years away — the first definitive detection of the molecule on an exoplanet.',
    credit: 'NASA, ESA, CSA, STScI',
    url: 'https://science.nasa.gov/mission/webb/',
  },
  {
    id: 'hip-65426b',
    date: 'Sep 2022',
    title: 'An exoplanet seen directly',
    text: 'Webb captured its first direct image of an exoplanet: the gas giant HIP 65426 b, about 385 light-years away, using coronagraphs to block the glare of its host star.',
    credit: 'NASA, ESA, CSA, STScI',
    url: 'https://science.nasa.gov/mission/webb/',
  },
  {
    id: 'jades-gs-z14-0',
    date: 'May 2024',
    title: 'A galaxy from 290 million years after the Big Bang',
    text: 'JADES-GS-z14-0 broke the distance record for a confirmed galaxy. Its light has travelled for about 13.5 billion years, revealing a surprisingly bright, extended galaxy at redshift 14.32.',
    credit: 'NASA, ESA, CSA, STScI',
    url: 'https://science.nasa.gov/mission/webb/',
  },
]

export const DEEP_SPACE_SOURCE = {
  label: 'NASA Science — Webb',
  url: 'https://science.nasa.gov/mission/webb/',
}
