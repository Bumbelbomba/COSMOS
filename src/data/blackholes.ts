export interface BlackHolePart {
  id: string
  index: string
  name: string
  kicker: string
  description: string
  /** Hotspot position on the diagram, in percent. */
  x: number
  y: number
}

export const BLACK_HOLE_PARTS: BlackHolePart[] = [
  {
    id: 'singularity',
    index: '01',
    name: 'Singularity',
    kicker: 'Where known physics breaks down',
    description:
      'General relativity predicts that all of a black hole’s mass is concentrated into a point of zero volume and infinite density. That infinity is a sign the theory is incomplete: a quantum theory of gravity is needed to describe what happens there.',
    x: 50,
    y: 50,
  },
  {
    id: 'event-horizon',
    index: '02',
    name: 'Event horizon',
    kicker: 'The boundary of no return',
    description:
      'Inside this surface, escape velocity exceeds the speed of light, so nothing — not even light — can leave. For a non-rotating black hole its radius is rₛ = 2GM/c². For the Sun’s mass, that would be only about 2.95 km.',
    x: 62,
    y: 38,
  },
  {
    id: 'photon-sphere',
    index: '03',
    name: 'Photon sphere',
    kicker: 'Where light is forced to orbit',
    description:
      'Just outside the event horizon — at about 1.5 times the Schwarzschild radius — gravity bends light into unstable circular orbits. Light skimming this region helps produce the bright ring surrounding the dark shadow in black hole images.',
    x: 35,
    y: 39,
  },
  {
    id: 'accretion-disk',
    index: '04',
    name: 'Accretion disk',
    kicker: 'Matter heated to millions of degrees',
    description:
      'Gas and dust spiralling inward is compressed and heated until it glows across radio, infrared, optical and X-ray light. The disk’s inner edge sits at the innermost stable circular orbit — 3 rₛ for a non-spinning black hole — beyond which matter plunges in.',
    x: 81,
    y: 57,
  },
  {
    id: 'relativistic-jets',
    index: '05',
    name: 'Relativistic jets',
    kicker: 'Twin beams at near light speed',
    description:
      'Magnetic fields can channel some infalling matter into two jets that blast outward along the rotation axis at close to the speed of light. They can reach thousands of light-years; M87’s jet is observed across about 5,000 light-years.',
    x: 56,
    y: 11,
  },
]

export const FORMATION_STEPS: { step: string; title: string; text: string }[] = [
  {
    step: '01',
    title: 'A massive star runs out of fuel',
    text: 'Stars born with roughly 20 or more times the Sun’s mass fuse progressively heavier elements until they build an iron core. Fusion can no longer release energy to hold the star up.',
  },
  {
    step: '02',
    title: 'The core collapses',
    text: 'In less than a second the iron core collapses at a substantial fraction of the speed of light. If the collapsing remnant is too massive for neutron degeneracy pressure to support — roughly above 2–3 solar masses — no known force can stop it.',
  },
  {
    step: '03',
    title: 'An event horizon forms',
    text: 'The remnant collapses inside its own event horizon. The newborn black hole can then grow by pulling in gas from its surroundings, merging with other black holes, or both. (A star’s explosion may be a supernova or a “failed” supernova with little visible blast.)',
  },
]

export const BLACK_HOLE_CLASSES: {
  id: string
  name: string
  mass: string
  text: string
  examples: string
}[] = [
  {
    id: 'stellar',
    name: 'Stellar-mass',
    mass: '≈ 5–100 M☉',
    text: 'Formed when massive stars collapse. Many are detected as X-ray binaries, where a black hole pulls gas from a companion star. Gravitational-wave observatories have also caught dozens of them merging.',
    examples: 'Cyg X-1 · GW150914 remnants',
  },
  {
    id: 'intermediate',
    name: 'Intermediate',
    mass: '≈ 100–100,000 M☉',
    text: 'The rare middleweights of the black hole family. Only a handful of strong candidates are known, and astronomers are still working out how they form — from runaway stellar collisions to mergers of smaller black holes.',
    examples: 'Candidates in dense star clusters',
  },
  {
    id: 'supermassive',
    name: 'Supermassive',
    mass: 'Millions to billions+ M☉',
    text: 'Almost every large galaxy hosts one at its centre. They shape their host galaxies through jets and radiation, yet how they grew so massive so early in cosmic history remains one of astronomy’s biggest open questions.',
    examples: 'Sagittarius A* (≈ 4.3 million) · M87* (≈ 6.5 billion)',
  },
]

export const BLACK_HOLE_TIMELINE: {
  year: string
  title: string
  text: string
  source: string
  url: string
}[] = [
  {
    year: '1915',
    title: 'General relativity',
    text: 'Albert Einstein publishes his theory of general relativity, recasting gravity as the curvature of spacetime.',
    source: 'Nobel Prize · Einstein',
    url: 'https://www.nobelprize.org/prizes/physics/1921/einstein/facts/',
  },
  {
    year: '1916',
    title: 'The Schwarzschild radius',
    text: 'Karl Schwarzschild finds the first exact solution of Einstein’s field equations, predicting a radius inside which nothing can escape.',
    source: 'NASA · Imagine the Universe',
    url: 'https://science.nasa.gov/universe/black-holes/',
  },
  {
    year: '1974',
    title: 'Hawking radiation',
    text: 'Stephen Hawking argues that quantum effects near the event horizon should cause black holes to radiate slowly and lose mass.',
    source: 'NASA Science',
    url: 'https://science.nasa.gov/universe/what-happens-when-something-gets-too-close-to-a-black-hole/',
  },
  {
    year: '2015',
    title: 'Gravitational waves detected',
    text: 'LIGO observes ripples in spacetime from two black holes of about 36 and 29 solar masses spiralling together and merging 1.3 billion light-years away.',
    source: 'LIGO · NSF',
    url: 'https://www.ligo.org/detections/GW150914.php',
  },
  {
    year: '2019',
    title: 'First image of a black hole',
    text: 'The Event Horizon Telescope reveals the shadow and glowing ring of M87*, a 6.5-billion-solar-mass black hole about 55 million light-years away.',
    source: 'EHT Collaboration',
    url: 'https://eventhorizontelescope.org/',
  },
  {
    year: '2022',
    title: 'Sagittarius A* imaged',
    text: 'The EHT releases the first image of the black hole at the centre of our own galaxy, about 27,000 light-years from Earth.',
    source: 'EHT Collaboration',
    url: 'https://eventhorizontelescope.org/',
  },
]

export const KM_PER_SOLAR_MASS = 2.953
export const AU_KM = 149_597_870.7
export const LY_KM = 9.4607e12
export const SUN_RADIUS_KM = 695_700

export const BLACK_HOLE_PRESETS: { label: string; mass: number; detail: string }[] = [
  { label: '1 M☉', mass: 1, detail: 'One solar mass' },
  { label: 'Sgr A*', mass: 4.3e6, detail: 'Milky Way’s black hole' },
  { label: 'M87*', mass: 6.5e9, detail: 'First black hole imaged' },
]
