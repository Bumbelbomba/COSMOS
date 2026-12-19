import { useEffect, useId, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Leaf, Thermometer } from 'lucide-react'
import { TRAPPIST_SYSTEM } from '../data/deepspace'
import type { TrappistPlanet } from '../data/deepspace'
import { subscribeFocus } from '../lib/focusEvents'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]
const CX = 300
const CY = 300
const R_MAX = 262
const PLANET_ANGLES: Record<string, number> = {
  b: -98,
  c: -56,
  d: -14,
  e: 34,
  f: 80,
  g: 130,
  h: 180,
}

function orbitRadius(semiMajor: number): number {
  return (semiMajor / TRAPPIST_SYSTEM.maxOrbit) * R_MAX
}

export function TrappistSystem() {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const reduce = useReducedMotion()
  const [selectedId, setSelectedId] = useState('e')

  useEffect(
    () =>
      subscribeFocus((detail) => {
        if (
          detail.kind === 'trappist' &&
          TRAPPIST_SYSTEM.planets.some((planet) => planet.id === detail.id)
        ) {
          setSelectedId(detail.id)
        }
      }),
    [],
  )

  const selected =
    TRAPPIST_SYSTEM.planets.find((planet) => planet.id === selectedId) ?? TRAPPIST_SYSTEM.planets[3]

  const geometry = useMemo(() => {
    const { hzInner, hzOuter, maxOrbit } = TRAPPIST_SYSTEM
    const hzInnerR = orbitRadius(hzInner)
    const hzOuterR = orbitRadius(hzOuter)
    return {
      hzInnerR,
      hzOuterR,
      hzMidR: (hzInnerR + hzOuterR) / 2,
      hzWidth: hzOuterR - hzInnerR,
      maxR: orbitRadius(maxOrbit),
      planets: TRAPPIST_SYSTEM.planets.map((planet) => {
        const r = orbitRadius(planet.semiMajor)
        const angle = ((PLANET_ANGLES[planet.id] ?? 0) * Math.PI) / 180
        const x = CX + Math.cos(angle) * r
        const y = CY + Math.sin(angle) * r
        return { planet, r, x, y }
      }),
    }
  }, [])

  return (
    <div id="trappist" className="scroll-mt-28">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-gold">
            Interactive · Exoplanet system
          </p>
          <h3 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-medium leading-none tracking-[-0.035em] text-starlight">
            Seven rocky worlds around a{' '}
            <span className="serif-accent font-normal text-gold-bright">tiny red star.</span>
          </h3>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-mist">
          TRAPPIST-1 is 40.7 light-years away in Aquarius. Pick a planet — three of them orbit in
          the habitable zone.
        </p>
      </div>

      <div className="glass-deep mt-9 overflow-hidden rounded-[1.75rem] p-5 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Orbit map */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto aspect-square w-full max-w-[540px]">
              <svg
                viewBox="0 0 600 600"
                className="h-full w-full"
                role="img"
                aria-label="Top-down schematic of the TRAPPIST-1 system: seven concentric orbits around a small red star, with a teal habitable-zone band containing planets e, f and g"
              >
                <defs>
                  <radialGradient id={`${uid}-bg`} cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#3a1a2a" stopOpacity="0.55" />
                    <stop offset="45%" stopColor="#131a33" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#04050a" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id={`${uid}-star`} cx="42%" cy="38%" r="66%">
                    <stop offset="0%" stopColor="#fff0d8" />
                    <stop offset="30%" stopColor="#ff9d6b" />
                    <stop offset="62%" stopColor="#e0473f" />
                    <stop offset="100%" stopColor="#7c1426" />
                  </radialGradient>
                  <radialGradient id={`${uid}-hz`} cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#7fe3d4" stopOpacity="0" />
                    <stop offset="100%" stopColor="#7fe3d4" stopOpacity="0.14" />
                  </radialGradient>
                </defs>

                <circle cx={CX} cy={CY} r="292" fill={`url(#${uid}-bg)`} />

                {/* Subtle measurement rings */}
                {[0.25, 0.5, 0.75, 1].map((fraction) => (
                  <circle
                    key={fraction}
                    cx={CX}
                    cy={CY}
                    r={R_MAX * fraction + 6}
                    fill="none"
                    stroke="rgba(255,255,255,0.045)"
                    strokeDasharray="2 8"
                  />
                ))}

                {/* Habitable zone band */}
                <circle
                  cx={CX}
                  cy={CY}
                  r={geometry.hzMidR}
                  fill="none"
                  stroke="rgba(127,227,212,0.15)"
                  strokeWidth={geometry.hzWidth}
                />
                <circle
                  cx={CX}
                  cy={CY}
                  r={geometry.hzInnerR}
                  fill="none"
                  stroke="rgba(127,227,212,0.45)"
                  strokeWidth="1"
                  strokeDasharray="4 5"
                />
                <circle
                  cx={CX}
                  cy={CY}
                  r={geometry.hzOuterR}
                  fill="none"
                  stroke="rgba(127,227,212,0.45)"
                  strokeWidth="1"
                  strokeDasharray="4 5"
                />

                {/* Orbits */}
                {geometry.planets.map(({ planet, r }) => {
                  const active = planet.id === selectedId
                  return (
                    <circle
                      key={`orbit-${planet.id}`}
                      cx={CX}
                      cy={CY}
                      r={r}
                      fill="none"
                      stroke={active ? 'rgba(230,197,140,0.75)' : 'rgba(255,255,255,0.14)'}
                      strokeWidth={active ? 1.6 : 1}
                    />
                  )
                })}

                {/* Star */}
                <circle cx={CX} cy={CY} r="78" fill={`url(#${uid}-star)`} opacity="0.16" />
                <circle cx={CX} cy={CY} r="42" fill={`url(#${uid}-star)`} opacity="0.26" />
                <circle cx={CX} cy={CY} r="19" fill={`url(#${uid}-star)`} />
                <circle
                  cx={CX}
                  cy={CY}
                  r="24"
                  fill="none"
                  stroke="rgba(255,180,140,0.4)"
                  strokeWidth="1"
                />
              </svg>

              {/* Planet markers as HTML buttons for keyboard + touch accessibility */}
              {geometry.planets.map(({ planet, x, y }) => {
                const active = planet.id === selectedId
                const size = 8 + planet.radius * 4.5
                return (
                  <button
                    key={planet.id}
                    type="button"
                    onClick={() => setSelectedId(planet.id)}
                    aria-label={`Orbit marker ${planet.name}${planet.inHZ ? ', in the habitable zone' : ''}`}
                    aria-pressed={active}
                    className="group absolute z-10 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
                    style={{ left: `${(x / 600) * 100}%`, top: `${(y / 600) * 100}%` }}
                  >
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 animate-ping rounded-full border border-gold/60 motion-reduce:hidden"
                      />
                    )}
                    <span
                      aria-hidden="true"
                      className="block rounded-full transition-transform duration-300 group-hover:scale-125"
                      style={{
                        width: active ? size + 3 : size,
                        height: active ? size + 3 : size,
                        background: planet.inHZ
                          ? 'radial-gradient(circle at 34% 30%, #e9fffb, #7fe3d4 42%, #2c7f8a 100%)'
                          : 'radial-gradient(circle at 34% 30%, #e6eeff, #8ea6d8 46%, #3a4b78 100%)',
                        border: active ? '2px solid #f7e1b5' : '1px solid rgba(255,255,255,0.3)',
                        boxShadow: active
                          ? '0 0 18px rgba(247,225,181,0.85)'
                          : planet.inHZ
                            ? '0 0 10px rgba(127,227,212,0.55)'
                            : '0 0 8px rgba(150,180,255,0.3)',
                      }}
                    />
                  </button>
                )
              })}

              <span className="pointer-events-none absolute left-1/2 top-[3%] -translate-x-1/2 rounded-full border border-white/10 bg-void/65 px-2.5 py-1 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-mist/65 backdrop-blur-sm">
                TRAPPIST-1 · M8V
              </span>
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[0.52rem] uppercase tracking-[0.16em] text-mist/50">
              <span className="flex items-center gap-2">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-aurora shadow-[0_0_8px_rgba(127,227,212,0.8)]" />
                Habitable zone
              </span>
              <span className="flex items-center gap-2">
                <span aria-hidden="true" className="h-2 w-2 rounded-full border border-gold bg-gold-bright" />
                Selected world
              </span>
              <span>Schematic · not to scale</span>
            </div>
          </div>

          {/* Info */}
          <div className="lg:col-span-6">
            <p className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-gold">
              {TRAPPIST_SYSTEM.name} · {TRAPPIST_SYSTEM.distance} · {TRAPPIST_SYSTEM.constellation}
            </p>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-mist">
              {TRAPPIST_SYSTEM.overview}
            </p>
            <p className="mt-2 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-mist/50">
              Host star · {TRAPPIST_SYSTEM.star}
            </p>

            <div className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 sm:p-6" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={selected.id}
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: EASE }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h4 className="font-display text-[1.9rem] font-medium leading-none tracking-[-0.035em] text-starlight">
                      {selected.name}
                    </h4>
                    {selected.inHZ ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-aurora/40 bg-aurora/10 px-3 py-1 font-mono text-[0.54rem] uppercase tracking-[0.16em] text-aurora">
                        <Leaf className="h-3 w-3" aria-hidden="true" />
                        In the habitable zone
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[0.54rem] uppercase tracking-[0.16em] text-mist/70">
                        <Thermometer className="h-3 w-3" aria-hidden="true" />
                        Outside the habitable zone
                      </span>
                    )}
                  </div>

                  <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.07] sm:grid-cols-4">
                    {[
                      { label: 'Radius', value: `${selected.radius.toFixed(2)} R⊕` },
                      { label: 'Orbit', value: `${selected.period.toFixed(2)} days` },
                      { label: 'Distance', value: `${selected.semiMajor.toFixed(4)} AU` },
                      { label: 'Eq. temp.', value: `${selected.eqTemp} K` },
                    ].map((item) => (
                      <div key={item.label} className="bg-[#070b17] px-3.5 py-3.5">
                        <dt className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-mist/45">
                          {item.label}
                        </dt>
                        <dd className="mt-1.5 text-sm text-starlight">{item.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <p className="mt-4 text-[0.9rem] leading-relaxed text-mist">{selected.note}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div
              role="group"
              aria-label="Choose a TRAPPIST-1 planet"
              className="mt-5 flex flex-wrap gap-2"
            >
              {TRAPPIST_SYSTEM.planets.map((planet: TrappistPlanet) => {
                const active = planet.id === selectedId
                return (
                  <button
                    key={planet.id}
                    type="button"
                    onClick={() => setSelectedId(planet.id)}
                    aria-pressed={active}
                    aria-label={planet.name}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs transition-all duration-300 ${
                      active
                        ? 'border-gold/55 bg-gold/[0.12] text-gold-bright'
                        : 'border-white/10 bg-white/[0.025] text-mist hover:border-white/25 hover:text-starlight'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${
                        planet.inHZ ? 'bg-aurora' : 'bg-electric/60'
                      }`}
                    />
                    {planet.name}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Artist concept banner */}
        <figure className="relative mt-8 overflow-hidden rounded-2xl border border-white/[0.08]">
          <img
            src="/images/trappist.webp"
            alt="Artist’s concept of the TRAPPIST-1 system: a red dwarf star with several small rocky planets close beside it"
            loading="lazy"
            className="aspect-[16/10] w-full object-cover sm:aspect-[16/6]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-void via-void/35 to-transparent sm:bg-gradient-to-r sm:from-void sm:via-void/55 sm:to-transparent"
          />
          <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:inset-y-0 sm:right-auto sm:flex sm:max-w-md sm:flex-col sm:justify-end sm:p-7">
            <p className="font-mono text-[0.54rem] uppercase tracking-[0.2em] text-gold">
              Artist’s concept · NASA/JPL-Caltech
            </p>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-starlight sm:text-base">
              All seven worlds huddle closer to their dim star than Mercury orbits the Sun. From
              the surface of planet f, the star would loom large in the sky — though the worlds are
              so close together they would sometimes appear larger than our Moon.
            </p>
          </figcaption>
        </figure>

        <div className="mt-4 flex justify-end">
          <a
            href="https://science.nasa.gov/exoplanets/trappist-1/"
            target="_blank"
            rel="noopener noreferrer"
            className="source-link"
          >
            NASA — TRAPPIST-1
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  )
}
