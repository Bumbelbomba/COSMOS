export interface GalaxyType {
  id: 'spiral' | 'elliptical' | 'lenticular' | 'irregular'
  name: string
  kicker: string
  description: string
  traits: string[]
  examples: string
}

export const GALAXY_TYPES: GalaxyType[] = [
  {
    id: 'spiral',
    name: 'Spiral',
    kicker: 'The star factories',
    description:
      'A flattened, rotating disk of stars, gas and dust with arms winding outward from a central bulge. Density waves compress gas along the arms, igniting new stars — which is why spiral arms glow blue-white and pink with young clusters and glowing nebulae.',
    traits: [
      'Flat disk with a central bulge',
      'Abundant cold gas and dust',
      'Active star formation along the arms',
      'Often hosts a supermassive black hole',
    ],
    examples: 'Whirlpool (M51) · Andromeda (M31) · Milky Way',
  },
  {
    id: 'elliptical',
    name: 'Elliptical',
    kicker: 'The quiet giants',
    description:
      'Smooth, ellipsoid swarms of mostly old stars with little cold gas or dust left to form new ones. They range from small dwarfs to giant ellipticals that dominate the centres of galaxy clusters — and grow over time by swallowing smaller galaxies.',
    traits: [
      'No disk or spiral arms',
      'Mostly old, redder stars',
      'Little ongoing star formation',
      'Common in dense cluster cores',
    ],
    examples: 'M87 (Virgo A) · Messier 32 · IC 1101',
  },
  {
    id: 'lenticular',
    name: 'Lenticular',
    kicker: 'The in-between galaxies',
    description:
      'Disk galaxies that keep a bulge and a flattened disk but have lost or used up most of their cold gas. Without prominent spiral arms or much star formation, they look like smooth, glowing lenses — class S0 in the Hubble sequence, between spirals and ellipticals.',
    traits: [
      'Bulge plus disk, but no strong arms',
      'Gas-poor and comparatively quiet',
      'Mostly older stellar populations',
      'Classified S0 in the Hubble sequence',
    ],
    examples: 'NGC 5866 (Spindle) · NGC 2787',
  },
  {
    id: 'irregular',
    name: 'Irregular',
    kicker: 'The rule-breakers',
    description:
      'Galaxies with no clear symmetry — neither a smooth ellipsoid nor a tidy disk. Many are dwarf galaxies shaped by the gravity of larger neighbours, and many remain rich in gas and are actively forming stars.',
    traits: [
      'No regular bulge or disk',
      'Often distorted by tides or mergers',
      'Usually gas-rich and blue with young stars',
      'More common in the early universe',
    ],
    examples: 'Large Magellanic Cloud · NGC 1427A · IC 10',
  },
]

export const MILKY_WAY_FACTS: { label: string; value: string; note: string }[] = [
  {
    label: 'Type',
    value: 'Barred spiral',
    note: 'A central bar of stars with spiral arms winding outward (SBbc)',
  },
  {
    label: 'Diameter',
    value: '≈ 100,000 ly',
    note: 'The stellar disk spans at least 100,000 light-years',
  },
  {
    label: 'Stars',
    value: '100–400 billion',
    note: 'Estimates vary with the faint, low-mass stars we can detect',
  },
  {
    label: 'Age',
    value: '≈ 13.6 billion yrs',
    note: 'Its oldest stars formed less than a billion years after the Big Bang',
  },
  {
    label: 'Mass',
    value: '≈ 1.5 trillion M☉',
    note: 'Including dark matter, which makes up most of it (ESA/Gaia, 2019)',
  },
  {
    label: 'Core',
    value: 'Sagittarius A*',
    note: 'A supermassive black hole of about 4.3 million solar masses',
  },
  {
    label: 'Solar orbit',
    value: '≈ 230 million yrs',
    note: 'The Sun sits about 26,000 light-years from the centre',
  },
  {
    label: 'Neighbours',
    value: 'Local Group',
    note: 'Andromeda and Triangulum are the largest companions',
  },
]

export interface FamousGalaxy {
  id: string
  name: string
  alias: string
  type: string
  distance: string
  constellation: string
  description: string
  fact: string
  image?: string
  imageAlt?: string
  imageCredit?: string
}

export const FAMOUS_GALAXIES: FamousGalaxy[] = [
  {
    id: 'andromeda',
    name: 'Andromeda',
    alias: 'M31 · NGC 224',
    type: 'Spiral (SA(s)b)',
    distance: '2.5 million ly',
    constellation: 'Andromeda',
    description:
      'The nearest large galaxy to the Milky Way and the most distant object easily seen with the unaided eye. Both galaxies are bound together and will merge in roughly four billion years.',
    fact: 'Its stellar disk spans roughly 220,000 light-years — more than twice the Milky Way’s.',
    image: '/images/andromeda.webp',
    imageAlt: 'Hubble panoramic view of the Andromeda galaxy’s starry disk',
    imageCredit: 'NASA/ESA · Hubble',
  },
  {
    id: 'whirlpool',
    name: 'Whirlpool',
    alias: 'M51 · NGC 5194',
    type: 'Spiral (SA(s)bc)',
    distance: '≈ 31 million ly',
    constellation: 'Canes Venatici',
    description:
      'A grand-design spiral caught mid-interaction with the dwarf companion NGC 5195. The companion’s gravity tugs at the arms and compresses gas, sparking waves of star formation.',
    fact: 'It was the first galaxy in which spiral structure was clearly observed, by Lord Rosse in 1845.',
    image: '/images/whirlpool.webp',
    imageAlt: 'Face-on spiral galaxy M51 with glowing red star-forming regions and dark dust lanes',
    imageCredit: 'NASA/ESA · Hubble',
  },
  {
    id: 'sombrero',
    name: 'Sombrero',
    alias: 'M104 · NGC 4594',
    type: 'Spiral / lenticular',
    distance: '≈ 31 million ly',
    constellation: 'Virgo',
    description:
      'Seen nearly edge-on, its brilliant bulge is sliced by a sharp dust lane. Its classification sits between spiral and lenticular — a reminder that galaxy categories are not always neat boxes.',
    fact: 'The dust lane blocks starlight from the bright bulge, giving the galaxy its distinctive hat-like profile.',
    image: '/images/sombrero.webp',
    imageAlt: 'Sombrero galaxy seen edge-on with a dark dust lane and bright central bulge',
    imageCredit: 'NASA/JPL-Caltech · Spitzer',
  },
  {
    id: 'm87',
    name: 'M87 · Virgo A',
    alias: 'NGC 4486',
    type: 'Elliptical (E0–E1)',
    distance: '≈ 55 million ly',
    constellation: 'Virgo',
    description:
      'A giant elliptical at the heart of the Virgo Cluster, home to the 6.5-billion-solar-mass black hole M87* — the first black hole ever imaged, by the Event Horizon Telescope in 2019.',
    fact: 'Its relativistic jet is observed stretching about 5,000 light-years across space.',
    image: '/images/m87.webp',
    imageAlt: 'The first image of a black hole: a glowing orange ring around the dark shadow of M87*',
    imageCredit: 'EHT Collaboration · CC BY 4.0',
  },
  {
    id: 'antennae',
    name: 'Antennae Galaxies',
    alias: 'NGC 4038 & NGC 4039',
    type: 'Interacting pair',
    distance: '≈ 45 million ly',
    constellation: 'Corvus',
    description:
      'Two spiral galaxies in the middle of a slow-motion collision. Tidal tails of stars and gas have been flung far beyond the merging disks, and the overlap region is bursting with new stars.',
    fact: 'Astronomers expect the pair to settle into a single elliptical galaxy billions of years from now.',
    image: '/images/antennae.webp',
    imageAlt: 'Two colliding galaxies with long tidal tails of stars and gas',
    imageCredit: 'NASA/ESA · Hubble',
  },
  {
    id: 'triangulum',
    name: 'Triangulum',
    alias: 'M33 · NGC 598',
    type: 'Spiral (SA(s)cd)',
    distance: '≈ 2.7 million ly',
    constellation: 'Triangulum',
    description:
      'The third-largest member of the Local Group: a face-on spiral rich in gas and star-forming regions, and one of the most distant objects visible to the naked eye under dark skies.',
    fact: 'M33 contains roughly 40 billion stars — far fewer than the Milky Way.',
  },
]

export const GALAXY_SECTION_SOURCE = {
  label: 'NASA Science — Galaxies',
  url: 'https://science.nasa.gov/universe/galaxies/',
}
