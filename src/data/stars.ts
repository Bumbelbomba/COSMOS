export interface HrStar {
  id: string
  name: string
  spectralType: string
  tempK: number
  luminosity: number
  mass: number
  stage: string
  color: string
  description: string
  label?: boolean
}

export const HR_STARS: HrStar[] = [
  {
    id: 'spica',
    name: 'Spica',
    spectralType: 'B1 III–IV',
    tempK: 25300,
    luminosity: 20500,
    mass: 11.4,
    stage: 'Blue giant (binary)',
    color: '#9db7ff',
    description:
      'A close binary in Virgo whose two massive blue stars orbit each other in about four days. It lies roughly 260 light-years away.',
  },
  {
    id: 'rigel',
    name: 'Rigel',
    spectralType: 'B8 Ia',
    tempK: 12100,
    luminosity: 120000,
    mass: 21,
    stage: 'Blue supergiant',
    color: '#b8ccff',
    description:
      'A brilliant blue supergiant in Orion, about 860 light-years away, roughly 120,000 times more luminous than the Sun and destined to explode as a supernova.',
    label: true,
  },
  {
    id: 'sirius-a',
    name: 'Sirius A',
    spectralType: 'A1 V',
    tempK: 9940,
    luminosity: 25.4,
    mass: 2.06,
    stage: 'Main sequence',
    color: '#dbe7ff',
    description:
      'The brightest star in Earth’s night sky, 8.6 light-years away. Its blue-white glare comes from a surface about 1.7 times the Sun’s diameter.',
    label: true,
  },
  {
    id: 'vega',
    name: 'Vega',
    spectralType: 'A0 V',
    tempK: 9602,
    luminosity: 40.1,
    mass: 2.14,
    stage: 'Main sequence',
    color: '#e3edff',
    description:
      'A young, rapidly spinning star about 25 light-years away, roughly 40 times more luminous than the Sun. It was the first star after the Sun to be photographed.',
  },
  {
    id: 'polaris',
    name: 'Polaris Aa',
    spectralType: 'F7 Ib',
    tempK: 6015,
    luminosity: 1260,
    mass: 5.4,
    stage: 'Yellow supergiant · Cepheid',
    color: '#fff1c9',
    description:
      'The North Star: a yellow supergiant about 430 light-years away and a classical Cepheid variable that pulses in brightness every few days.',
    label: true,
  },
  {
    id: 'sun',
    name: 'Sun',
    spectralType: 'G2 V',
    tempK: 5772,
    luminosity: 1,
    mass: 1,
    stage: 'Main sequence',
    color: '#ffe08a',
    description:
      'Our home star: a stable, middle-aged yellow dwarf with about five billion years left on the main sequence before it swells into a red giant.',
    label: true,
  },
  {
    id: 'aldebaran',
    name: 'Aldebaran',
    spectralType: 'K5 III',
    tempK: 3900,
    luminosity: 400,
    mass: 1.16,
    stage: 'Orange giant',
    color: '#ffb46b',
    description:
      'A cool orange giant about 65 light-years away and roughly 44 times the Sun’s diameter. It appears to anchor the eye of Taurus, the bull.',
  },
  {
    id: 'betelgeuse',
    name: 'Betelgeuse',
    spectralType: 'M1–M2 Ia–ab',
    tempK: 3600,
    luminosity: 100000,
    mass: 16.5,
    stage: 'Red supergiant',
    color: '#ff8061',
    description:
      'A dying red supergiant in Orion. Placed where the Sun is, its outer layers would reach past the orbit of Mars. It will end its life as a supernova.',
    label: true,
  },
  {
    id: 'proxima',
    name: 'Proxima Centauri',
    spectralType: 'M5.5 Ve',
    tempK: 3042,
    luminosity: 0.0017,
    mass: 0.122,
    stage: 'Red dwarf',
    color: '#ff6a55',
    description:
      'The nearest star to the Sun, 4.24 light-years away. It is far too faint to see with the naked eye, yet it hosts at least one planet in its habitable zone.',
    label: true,
  },
  {
    id: 'sirius-b',
    name: 'Sirius B',
    spectralType: 'DA2',
    tempK: 25000,
    luminosity: 0.056,
    mass: 1.018,
    stage: 'White dwarf',
    color: '#d7e6ff',
    description:
      'A stellar ember roughly the size of Earth but with slightly more mass than the Sun — the nearest known white dwarf, locked in orbit with Sirius A.',
  },
]

export interface EvolutionStage {
  name: string
  duration: string
  text: string
  color: string
}

export interface EvolutionPath {
  id: 'sunlike' | 'massive' | 'very-massive'
  label: string
  mass: string
  summary: string
  stages: EvolutionStage[]
}

export const EVOLUTION_PATHS: EvolutionPath[] = [
  {
    id: 'sunlike',
    label: 'Sun-like star',
    mass: '≈ 0.3 – 8 M☉',
    summary:
      'Slow, steady, and long-lived. Stars like the Sun fuse hydrogen for billions of years, then shed their outer layers and leave an Earth-sized ember behind.',
    stages: [
      {
        name: 'Main sequence',
        duration: '~10 billion years for a solar-mass star',
        text: 'Hydrogen fuses into helium in the core. The outward pressure of fusion balances gravity, keeping the star stable for most of its life.',
        color: '#ffd77a',
      },
      {
        name: 'Red giant',
        duration: 'Hundreds of millions of years',
        text: 'With core hydrogen spent, the core contracts and heats while the outer layers swell and cool. The star reddens, brightens, and engulfs close-in planets.',
        color: '#ff8a5c',
      },
      {
        name: 'Planetary nebula',
        duration: 'Tens of thousands of years',
        text: 'Pulsations and winds puff the outer layers into space as a glowing shell of gas. Ultraviolet light from the exposed core makes the shell fluoresce.',
        color: '#7fe3d4',
      },
      {
        name: 'White dwarf',
        duration: 'Cools for tens of billions of years',
        text: 'Only the dense carbon-oxygen core remains, about the size of Earth. No fusion occurs; the star simply fades. A black dwarf — fully cooled — has not yet had time to form.',
        color: '#b9c8ff',
      },
    ],
  },
  {
    id: 'massive',
    label: 'Massive star',
    mass: '≈ 8 – 25 M☉',
    summary:
      'Massive stars burn bright and die young. Their cores forge ever-heavier elements until iron stops the engine and gravity takes over.',
    stages: [
      {
        name: 'Blue-white main sequence',
        duration: '10 – 100 million years',
        text: 'Fusion runs at a furious pace. The star is thousands of times more luminous than the Sun and spends only millions of years on the main sequence.',
        color: '#a9c3ff',
      },
      {
        name: 'Red / blue supergiant',
        duration: 'Roughly 1 million years',
        text: 'Fusion proceeds in shells around an iron core. The star swells or sheds its outer layers, producing elements from carbon all the way up to iron.',
        color: '#ff9a6b',
      },
      {
        name: 'Core-collapse supernova',
        duration: 'Explosion in milliseconds; glow for weeks',
        text: 'The iron core collapses in a fraction of a second. The rebound blasts the envelope outward, briefly shining as brightly as an entire galaxy.',
        color: '#ffdf9e',
      },
      {
        name: 'Neutron star',
        duration: 'Billions of years and beyond',
        text: 'The crushed core survives as a city-sized sphere of neutrons spinning up to hundreds of times per second. Its magnetic beams can sweep past Earth as a pulsar.',
        color: '#8fe6ff',
      },
    ],
  },
  {
    id: 'very-massive',
    label: 'Very massive star',
    mass: '≈ 25 M☉ and above',
    summary:
      'The heaviest stars live only a few million years, strip themselves naked with fierce winds, and may leave a black hole instead of a neutron star.',
    stages: [
      {
        name: 'O-type main sequence',
        duration: 'A few million years',
        text: 'Among the rarest and most luminous stars in a galaxy. Intense radiation and winds blow away a large share of their own mass.',
        color: '#c2d4ff',
      },
      {
        name: 'Supergiant / Wolf–Rayet',
        duration: 'Hundreds of thousands of years',
        text: 'Fierce winds peel off the hydrogen envelope, exposing hot, stripped layers that fuse helium, carbon, and heavier elements.',
        color: '#ffab7a',
      },
      {
        name: 'Supernova or direct collapse',
        duration: 'Seconds to weeks',
        text: 'The core collapses. Depending on the star’s mass and rotation, the explosion may be a powerful supernova, a faint “failed” supernova, or almost no blast at all.',
        color: '#ffd9a0',
      },
      {
        name: 'Black hole',
        duration: 'Effectively forever',
        text: 'Too much mass for a neutron star to support, the remnant collapses inside an event horizon. It can keep growing by accreting gas and merging with other black holes.',
        color: '#a48cff',
      },
    ],
  },
]

export const FORMATION_STAGES: { step: string; name: string; text: string }[] = [
  {
    step: '01',
    name: 'Molecular cloud',
    text: 'Cold, dense clouds of hydrogen and dust — around 10–20 K — drift in a galaxy. A disturbance, such as a shock wave from a nearby supernova, nudges a clump to begin collapsing under its own gravity.',
  },
  {
    step: '02',
    name: 'Protostar',
    text: 'As the clump contracts, gravitational energy heats it and it spins faster, flattening into a disk. Material funnels inward while powerful jets stream out along the poles. The young star is still hidden inside its dusty envelope.',
  },
  {
    step: '03',
    name: 'Fusion ignites',
    text: 'When the core reaches roughly 10 million kelvin, hydrogen nuclei begin to fuse into helium. The radiation pressure pushes back against gravity and the star settles onto the main sequence. Remaining gas and dust are blown away.',
  },
  {
    step: '04',
    name: 'Main sequence',
    text: 'A long, stable equilibrium between gravity and fusion. How long it lasts, and what happens next, depends almost entirely on the star’s mass: low-mass stars last trillions of years; the most massive live only a few million.',
  },
]

export const STELLAR_TOPICS: { title: string; kicker: string; text: string; stat: string; statLabel: string }[] = [
  {
    title: 'Supernovae',
    kicker: 'The universe’s element factories',
    text: 'A core-collapse supernova marks the death of a massive star; a Type Ia supernova happens when a white dwarf in a binary system is pushed past stability and detonates. Both briefly outshine their host galaxies and scatter heavy elements — including the calcium in your bones and the iron in your blood — into space.',
    stat: '1054 CE',
    statLabel: 'Chinese astronomers record the “guest star” that became the Crab Nebula',
  },
  {
    title: 'Neutron stars',
    kicker: 'City-sized, Sun-mass remnants',
    text: 'When a collapsing core tops out around 1.4 solar masses, protons and electrons are crushed together into neutrons. The result is a sphere about 20 km across, with a density so extreme that a teaspoon of its material would weigh about 10 million tons on Earth.',
    stat: '716 rev/s',
    statLabel: 'Fastest known pulsar, PSR J1748−2446ad',
  },
  {
    title: 'Pulsars & magnetars',
    kicker: 'Cosmic lighthouses',
    text: 'Rapidly spinning neutron stars with intense magnetic fields beam radiation from their poles. When a beam sweeps past Earth, we see a pulse. The first pulsar was discovered in 1967 by Jocelyn Bell Burnell; the most magnetic neutron stars, magnetars, have fields up to a thousand trillion times stronger than Earth’s.',
    stat: '1967',
    statLabel: 'First pulsar detected, at radio wavelengths',
  },
]

export const STARS_SOURCE = {
  label: 'NASA Science — Stars',
  url: 'https://science.nasa.gov/universe/stars/',
}
