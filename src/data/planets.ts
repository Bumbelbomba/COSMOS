export type PlanetId =
  | 'sun'
  | 'mercury'
  | 'venus'
  | 'earth'
  | 'mars'
  | 'jupiter'
  | 'saturn'
  | 'uranus'
  | 'neptune'

export interface PlanetSource {
  label: string
  url: string
}

export interface Planet {
  id: PlanetId
  name: string
  designation: string
  type: string
  tagline: string
  description: string
  fact: string
  diameter: string
  distance: string
  orbit: string
  day: string
  moons: string
  gravity: string
  temperature: string
  composition: string
  atmosphere: string
  highlights: string[]
  glow: string
  visualSize: number
  ring?: boolean
  /** Schematic orrery radius as a % of the map width. */
  orbitRadius: number
  /** Compressed orbital duration in seconds. */
  orbitDuration: number
  orbitStart: number
  orbitSize: number
  dotColor: string
  source: PlanetSource
}

const FACT_SHEET = 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/'

export const PLANETS: Planet[] = [
  {
    id: 'sun',
    name: 'The Sun',
    designation: 'SOL · G2V',
    type: 'Star · G-type main sequence',
    tagline: 'The anchor of everything we know.',
    description:
      'A middle-aged yellow dwarf holding 99.86% of the Solar System’s mass. In its core, about 600 million tonnes of hydrogen fuse into helium every second, releasing the light and heat that make the third planet habitable.',
    fact: 'The Sun contains 99.86% of the Solar System’s mass. Jupiter holds most of the rest.',
    diameter: '1,391,400 km',
    distance: 'Centre of the system',
    orbit: '~230 million yrs (galactic year)',
    day: '~25 days at the equator (35 days near the poles)',
    moons: '8 planets, 5 recognised dwarfs',
    gravity: '274 m/s²',
    temperature: '5,500 °C surface · ~15 million °C core',
    composition: '73% hydrogen, 25% helium by mass',
    atmosphere: 'Photosphere, chromosphere, corona',
    highlights: [
      'Sunlight takes about 8 minutes 20 seconds to reach Earth.',
      'The Sun rotates faster at its equator than near its poles — one sign of its complex magnetic dynamo.',
      'Its magnetic field flips roughly every 11 years, driving the sunspot cycle.',
    ],
    glow: 'rgba(255, 166, 77, 0.55)',
    visualSize: 300,
    orbitRadius: 0,
    orbitDuration: 0,
    orbitStart: 0,
    orbitSize: 0,
    dotColor: '#ffb257',
    source: {
      label: 'NASA Science — The Sun',
      url: 'https://science.nasa.gov/sun/',
    },
  },
  {
    id: 'mercury',
    name: 'Mercury',
    designation: 'SOL I',
    type: 'Terrestrial planet',
    tagline: 'Small, scorched, and surprisingly fast.',
    description:
      'The smallest planet and the closest to the Sun, Mercury races around its orbit in just 88 Earth days. With almost no atmosphere to hold heat, it swings between blistering days and freezing nights — one of the largest temperature swings in the Solar System.',
    fact: 'A single solar day on Mercury lasts 176 Earth days — two Mercury years.',
    diameter: '4,879 km',
    distance: '57.9 million km · 0.39 AU',
    orbit: '88 Earth days',
    day: '58.6 Earth days (rotation) · 176 days (solar day)',
    moons: '0',
    gravity: '3.7 m/s²',
    temperature: '−173 °C to 427 °C',
    composition: 'Rocky silicate crust over a large iron core',
    atmosphere: 'Virtually none — a thin exosphere',
    highlights: [
      'Its iron-rich core makes up about 85% of the planet’s radius.',
      'It orbits at about 47 km/s, the fastest of the eight planets.',
      'Water ice survives in permanently shadowed craters near the poles.',
    ],
    glow: 'rgba(170, 164, 152, 0.32)',
    visualSize: 160,
    orbitRadius: 15,
    orbitDuration: 16,
    orbitStart: 210,
    orbitSize: 9,
    dotColor: '#b7b1a6',
    source: {
      label: 'NASA Science — Mercury',
      url: 'https://science.nasa.gov/mercury/',
    },
  },
  {
    id: 'venus',
    name: 'Venus',
    designation: 'SOL II',
    type: 'Terrestrial planet',
    tagline: 'Earth’s twin, turned furnace.',
    description:
      'Nearly Earth’s size, Venus is wrapped in a crushing carbon-dioxide atmosphere 92 times denser than ours, topped by clouds of sulfuric acid. A runaway greenhouse effect keeps the surface at about 464 °C — hot enough to melt lead — making it the hottest planet in the Solar System.',
    fact: 'A day on Venus (243 Earth days) is longer than its year (225 Earth days) — and the planet spins backwards.',
    diameter: '12,104 km',
    distance: '108.2 million km · 0.72 AU',
    orbit: '224.7 Earth days',
    day: '243 Earth days (retrograde rotation)',
    moons: '0',
    gravity: '8.9 m/s²',
    temperature: '464 °C (mean)',
    composition: 'Rocky surface, iron core',
    atmosphere: '96% CO₂ · sulfuric-acid clouds · 92 bar',
    highlights: [
      'Standing on Venus would feel like being about 900 m underwater on Earth.',
      'It is the brightest natural object in our sky after the Sun and Moon.',
      'Its clouds super-rotate around the planet in only about four Earth days.',
    ],
    glow: 'rgba(236, 196, 120, 0.4)',
    visualSize: 220,
    orbitRadius: 19,
    orbitDuration: 22,
    orbitStart: 40,
    orbitSize: 12,
    dotColor: '#e8c47e',
    source: {
      label: 'NASA Science — Venus',
      url: 'https://science.nasa.gov/venus/',
    },
  },
  {
    id: 'earth',
    name: 'Earth',
    designation: 'SOL III',
    type: 'Terrestrial planet',
    tagline: 'The only known address for life.',
    description:
      'The largest of the rocky planets, Earth sits in the narrow band where liquid water can persist on the surface. A protective magnetic field, an oxygen-rich atmosphere, and a 23.4° axial tilt make it a world of oceans, seasons — and, so far, the only life we know of.',
    fact: 'Earth is not a perfect sphere: it bulges at the equator, so its equatorial diameter (12,756 km) is about 43 km wider than its polar diameter.',
    diameter: '12,756 km',
    distance: '149.6 million km · 1 AU',
    orbit: '365.2 days',
    day: '23.9 hours (rotation) · 24 hours (solar day)',
    moons: '1 (the Moon)',
    gravity: '9.8 m/s²',
    temperature: '15 °C (mean)',
    composition: 'Rocky crust, silicate mantle, iron-nickel core',
    atmosphere: '78% N₂ · 21% O₂ · 1 bar',
    highlights: [
      'About 71% of Earth’s surface is covered by water.',
      'The Moon is unusually large for its planet and helps stabilise Earth’s axial tilt.',
      'Earth is the only world known to have active plate tectonics.',
    ],
    glow: 'rgba(86, 150, 255, 0.45)',
    visualSize: 220,
    orbitRadius: 23,
    orbitDuration: 28,
    orbitStart: 310,
    orbitSize: 13,
    dotColor: '#6ea8ff',
    source: {
      label: 'NASA Science — Earth',
      url: 'https://science.nasa.gov/earth/facts/',
    },
  },
  {
    id: 'mars',
    name: 'Mars',
    designation: 'SOL IV',
    type: 'Terrestrial planet',
    tagline: 'A cold desert with a violent past.',
    description:
      'Half the size of Earth, Mars is a frozen, rust-red desert with a thin carbon-dioxide atmosphere. Its dry river valleys, lake beds, and polar ice caps record a warmer, wetter past — and rovers are still searching for signs that microbial life once took hold.',
    fact: 'Olympus Mons is the tallest volcano in the Solar System — more than twice the height of Mount Everest.',
    diameter: '6,792 km',
    distance: '228.0 million km · 1.52 AU',
    orbit: '687 Earth days',
    day: '24.6 hours',
    moons: '2 (Phobos and Deimos)',
    gravity: '3.7 m/s²',
    temperature: '−65 °C (mean)',
    composition: 'Iron-oxide-rich rocky surface, iron core',
    atmosphere: '95% CO₂ · 0.006 bar',
    highlights: [
      'Valles Marineris stretches more than 3,000 km — comparable to the width of the United States.',
      'Phobos orbits so close that it is slowly spiralling inward toward Mars.',
      'Dust storms can grow large enough to shroud the entire planet.',
    ],
    glow: 'rgba(224, 112, 64, 0.42)',
    visualSize: 180,
    orbitRadius: 27,
    orbitDuration: 36,
    orbitStart: 120,
    orbitSize: 11,
    dotColor: '#d8723f',
    source: {
      label: 'NASA Science — Mars',
      url: 'https://science.nasa.gov/mars/',
    },
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    designation: 'SOL V',
    type: 'Gas giant',
    tagline: 'The Solar System’s heavyweight.',
    description:
      'More massive than all the other planets combined, Jupiter is a ball of hydrogen and helium with no solid surface. Its banded clouds, colossal storms, and 95 confirmed moons make it a miniature planetary system of its own.',
    fact: 'The Great Red Spot is a storm wider than Earth that has been observed for centuries.',
    diameter: '142,984 km',
    distance: '778.5 million km · 5.2 AU',
    orbit: '11.86 Earth years',
    day: '9.9 hours',
    moons: '95 confirmed',
    gravity: '23.1 m/s²',
    temperature: '−110 °C at the cloud tops',
    composition: 'Hydrogen and helium envelope; diffuse core',
    atmosphere: '90% H₂ · 10% He · traces of methane and ammonia',
    highlights: [
      'It has the shortest day of any planet: under 10 hours.',
      'Its magnetic field is about 20,000 times stronger than Earth’s.',
      'Ganymede, its largest moon, is bigger than the planet Mercury.',
    ],
    glow: 'rgba(232, 180, 120, 0.42)',
    visualSize: 300,
    orbitRadius: 32,
    orbitDuration: 56,
    orbitStart: 250,
    orbitSize: 22,
    dotColor: '#e3b783',
    source: {
      label: 'NASA Science — Jupiter',
      url: 'https://science.nasa.gov/jupiter/',
    },
  },
  {
    id: 'saturn',
    name: 'Saturn',
    designation: 'SOL VI',
    type: 'Gas giant',
    tagline: 'The jewel of the Solar System.',
    description:
      'A pale-gold gas giant and the least dense planet of all — less dense than water. Its rings of water ice reach about 282,000 km from the planet’s centre, while its 274 confirmed moons range from giant Titan, with its thick atmosphere and methane lakes, to tiny icy moonlets.',
    fact: 'Saturn is less dense than water: given a big enough ocean, the planet would float.',
    diameter: '120,536 km',
    distance: '1.43 billion km · 9.5 AU',
    orbit: '29.4 Earth years',
    day: '10.7 hours',
    moons: '274 confirmed',
    gravity: '9.0 m/s²',
    temperature: '−140 °C (mean)',
    composition: 'Hydrogen and helium envelope; diffuse core',
    atmosphere: '96% H₂ · 3% He · traces of methane',
    highlights: [
      'The rings are about 99% water ice, with rock and dust making up the rest — and in places they are only around 10 m thick.',
      'Titan is the only moon known to have a dense atmosphere, plus rivers, lakes and seas of liquid methane and ethane.',
      'Plumes of water ice erupt from a subsurface ocean beneath the icy crust of Enceladus.',
    ],
    glow: 'rgba(234, 204, 142, 0.42)',
    visualSize: 272,
    ring: true,
    orbitRadius: 36,
    orbitDuration: 74,
    orbitStart: 20,
    orbitSize: 19,
    dotColor: '#ecd49c',
    source: {
      label: 'NASA Science — Saturn',
      url: 'https://science.nasa.gov/saturn/',
    },
  },
  {
    id: 'uranus',
    name: 'Uranus',
    designation: 'SOL VII',
    type: 'Ice giant',
    tagline: 'The planet that rolled over.',
    description:
      'Uranus is a cold ice giant whose interior is mostly water, methane, and ammonia around a rocky core. Methane in its atmosphere absorbs red light, giving it a pale cyan tint. Knocked onto its side long ago — probably by a giant impact — the planet rotates at a 97.8° tilt.',
    fact: 'Uranus rolls around the Sun on its side. Each pole spends about 21 Earth years in continuous sunlight, then roughly 21 years in darkness.',
    diameter: '51,118 km',
    distance: '2.87 billion km · 19.2 AU',
    orbit: '84 Earth years',
    day: '17.2 hours (retrograde)',
    moons: '28',
    gravity: '8.7 m/s²',
    temperature: '−195 °C (mean)',
    composition: 'Water, methane and ammonia ices around a rocky core',
    atmosphere: '83% H₂ · 15% He · 2% CH₄',
    highlights: [
      'It was the first planet discovered with a telescope, by William Herschel in 1781.',
      'Thirteen narrow, dark rings of icy particles circle the planet.',
      'Its moons are named after characters from Shakespeare and Alexander Pope.',
    ],
    glow: 'rgba(120, 226, 232, 0.4)',
    visualSize: 220,
    orbitRadius: 40,
    orbitDuration: 96,
    orbitStart: 170,
    orbitSize: 15,
    dotColor: '#9fe6e8',
    source: {
      label: 'NASA Science — Uranus',
      url: 'https://science.nasa.gov/uranus/',
    },
  },
  {
    id: 'neptune',
    name: 'Neptune',
    designation: 'SOL VIII',
    type: 'Ice giant',
    tagline: 'The windiest world we know.',
    description:
      'The most distant planet, Neptune is a deep-blue ice giant 17 times as massive as Earth. It radiates more heat than it receives from the distant Sun, powering winds that reach roughly 2,000 km/h — the fastest measured in the Solar System.',
    fact: 'Neptune was found with mathematics before it was seen: predictions from Uranus’s orbit led Johann Galle to observe it in 1846.',
    diameter: '49,528 km',
    distance: '4.51 billion km · 30.1 AU',
    orbit: '164.8 Earth years',
    day: '16.1 hours',
    moons: '16',
    gravity: '11.0 m/s²',
    temperature: '−200 °C (mean)',
    composition: 'Water, methane and ammonia ices around a rocky core',
    atmosphere: '80% H₂ · 19% He · 1.5% CH₄',
    highlights: [
      'It completed its first full orbit since discovery in 2011.',
      'Triton, its largest moon, orbits backwards and is probably a captured Kuiper Belt object.',
      'Its winds reach about 2,000 km/h — the fastest measured anywhere in the Solar System.',
    ],
    glow: 'rgba(70, 110, 255, 0.45)',
    visualSize: 215,
    orbitRadius: 44,
    orbitDuration: 120,
    orbitStart: 90,
    orbitSize: 14,
    dotColor: '#4f7dff',
    source: {
      label: 'NASA Science — Neptune',
      url: 'https://science.nasa.gov/neptune/',
    },
  },
]

export const PLANET_BY_ID: Record<PlanetId, Planet> = Object.fromEntries(
  PLANETS.map((p) => [p.id, p]),
) as Record<PlanetId, Planet>

export { FACT_SHEET }
