import { useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ChevronDown, Pause, Play, Sparkles } from 'lucide-react'
import { PlanetGlyph } from '../components/PlanetGlyph'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { PLANETS, PLANET_BY_ID } from '../data/planets'
import type { Planet, PlanetId } from '../data/planets'
import { subscribeFocus } from '../lib/focusEvents'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]
const ORBITING_PLANETS = PLANETS.filter((planet) => planet.id !== 'sun')

function statsFor(planet: Planet): { label: string; value: string }[] {
  return [
    { label: 'Diameter', value: planet.diameter },
    { label: planet.id === 'sun' ? 'Location' : 'Distance from Sun', value: planet.distance },
    { label: 'Orbit', value: planet.orbit },
    { label: 'Day', value: planet.day },
    { label: planet.id === 'sun' ? 'Companions' : 'Moons', value: planet.moons },
    { label: 'Surface gravity', value: planet.gravity },
    { label: 'Temperature', value: planet.temperature },
    { label: 'Composition', value: planet.composition },
    { label: 'Atmosphere', value: planet.atmosphere },
  ]
}

export function SolarSystem() {
  const [selectedId, setSelectedId] = useState<PlanetId>('earth')
  const [dossierOpen, setDossierOpen] = useState(false)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)

  const selected = PLANET_BY_ID[selectedId]
  const stats = useMemo(() => statsFor(selected), [selected])

  useEffect(
    () =>
      subscribeFocus((detail) => {
        if (detail.kind === 'planet' && detail.id in PLANET_BY_ID) {
          setSelectedId(detail.id as PlanetId)
        }
      }),
    [],
  )

  const select = (id: PlanetId) => {
    setSelectedId(id)
  }

  return (
    <section
      ref={sectionRef}
      id="solar-system"
      aria-labelledby="solar-system-title"
      className="chapter chapter-rule"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-24 h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(255,164,70,0.1),transparent_64%)] blur-2xl"
      />

      <div className="shell relative">
        <SectionHeading
          index="02"
          eyebrow="The Solar System"
          title={
            <span id="solar-system-title">
              Nine worlds,
              <br />
              <span className="serif-accent font-normal text-gold-bright">one star.</span>
            </span>
          }
          description="Our planetary neighbourhood: four rocky worlds, four giants, and a middle-aged star holding 99.86% of the mass. Set the orrery in motion, then choose any world to open its file."
        />

        <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          {/* Orrery card */}
          <Reveal className="lg:col-span-7">
            <div className="glass-deep relative overflow-hidden rounded-[1.75rem] p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.24em] text-gold">
                    Live orrery
                  </p>
                  <p className="mt-1 text-sm text-mist">Inner system to Neptune, schematically.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPaused((value) => !value)}
                  aria-pressed={paused}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs text-mist transition-colors hover:border-gold/40 hover:text-starlight"
                >
                  {paused ? (
                    <Play className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  ) : (
                    <Pause className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  )}
                  {paused ? 'Resume orbits' : 'Pause orbits'}
                </button>
              </div>

              <div className="relative mx-auto mt-4 w-full max-w-[600px]">
                <div
                  className={`orrery-map ${paused ? 'orrery-map--paused' : ''}`}
                  role="group"
                  aria-label="Animated schematic of the Solar System"
                  data-paused={paused}
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle,rgba(255,170,80,0.14),rgba(127,169,255,0.05)_45%,transparent_68%)]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-[1%] rounded-full border border-white/[0.04]"
                  />

                  {ORBITING_PLANETS.map((planet) => (
                    <div
                      key={`orbit-${planet.id}`}
                      aria-hidden="true"
                      className={`orrery-orbit ${selectedId === planet.id ? 'orrery-orbit--active' : ''}`}
                      style={{ '--radius': planet.orbitRadius } as CSSProperties}
                    />
                  ))}

                  {ORBITING_PLANETS.map((planet) => {
                    const active = selectedId === planet.id
                    const dotSize = Math.max(11, planet.orbitSize) + (active ? 3 : 0)
                    return (
                      <div
                        key={planet.id}
                        className={`orrery-arm ${active ? 'orrery-arm--active' : ''}`}
                        style={
                          {
                            '--dur': `${planet.orbitDuration}s`,
                            '--offset': planet.orbitStart / 360,
                          } as CSSProperties
                        }
                      >
                        <div
                          className="orrery-token"
                          style={{ '--radius': planet.orbitRadius } as CSSProperties}
                        >
                          <div
                            className="orrery-spinner"
                            style={{ '--dur': `${planet.orbitDuration}s` } as CSSProperties}
                          >
                            <button
                              type="button"
                              onClick={() => select(planet.id)}
                              aria-label={`Select ${planet.name}`}
                              aria-pressed={active}
                              title={planet.name}
                              className={`orrery-body ${active ? 'orrery-body--selected' : ''}`}
                            >
                              {active && <span aria-hidden="true" className="orrery-ping" />}
                              <PlanetGlyph id={planet.id} size={dotSize} />
                            </button>
                          </div>
                        </div>
                      </div>
                    )
                  })}

                  <button
                    type="button"
                    onClick={() => select('sun')}
                    aria-label="Select The Sun"
                    aria-pressed={selectedId === 'sun'}
                    className="orrery-sun"
                    style={{ width: 'clamp(44px, 13cqw, 72px)', aspectRatio: '1' }}
                  >
                    <span
                      aria-hidden="true"
                      className={`body body--sun body--sun-large block h-full w-full transition-transform duration-500 ${
                        selectedId === 'sun' ? 'scale-110' : ''
                      }`}
                    />
                  </button>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-4 border-t border-white/[0.07] pt-5">
                <div
                  role="group"
                  aria-label="Choose a world"
                  className="flex flex-wrap justify-center gap-1.5"
                >
                  {PLANETS.map((planet) => {
                    const active = selectedId === planet.id
                    return (
                      <button
                        key={planet.id}
                        type="button"
                        onClick={() => select(planet.id)}
                        aria-pressed={active}
                        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs transition-all duration-300 ${
                          active
                            ? 'border-gold/55 bg-gold/[0.12] text-gold-bright'
                            : 'border-white/10 bg-white/[0.025] text-mist hover:border-white/25 hover:text-starlight'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: planet.dotColor }}
                        />
                        {planet.name}
                      </button>
                    )
                  })}
                </div>
                <p className="text-center font-mono text-[0.55rem] uppercase tracking-[0.18em] text-mist/45">
                  Schematic — sizes and distances not to scale · orbital speeds compressed · hover
                  to pause
                </p>
              </div>
            </div>
          </Reveal>

          {/* Detail panel */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="glass relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-70 blur-3xl transition-[background] duration-700"
                style={{ background: `radial-gradient(circle, ${selected.glow}, transparent 68%)` }}
              />

              <div
                id="planet-detail"
                aria-live="polite"
                className="relative flex flex-1 flex-col"
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-gold">
                    Selected world · {selected.designation}
                  </p>
                  <span className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[0.52rem] uppercase tracking-[0.16em] text-mist/65">
                    {selected.type}
                  </span>
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={selected.id}
                    initial={reduce ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    <div className="mt-6 flex flex-col items-center text-center">
                      <div className="grid h-[190px] w-[190px] place-items-center sm:h-[210px] sm:w-[210px]">
                        <PlanetGlyph
                          id={selected.id}
                          size={
                            selected.id === 'sun'
                              ? 176
                              : Math.round(
                                  120 + ((selected.visualSize - 160) / 140) * 56,
                                )
                          }
                          className={
                            selected.id === 'sun'
                              ? 'body--sun-large anim-pulse'
                              : 'anim-float'
                          }
                        />
                      </div>
                      <h3 className="mt-5 font-display text-[clamp(2.2rem,4vw,2.9rem)] font-medium leading-none tracking-[-0.04em] text-starlight">
                        {selected.name}
                      </h3>
                      <p className="serif-accent mt-2.5 text-lg text-gold-bright">
                        {selected.tagline}
                      </p>
                      <p className="mt-4 max-w-md text-[0.92rem] leading-relaxed text-mist">
                        {selected.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-start gap-3 rounded-xl border border-gold/20 bg-gold/[0.055] p-4">
                      <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                      <p className="text-[0.84rem] leading-relaxed text-starlight/90">
                        <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-gold">
                          Did you know ·{' '}
                        </span>
                        {selected.fact}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Dossier toggle */}
                <button
                  type="button"
                  onClick={() => setDossierOpen((value) => !value)}
                  aria-expanded={dossierOpen}
                  aria-controls="planet-dossier"
                  className="group mt-6 flex w-full items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3.5 text-left transition-colors hover:border-gold/40 hover:bg-white/[0.055]"
                >
                  <span>
                    <span className="block text-sm font-medium text-starlight">
                      {dossierOpen ? 'Hide full dossier' : 'Open full dossier'}
                    </span>
                    <span className="mt-0.5 block text-xs text-mist/70">
                      {dossierOpen
                        ? 'Nine measurements and three field notes'
                        : `Nine measurements and three field notes on ${selected.name}`}
                    </span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-gold transition-transform duration-300 ${
                      dossierOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {dossierOpen && (
                    <motion.div
                      id="planet-dossier"
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="pt-5">
                        <dl className="grid gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.07] sm:grid-cols-2">
                          {stats.map((stat) => (
                            <div key={stat.label} className="bg-[#070b17] px-4 py-3">
                              <dt className="font-mono text-[0.54rem] uppercase tracking-[0.2em] text-mist/50">
                                {stat.label}
                              </dt>
                              <dd className="mt-1 text-[0.84rem] leading-snug text-starlight">
                                {stat.value}
                              </dd>
                            </div>
                          ))}
                        </dl>

                        <div className="mt-5">
                          <p className="font-mono text-[0.56rem] uppercase tracking-[0.22em] text-gold/85">
                            Field notes
                          </p>
                          <ul className="mt-3 space-y-2.5">
                            {selected.highlights.map((highlight) => (
                              <li
                                key={highlight}
                                className="flex gap-3 text-[0.84rem] leading-relaxed text-mist"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-[0.52rem] h-1 w-1 shrink-0 rounded-full bg-gold"
                                />
                                {highlight}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mt-auto flex items-center justify-between gap-4 border-t border-white/[0.07] pt-5">
                  <a
                    href={selected.source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="source-link"
                  >
                    {selected.source.label}
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <span className="font-mono text-[0.52rem] uppercase tracking-[0.16em] text-mist/40">
                    NASA fact sheet
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
