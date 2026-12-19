import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Sparkles, Telescope } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { TrappistSystem } from '../components/TrappistSystem'
import {
  COSMIC_STRUCTURES,
  DEEP_SPACE_SOURCE,
  JWST_DISCOVERIES,
  NEBULAE,
  NOTABLE_EXOPLANETS,
} from '../data/deepspace'
import { subscribeFocus } from '../lib/focusEvents'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

function seeded(index: number, salt = 0): number {
  const x = Math.sin(index * 127.1 + salt * 311.7 + 58.3) * 43758.5453
  return x - Math.floor(x)
}

/* ------------------------------------------------------------------ */
/*  Nebula gallery                                                     */
/* ------------------------------------------------------------------ */

function NebulaGallery() {
  const [activeId, setActiveId] = useState(NEBULAE[0].id)
  const reduce = useReducedMotion()

  useEffect(
    () =>
      subscribeFocus((detail) => {
        if (detail.kind === 'nebula' && NEBULAE.some((nebula) => nebula.id === detail.id)) {
          setActiveId(detail.id)
        }
      }),
    [],
  )

  const active = NEBULAE.find((nebula) => nebula.id === activeId) ?? NEBULAE[0]
  const activeIndex = NEBULAE.findIndex((nebula) => nebula.id === active.id)

  return (
    <div id="nebula-gallery" className="glass-deep scroll-mt-28 overflow-hidden rounded-[1.75rem] p-5 sm:p-8 lg:p-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-gold">
            Interactive · Nebula gallery
          </p>
          <h3 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-medium leading-none tracking-[-0.035em] text-starlight">
            Clouds where stars are <span className="serif-accent font-normal text-gold-bright">made</span>{' '}
            and unmade.
          </h3>
        </div>
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-mist/50">
          Plate {String(activeIndex + 1).padStart(2, '0')} / {String(NEBULAE.length).padStart(2, '0')}
        </p>
      </div>

      <div className="mt-8 grid gap-7 lg:grid-cols-12 lg:gap-9">
        {/* Main plate */}
        <div className="lg:col-span-8">
          <figure className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/[0.08] bg-black sm:aspect-[16/9]">
            <AnimatePresence initial={false}>
              <motion.img
                key={active.id}
                src={active.image}
                alt={active.imageAlt}
                loading="lazy"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduce ? 0.15 : 0.7, ease: EASE }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void via-void/25 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5 sm:p-7">
              <div>
                <p className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-gold">
                  {active.catalog}
                </p>
                <h4 className="mt-1.5 font-display text-[clamp(1.7rem,3.2vw,2.5rem)] font-medium leading-none tracking-[-0.035em] text-starlight">
                  {active.name}
                </h4>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <span className="rounded-full border border-white/15 bg-void/60 px-3 py-1 font-mono text-[0.54rem] uppercase tracking-[0.14em] text-starlight/85 backdrop-blur-sm">
                  {active.distance}
                </span>
                <span className="rounded-full border border-white/15 bg-void/60 px-3 py-1 font-mono text-[0.54rem] uppercase tracking-[0.14em] text-starlight/85 backdrop-blur-sm">
                  {active.constellation}
                </span>
              </div>
            </div>
            <span className="absolute right-3 top-3 rounded-full bg-void/65 px-2.5 py-1 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-white/65 backdrop-blur-sm">
              {active.credit}
            </span>
          </figure>

          <div className="mt-5 grid gap-4 sm:grid-cols-12">
            <div className="sm:col-span-8">
              <p className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-mist/45">
                {active.type}
              </p>
              <p className="mt-2.5 text-[0.94rem] leading-relaxed text-mist">{active.description}</p>
            </div>
            <div className="sm:col-span-4">
              <div className="flex h-full items-start gap-3 rounded-xl border border-gold/20 bg-gold/[0.055] p-4">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <p className="text-[0.82rem] leading-relaxed text-starlight/90">{active.fact}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Selector */}
        <div
          role="group"
          aria-label="Choose a nebula"
          className="grid min-w-0 gap-2.5 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1 lg:content-start"
        >
          {NEBULAE.map((nebula, index) => {
            const isActive = nebula.id === active.id
            return (
              <button
                key={nebula.id}
                type="button"
                onClick={() => setActiveId(nebula.id)}
                aria-pressed={isActive}
                className={`group flex min-w-0 items-center gap-4 rounded-2xl border p-3 text-left transition-all duration-300 ${
                  isActive
                    ? 'border-gold/50 bg-gold/[0.08]'
                    : 'border-white/[0.08] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]'
                }`}
              >
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-white/10 sm:h-[4.5rem] sm:w-[4.5rem] lg:h-20 lg:w-20">
                  <img
                    src={nebula.image}
                    alt=""
                    loading="lazy"
                    className={`h-full w-full object-cover transition-all duration-700 ${
                      isActive ? 'scale-105 opacity-100' : 'opacity-70 group-hover:opacity-100'
                    }`}
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[0.52rem] uppercase tracking-[0.18em] text-mist/45">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-colors ${
                        isActive ? 'bg-gold' : 'bg-white/10'
                      }`}
                    />
                  </span>
                  <span
                    className={`mt-1 block font-display text-[1.05rem] font-medium leading-tight tracking-[-0.02em] ${
                      isActive ? 'text-gold-bright' : 'text-starlight'
                    }`}
                  >
                    {nebula.name}
                  </span>
                  <span className="mt-1 block font-mono text-[0.52rem] uppercase leading-relaxed tracking-[0.12em] text-mist/55">
                    {nebula.type.split(' · ')[0]} · {nebula.distance}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Cosmic web schematic                                               */
/* ------------------------------------------------------------------ */

const WEB_NODES: { x: number; y: number; r: number }[] = [
  { x: 70, y: 80, r: 5 },
  { x: 150, y: 50, r: 3.5 },
  { x: 120, y: 150, r: 4 },
  { x: 210, y: 110, r: 6 },
  { x: 260, y: 40, r: 3 },
  { x: 300, y: 160, r: 5 },
  { x: 230, y: 220, r: 3.5 },
  { x: 380, y: 90, r: 6 },
  { x: 430, y: 180, r: 4 },
  { x: 350, y: 230, r: 5 },
  { x: 450, y: 270, r: 3.5 },
  { x: 100, y: 270, r: 4.5 },
  { x: 170, y: 300, r: 3 },
  { x: 480, y: 70, r: 3 },
  { x: 40, y: 180, r: 3 },
  { x: 300, y: 280, r: 3.2 },
]

const WEB_EDGES: [number, number, number][] = [
  [0, 1, 10],
  [1, 3, -8],
  [0, 2, -6],
  [2, 3, 9],
  [2, 11, 12],
  [11, 12, -5],
  [3, 4, 6],
  [3, 5, -7],
  [4, 7, 12],
  [5, 6, -6],
  [5, 9, 8],
  [5, 7, -10],
  [7, 8, 7],
  [8, 9, -8],
  [9, 10, 9],
  [9, 15, -6],
  [8, 13, -9],
  [11, 14, 8],
  [6, 15, 7],
  [10, 15, 11],
  [12, 15, -9],
  [1, 0, 0],
]

function filamentPath(a: { x: number; y: number }, b: { x: number; y: number }, bend: number): string {
  const mx = (a.x + b.x) / 2
  const my = (a.y + b.y) / 2
  const dx = b.x - a.x
  const dy = b.y - a.y
  const length = Math.hypot(dx, dy) || 1
  const nx = -dy / length
  const ny = dx / length
  const cx = mx + nx * bend
  const cy = my + ny * bend
  return `M ${a.x} ${a.y} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x} ${b.y}`
}

function CosmicWebDiagram() {
  const filaments = useMemo(
    () => WEB_EDGES.map(([from, to, bend]) => filamentPath(WEB_NODES[from], WEB_NODES[to], bend)),
    [],
  )

  const dust = useMemo(() => {
    const points: { x: number; y: number; r: number; o: number; warm: boolean }[] = []
    WEB_EDGES.forEach(([from, to], edgeIndex) => {
      const a = WEB_NODES[from]
      const b = WEB_NODES[to]
      for (let i = 0; i < 5; i++) {
        const t = seeded(edgeIndex * 7 + i, 1)
        const spread = (seeded(edgeIndex * 7 + i, 2) - 0.5) * 16
        const dx = b.x - a.x
        const dy = b.y - a.y
        const length = Math.hypot(dx, dy) || 1
        points.push({
          x: a.x + dx * t + (-dy / length) * spread,
          y: a.y + dy * t + (dx / length) * spread,
          r: 0.5 + seeded(edgeIndex * 7 + i, 3) * 1.1,
          o: 0.3 + seeded(edgeIndex * 7 + i, 4) * 0.5,
          warm: seeded(edgeIndex * 7 + i, 5) > 0.55,
        })
      }
    })
    for (let i = 0; i < 46; i++) {
      points.push({
        x: 10 + seeded(i, 11) * 500,
        y: 12 + seeded(i, 12) * 296,
        r: 0.4 + seeded(i, 13) * 0.9,
        o: 0.14 + seeded(i, 14) * 0.3,
        warm: seeded(i, 15) > 0.6,
      })
    }
    return points
  }, [])

  return (
    <figure className="glass relative overflow-hidden rounded-[1.75rem] p-5 sm:p-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(127,169,255,0.1),transparent_62%)]"
      />
      <div className="relative">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-[0.56rem] uppercase tracking-[0.22em] text-gold">
            Cosmic web · schematic
          </p>
          <span className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-mist/45">
            Not to scale
          </span>
        </div>

        <svg
          viewBox="0 0 520 320"
          className="mt-4 h-auto w-full"
          role="img"
          aria-label="Schematic of the cosmic web: bright galaxy clusters connected by thin glowing filaments around dark empty voids"
        >
          <defs>
            <radialGradient id="cw-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#7fa9ff" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#7fa9ff" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="cw-node" cx="42%" cy="38%" r="65%">
              <stop offset="0%" stopColor="#fff6e0" />
              <stop offset="45%" stopColor="#f0d09a" />
              <stop offset="100%" stopColor="#b98249" stopOpacity="0.45" />
            </radialGradient>
            <linearGradient id="cw-fil" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#9cc2ff" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#e6c58c" stopOpacity="0.55" />
            </linearGradient>
            <filter id="cw-blur" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="5" />
            </filter>
          </defs>

          <ellipse cx="260" cy="160" rx="250" ry="150" fill="url(#cw-halo)" />

          {/* Voids */}
          {[
            { cx: 292, cy: 112, r: 36 },
            { cx: 92, cy: 214, r: 30 },
            { cx: 428, cy: 242, r: 30 },
            { cx: 214, cy: 292, r: 22 },
            { cx: 466, cy: 112, r: 22 },
          ].map((voidArea) => (
            <circle
              key={`${voidArea.cx}-${voidArea.cy}`}
              cx={voidArea.cx}
              cy={voidArea.cy}
              r={voidArea.r}
              fill="rgba(4,6,14,0.55)"
              stroke="rgba(127,169,255,0.14)"
              strokeDasharray="2 5"
              strokeWidth="1"
            />
          ))}

          {/* Filaments */}
          {filaments.map((d, index) => (
            <g key={index}>
              <path
                d={d}
                fill="none"
                stroke="url(#cw-fil)"
                strokeOpacity="0.18"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d={d}
                fill="none"
                stroke="url(#cw-fil)"
                strokeOpacity="0.62"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </g>
          ))}

          {/* Dust along filaments */}
          {dust.map((point, index) => (
            <circle
              key={index}
              cx={point.x}
              cy={point.y}
              r={point.r}
              fill={point.warm ? '#ffe2b8' : '#cfe0ff'}
              opacity={point.o}
            />
          ))}

          {/* Galaxy clusters */}
          {WEB_NODES.map((node, index) => (
            <g key={index}>
              <circle
                cx={node.x}
                cy={node.y}
                r={node.r * 3.6}
                fill="url(#cw-halo)"
                opacity="0.85"
              />
              <circle
                cx={node.x}
                cy={node.y}
                r={node.r * 1.15}
                fill="#ffdca6"
                opacity="0.35"
                filter="url(#cw-blur)"
              />
              <circle cx={node.x} cy={node.y} r={node.r} fill="url(#cw-node)" />
              <circle
                cx={node.x - node.r * 0.24}
                cy={node.y - node.r * 0.24}
                r={node.r * 0.32}
                fill="#fffdf7"
                opacity="0.9"
              />
            </g>
          ))}
        </svg>

        <figcaption className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.07] pt-4 font-mono text-[0.52rem] uppercase tracking-[0.16em] text-mist/55">
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-gold-bright" />
            Galaxy cluster
          </span>
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="h-px w-5 bg-electric/70" />
            Filament
          </span>
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full border border-dashed border-white/30" />
            Void
          </span>
        </figcaption>
      </div>
    </figure>
  )
}

/* ------------------------------------------------------------------ */
/*  Chapter                                                            */
/* ------------------------------------------------------------------ */

export function DeepSpace() {
  const featuredDiscoveries = JWST_DISCOVERIES.filter((item) => item.image)
  const textDiscoveries = JWST_DISCOVERIES.filter((item) => !item.image)

  return (
    <section id="deep-space" aria-labelledby="deep-space-title" className="chapter">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 h-[640px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(127,169,255,0.1),transparent_64%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-[38%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(127,227,212,0.07),transparent_64%)] blur-2xl"
      />

      <div className="shell relative">
        <SectionHeading
          index="06"
          eyebrow="Deep Space"
          title={
            <span id="deep-space-title">
              Beyond the
              <br />
              <span className="serif-accent font-normal text-gold-bright">familiar.</span>
            </span>
          }
          description="Nebulae where suns ignite, worlds orbiting other stars, the filaments of the cosmic web, and the first galaxies seen by the James Webb Space Telescope."
        />

        <Reveal className="mt-12 lg:mt-16">
          <NebulaGallery />
        </Reveal>

        <Reveal className="mt-24 lg:mt-32">
          <TrappistSystem />
        </Reveal>

        {/* Notable exoplanets */}
        <div id="exoplanets" className="mt-24 scroll-mt-28 lg:mt-32">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-gold">
                  Other suns, other worlds
                </p>
                <h3 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-medium leading-none tracking-[-0.035em] text-starlight">
                  Five exoplanets worth <span className="serif-accent font-normal text-gold-bright">knowing.</span>
                </h3>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-mist">
                More than 6,000 confirmed worlds are now known beyond the Solar System — from
                scorching gas giants to rocky neighbours in habitable zones.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {NOTABLE_EXOPLANETS.map((planet, index) => (
              <Reveal key={planet.id} delay={(index % 3) * 0.07} className="h-full">
                <article className="group flex h-full flex-col rounded-2xl border border-white/[0.085] bg-gradient-to-b from-white/[0.045] to-white/[0.012] p-6 transition-colors duration-500 hover:border-gold/25 sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[0.54rem] uppercase tracking-[0.2em] text-mist/45">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-mono text-[0.54rem] uppercase tracking-[0.16em] text-gold/75">
                      Exoplanet
                    </span>
                  </div>
                  <p className="mt-6 font-display text-[2.3rem] font-medium leading-none tracking-[-0.04em] text-gold-bright">
                    {planet.stat}
                  </p>
                  <p className="mt-2 text-xs leading-snug text-mist/65">{planet.statLabel}</p>
                  <h4 className="mt-5 font-display text-xl font-medium leading-tight tracking-[-0.025em] text-starlight">
                    {planet.name}
                  </h4>
                  <p className="mt-2.5 text-[0.88rem] leading-relaxed text-mist">{planet.text}</p>
                </article>
              </Reveal>
            ))}

            <Reveal delay={0.07} className="h-full">
              <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-gold/25 bg-gold/[0.06] p-6 sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(230,197,140,0.22),transparent_66%)]"
                />
                <div className="relative">
                  <Telescope className="h-5 w-5 text-gold" aria-hidden="true" />
                  <p className="mt-6 font-display text-[2.3rem] font-medium leading-none tracking-[-0.04em] text-gold-bright">
                    6,000+
                  </p>
                  <p className="mt-2 text-xs leading-snug text-mist/70">confirmed exoplanets</p>
                  <p className="mt-5 text-[0.88rem] leading-relaxed text-mist">
                    The count keeps climbing as Kepler, TESS and ground-based surveys watch the
                    light of distant stars for the tell-tale dip of a passing world.
                  </p>
                </div>
                <a
                  href="https://science.nasa.gov/exoplanets/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="source-link relative mt-6"
                >
                  NASA Exoplanets
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </article>
            </Reveal>
          </div>
        </div>

        {/* Cosmic structures */}
        <div id="cosmic-structures" className="mt-24 scroll-mt-28 lg:mt-32">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-gold">
                  The largest architecture
                </p>
                <h3 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-medium leading-none tracking-[-0.035em] text-starlight">
                  From filaments to <span className="serif-accent font-normal text-gold-bright">voids.</span>
                </h3>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-mist">
                On the biggest scales, gravity has woven galaxies into a web of clusters,
                superclusters and vast empty spaces.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
            <Reveal className="lg:sticky lg:top-28 lg:col-span-5">
              <CosmicWebDiagram />
            </Reveal>

            <div className="lg:col-span-7">
              <div className="border-t border-white/[0.08]">
                {COSMIC_STRUCTURES.map((structure, index) => (
                  <Reveal key={structure.id} delay={Math.min(index * 0.05, 0.2)}>
                    <article className="grid gap-3 border-b border-white/[0.08] py-6 sm:grid-cols-12 sm:gap-6">
                      <div className="sm:col-span-4">
                        <p className="font-display text-[1.9rem] font-medium leading-none tracking-[-0.04em] text-gold-bright">
                          {structure.stat}
                        </p>
                        <p className="mt-2 text-xs leading-snug text-mist/60">
                          {structure.statLabel}
                        </p>
                      </div>
                      <div className="sm:col-span-8">
                        <div className="flex items-baseline gap-3">
                          <span className="font-mono text-[0.54rem] tracking-[0.14em] text-mist/40">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <h4 className="font-display text-xl font-medium leading-tight tracking-[-0.025em] text-starlight">
                            {structure.name}
                          </h4>
                        </div>
                        <p className="mt-2.5 text-[0.9rem] leading-relaxed text-mist">
                          {structure.text}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* JWST discoveries */}
        <div id="jwst-discoveries" className="mt-24 scroll-mt-28 lg:mt-32">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-gold">
                  New eyes on the infrared sky
                </p>
                <h3 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-medium leading-none tracking-[-0.035em] text-starlight">
                  What Webb has <span className="serif-accent font-normal text-gold-bright">shown us.</span>
                </h3>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-mist">
                The James Webb Space Telescope, launched on 25 December 2021, observes the universe
                in infrared light — piercing dust and reaching back to the first galaxies.
              </p>
            </div>
          </Reveal>

          {/* Featured image discoveries */}
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {featuredDiscoveries.map((discovery, index) => (
              <Reveal key={discovery.id} delay={index * 0.08} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-white/[0.085] bg-[#070b17] transition-colors duration-500 hover:border-gold/25">
                  <div className="relative overflow-hidden bg-black">
                    <img
                      src={discovery.image}
                      alt={discovery.imageAlt ?? discovery.title}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-[1.8s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070b17] via-transparent to-transparent"
                    />
                    <span className="absolute left-4 top-4 rounded-full border border-gold/35 bg-void/65 px-3 py-1 font-mono text-[0.55rem] uppercase tracking-[0.18em] text-gold-bright backdrop-blur-sm">
                      {discovery.date}
                    </span>
                    <span className="absolute bottom-3 right-3 rounded-full bg-void/65 px-2.5 py-1 font-mono text-[0.48rem] uppercase tracking-[0.14em] text-white/60 backdrop-blur-sm">
                      {discovery.credit}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h4 className="font-display text-[1.6rem] font-medium leading-tight tracking-[-0.03em] text-starlight transition-colors group-hover:text-gold-bright">
                      {discovery.title}
                    </h4>
                    <p className="mt-3 text-[0.9rem] leading-relaxed text-mist">{discovery.text}</p>
                    <div className="mt-auto pt-5">
                      <a
                        href={discovery.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="source-link"
                      >
                        NASA — Webb
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Later discoveries as a dated ledger */}
          <ol className="mt-10 border-t border-white/[0.08]">
            {textDiscoveries.map((discovery, index) => (
              <Reveal key={discovery.id} delay={Math.min(index * 0.05, 0.18)}>
                <li className="grid gap-3 border-b border-white/[0.08] py-7 sm:grid-cols-12 sm:gap-6">
                  <div className="flex items-baseline gap-4 sm:col-span-3 sm:flex-col sm:gap-1.5">
                    <span className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-gold/80">
                      {discovery.date}
                    </span>
                    <span className="font-mono text-[0.52rem] uppercase tracking-[0.16em] text-mist/40">
                      Discovery {String(index + 3).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="sm:col-span-7">
                    <h4 className="font-display text-xl font-medium leading-tight tracking-[-0.025em] text-starlight">
                      {discovery.title}
                    </h4>
                    <p className="mt-2 text-[0.9rem] leading-relaxed text-mist">{discovery.text}</p>
                  </div>
                  <div className="sm:col-span-2 sm:text-right">
                    <a
                      href={discovery.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="source-link"
                    >
                      NASA — Webb
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>

          <div className="mt-8 flex justify-end">
            <a
              href={DEEP_SPACE_SOURCE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="source-link"
            >
              {DEEP_SPACE_SOURCE.label}
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
