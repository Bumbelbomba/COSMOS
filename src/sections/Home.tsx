import { ArrowUpRight, Telescope } from 'lucide-react'
import { Counter } from '../components/Counter'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { CosmicScale } from './CosmicScale'
import { Hero } from './Hero'

const FACTS = [
  {
    value: 13.8,
    decimals: 1,
    suffix: 'B',
    label: 'years since the Big Bang',
    note: 'The age of the universe, from Planck and NASA cosmology.',
  },
  {
    value: 6000,
    decimals: 0,
    suffix: '+',
    label: 'confirmed exoplanets',
    note: 'Worlds beyond the Solar System, counted by NASA Exoplanets.',
  },
  {
    value: 274,
    decimals: 0,
    suffix: '',
    label: 'confirmed moons of Saturn',
    note: 'More than any other planet — NASA NSSDC fact sheet, Nov 2026.',
  },
  {
    value: 13.5,
    decimals: 1,
    suffix: 'B',
    label: 'light-years travelled by JADES-GS-z14-0',
    note: 'A galaxy seen 290 million years after the Big Bang, reported in 2024.',
  },
]

const DISPATCHES = [
  {
    kind: 'Webb · Deep Field',
    title: 'Thousands of galaxies in a grain of sand',
    blurb:
      'Webb’s First Deep Field turned a tiny patch of southern sky into a portrait of the early universe — complete with gravitationally lensed arcs of galaxies far behind the foreground cluster.',
    image: '/images/deep-field.webp',
    alt: 'Webb’s First Deep Field packed with thousands of galaxies',
    meta: 'Jul 2022 · NASA, ESA, CSA, STScI',
    href: '#deep-space',
    featured: true,
  },
  {
    kind: 'Event Horizon Telescope',
    title: 'The first portrait of a black hole',
    blurb:
      'A planet-sized array of radio dishes revealed the shadow of M87*, 6.5 billion times the Sun’s mass and 55 million light-years away.',
    image: '/images/m87.webp',
    alt: 'The Event Horizon Telescope image of M87*: a glowing orange ring around a dark shadow',
    meta: '2019 · EHT Collaboration',
    href: '#black-holes',
  },
  {
    kind: 'Webb · Star formation',
    title: 'The Cosmic Cliffs of Carina',
    blurb:
      'Infrared eyes pierce a dusty stellar nursery 7,600 light-years away, revealing newborn stars and jets once hidden from view.',
    image: '/images/carina.webp',
    alt: 'Golden-orange cliffs of gas and dust in the Carina Nebula under a blue starry cavity',
    meta: 'Jul 2022 · NASA, ESA, CSA, STScI',
    href: '#deep-space',
  },
]

const CHAPTERS = [
  { id: 'solar-system', index: '02', title: 'The Solar System', note: 'One star, eight planets, and a schematic orrery that moves.' },
  { id: 'galaxies', index: '03', title: 'Galaxies', note: 'Spirals, ellipticals and the barred spiral we call home.' },
  { id: 'black-holes', index: '04', title: 'Black Holes', note: 'Anatomy, event horizons and a calculator that bends the mind.' },
  { id: 'stars', index: '05', title: 'Stars', note: 'An interactive HR diagram and the life cycles of suns.' },
  { id: 'deep-space', index: '06', title: 'Deep Space', note: 'Nebulae, seven Earth-sized worlds, and the first galaxies.' },
]

interface HomeProps {
  onOpenSearch: () => void
}

export function Home({ onOpenSearch }: HomeProps) {
  return (
    <div>
      <Hero onOpenSearch={onOpenSearch} />

      {/* Interactive scale */}
      <section aria-label="Cosmic scale explorer" className="relative z-10 pb-4">
        <div className="shell">
          <CosmicScale />
        </div>
      </section>

      {/* Facts */}
      <section className="chapter" aria-labelledby="facts-title">
        <div className="shell">
          <SectionHeading
            index="01"
            eyebrow="The universe in numbers"
            title={
              <span id="facts-title">
                A cosmos measured in{' '}
                <span className="serif-accent font-normal text-gold-bright">billions.</span>
              </span>
            }
            description="Every figure in this atlas traces back to a NASA, ESA or collaborating mission. Numbers animate as they enter view."
          />

          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-4">
            {FACTS.map((fact, index) => (
              <Reveal key={fact.label} delay={index * 0.07} className="h-full">
                <article className="group relative flex h-full flex-col bg-[#060916] p-7 transition-colors duration-500 hover:bg-[#0a1022] lg:p-8">
                  <span className="font-mono text-[0.58rem] uppercase tracking-[0.22em] text-mist/45">
                    Fig. {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="mt-8 font-display text-[clamp(2.6rem,4.6vw,3.7rem)] font-medium leading-none tracking-[-0.045em] text-starlight">
                    <Counter value={fact.value} decimals={fact.decimals} suffix={fact.suffix} />
                  </p>
                  <p className="mt-3 text-sm font-medium leading-snug text-gold-bright">{fact.label}</p>
                  <p className="mt-3 text-[0.82rem] leading-relaxed text-mist/75">{fact.note}</p>
                  <span
                    aria-hidden="true"
                    className="mt-auto block pt-6 text-gold/0 transition-colors duration-500 group-hover:text-gold/70"
                  >
                    —
                  </span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured dispatches */}
      <section className="chapter chapter-rule" aria-labelledby="dispatches-title">
        <div className="shell">
          <SectionHeading
            index="02"
            eyebrow="Featured dispatches"
            title={
              <span id="dispatches-title">
                Signals from the{' '}
                <span className="serif-accent font-normal text-gold-bright">frontier.</span>
              </span>
            }
            description="Three images that changed how we picture the universe — each one a real observation, archived and credited."
          />

          <div className="mt-14 grid gap-5 lg:grid-cols-12 lg:grid-rows-2">
            {DISPATCHES.map((story, index) => (
              <Reveal
                key={story.title}
                delay={index * 0.08}
                className={story.featured ? 'lg:col-span-7 lg:row-span-2' : 'lg:col-span-5'}
              >
                <a
                  href={story.href}
                  className={`group relative flex h-full flex-col justify-end overflow-hidden rounded-[1.5rem] border border-white/10 bg-midnight ${
                    story.featured ? 'min-h-[420px] lg:min-h-[640px]' : 'min-h-[260px] lg:min-h-[310px]'
                  }`}
                >
                  <img
                    src={story.image}
                    alt={story.alt}
                    loading="lazy"
                    className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.055] ${
                      story.featured ? 'object-[center_42%]' : ''
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-void via-void/55 to-void/5 transition-opacity duration-500 group-hover:from-void group-hover:via-void/45"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background:
                        'radial-gradient(ellipse at 50% 100%, rgba(230,197,140,0.16), transparent 62%)',
                    }}
                  />

                  <div className={`relative p-6 sm:p-8 ${story.featured ? 'lg:p-10' : ''}`}>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-void/55 px-3 py-1 font-mono text-[0.55rem] uppercase tracking-[0.2em] text-gold-bright backdrop-blur-md">
                        <Telescope className="h-3 w-3" aria-hidden="true" />
                        {story.kind}
                      </span>
                    </div>
                    <h3
                      className={`mt-4 max-w-lg text-balance font-display font-medium leading-[1.06] tracking-[-0.03em] text-starlight ${
                        story.featured ? 'text-[clamp(1.8rem,3.2vw,2.75rem)]' : 'text-[1.35rem] sm:text-[1.55rem]'
                      }`}
                    >
                      {story.title}
                    </h3>
                    <p
                      className={`mt-3 max-w-lg leading-relaxed text-mist/85 ${
                        story.featured ? 'text-[0.95rem]' : 'hidden text-[0.85rem] sm:block'
                      }`}
                    >
                      {story.blurb}
                    </p>
                    <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                      <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-mist/60">
                        {story.meta}
                      </span>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-starlight transition-all duration-300 group-hover:border-gold/60 group-hover:bg-gold group-hover:text-void">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Chapter index */}
      <section className="chapter chapter-rule" aria-labelledby="index-title">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading
                index="03"
                eyebrow="Table of contents"
                title={
                  <span id="index-title">
                    Five more chapters
                    <br />
                    <span className="serif-accent font-normal text-gold-bright">await.</span>
                  </span>
                }
                description="Jump straight in, or press ⌘K / Ctrl K anywhere to search every object in the atlas."
              />
            </div>

            <div className="lg:col-span-8">
              <ul className="border-t border-white/10">
                {CHAPTERS.map((chapter, index) => (
                  <Reveal key={chapter.id} delay={index * 0.05}>
                    <li className="border-b border-white/10">
                      <a
                        href={`#${chapter.id}`}
                        className="group flex items-center gap-5 py-6 transition-colors sm:gap-8"
                      >
                        <span className="font-mono text-[0.66rem] tracking-[0.16em] text-gold/70">
                          {chapter.index}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-display text-[clamp(1.35rem,2.5vw,2rem)] font-medium tracking-[-0.025em] text-starlight transition-colors group-hover:text-gold-bright">
                            {chapter.title}
                          </span>
                          <span className="mt-0.5 block text-sm text-mist/75">{chapter.note}</span>
                        </span>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-mist transition-all duration-300 group-hover:translate-x-1 group-hover:border-gold/50 group-hover:text-gold-bright">
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </a>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
