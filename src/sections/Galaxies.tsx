import { useState } from 'react'
import type { KeyboardEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Check, Sparkles } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import {
  FAMOUS_GALAXIES,
  GALAXY_SECTION_SOURCE,
  GALAXY_TYPES,
  MILKY_WAY_FACTS,
} from '../data/galaxies'
import type { GalaxyType } from '../data/galaxies'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

function seeded(index: number, salt = 0): number {
  const x = Math.sin(index * 127.1 + salt * 311.7 + 74.7) * 43758.5453
  return x - Math.floor(x)
}

function spiralPath(startDeg: number, turns: number, rMax: number, steps = 64): string {
  const parts: string[] = []
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const radius = rMax * Math.pow(t, 0.84)
    const angle = ((startDeg + turns * 360 * t) * Math.PI) / 180
    const x = 120 + Math.cos(angle) * radius
    const y = 120 + Math.sin(angle) * radius
    parts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`)
  }
  return parts.join(' ')
}

/** Hand-built SVG schematics for each morphological type. */
function GalaxyTypeGlyph({ type }: { type: GalaxyType['id'] }) {
  if (type === 'spiral') {
    const armOne = spiralPath(18, 1.42, 98)
    const armTwo = spiralPath(198, 1.42, 98)
    const stars = Array.from({ length: 46 }, (_, i) => {
      const arm = i % 2
      const t = seeded(i, 1)
      const radius = 18 + t * 92
      const angle = ((18 + arm * 180 + (t * 1.42 + seeded(i, 2) * 0.1) * 360) * Math.PI) / 180
      return {
        x: 120 + Math.cos(angle) * radius + (seeded(i, 3) - 0.5) * 10,
        y: 120 + Math.sin(angle) * radius + (seeded(i, 4) - 0.5) * 10,
        r: 0.6 + seeded(i, 5) * 1.2,
        blue: seeded(i, 6) > 0.45,
      }
    })
    return (
      <svg viewBox="0 0 240 240" className="h-full w-full" role="img" aria-label="Schematic of a spiral galaxy with winding arms and a glowing core">
        <defs>
          <radialGradient id="sp-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7fa9ff" stopOpacity="0.32" />
            <stop offset="55%" stopColor="#5578d8" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#04050a" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="sp-core" cx="40%" cy="38%" r="65%">
            <stop offset="0%" stopColor="#fff8e6" />
            <stop offset="45%" stopColor="#f3d39a" />
            <stop offset="100%" stopColor="#c78d4d" stopOpacity="0.65" />
          </radialGradient>
          <linearGradient id="sp-arm" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f3dfb8" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#8fb5ff" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#6c8ff0" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <circle cx="120" cy="120" r="112" fill="url(#sp-halo)" />
        {[armOne, armTwo].map((d, i) => (
          <g key={i}>
            <path d={d} fill="none" stroke="#7fa9ff" strokeOpacity="0.2" strokeWidth="13" strokeLinecap="round" />
            <path d={d} fill="none" stroke="url(#sp-arm)" strokeWidth="3.2" strokeLinecap="round" />
          </g>
        ))}
        {stars.map((star, i) => (
          <circle
            key={i}
            cx={star.x}
            cy={star.y}
            r={star.r}
            fill={star.blue ? '#a9c8ff' : '#ffe8bd'}
            opacity={0.55 + seeded(i, 7) * 0.45}
          />
        ))}
        <ellipse cx="120" cy="120" rx="22" ry="14" fill="url(#sp-core)" transform="rotate(-28 120 120)" />
        <ellipse cx="120" cy="120" rx="30" ry="20" fill="#f5d9a8" opacity="0.16" transform="rotate(-28 120 120)" />
      </svg>
    )
  }

  if (type === 'elliptical') {
    const stars = Array.from({ length: 54 }, (_, i) => {
      const angle = seeded(i, 1) * Math.PI * 2
      const radius = Math.sqrt(seeded(i, 2)) * 96
      return {
        x: 120 + Math.cos(angle) * radius,
        y: 120 + Math.sin(angle) * radius * 0.66,
        r: 0.5 + seeded(i, 3) * 1.3,
        warm: seeded(i, 4) > 0.35,
      }
    })
    return (
      <svg viewBox="0 0 240 240" className="h-full w-full" role="img" aria-label="Schematic of an elliptical galaxy: a smooth, golden ellipsoid of old stars">
        <defs>
          <radialGradient id="el-body" cx="46%" cy="42%" r="58%">
            <stop offset="0%" stopColor="#fff4d9" />
            <stop offset="28%" stopColor="#f0cf9a" stopOpacity="0.92" />
            <stop offset="62%" stopColor="#c98e5c" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#6b3c2a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g transform="rotate(-26 120 120)">
          <ellipse cx="120" cy="120" rx="108" ry="70" fill="url(#el-body)" />
          <ellipse cx="120" cy="120" rx="86" ry="52" fill="none" stroke="#ffe4b5" strokeOpacity="0.16" strokeWidth="1" />
          <ellipse cx="120" cy="120" rx="58" ry="34" fill="#fff0d2" opacity="0.16" />
          <ellipse cx="120" cy="120" rx="24" ry="16" fill="#fffaf0" opacity="0.72" />
        </g>
        {stars.map((star, i) => (
          <circle key={i} cx={star.x} cy={star.y} r={star.r} fill={star.warm ? '#ffe0ad' : '#dbe8ff'} opacity={0.65} />
        ))}
      </svg>
    )
  }

  if (type === 'lenticular') {
    const stars = Array.from({ length: 30 }, (_, i) => ({
      x: 16 + seeded(i, 1) * 208,
      y: 120 + (seeded(i, 2) - 0.5) * 46,
      r: 0.5 + seeded(i, 3) * 1.1,
    }))
    return (
      <svg viewBox="0 0 240 240" className="h-full w-full" role="img" aria-label="Schematic of a lenticular galaxy seen edge-on: a bright bulge with a thin disk and no spiral arms">
        <defs>
          <radialGradient id="le-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#9cc2ff" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#04050a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="le-disk" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#9db9ff" stopOpacity="0" />
            <stop offset="30%" stopColor="#d8e5ff" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#fff3dc" stopOpacity="0.9" />
            <stop offset="70%" stopColor="#d8e5ff" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#9db9ff" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="le-bulge" cx="44%" cy="40%" r="64%">
            <stop offset="0%" stopColor="#fffaf0" />
            <stop offset="50%" stopColor="#ffe0ae" />
            <stop offset="100%" stopColor="#d0914f" stopOpacity="0.3" />
          </radialGradient>
        </defs>
        <circle cx="120" cy="120" r="108" fill="url(#le-glow)" />
        <g transform="rotate(-16 120 120)">
          <ellipse cx="120" cy="120" rx="112" ry="17" fill="url(#le-disk)" />
          <ellipse cx="120" cy="120" rx="96" ry="5" fill="#0a0f1e" opacity="0.62" />
          <ellipse cx="120" cy="120" rx="46" ry="40" fill="url(#le-bulge)" opacity="0.94" />
          <ellipse cx="120" cy="120" rx="18" ry="15" fill="#fffbf2" opacity="0.72" />
        </g>
        {stars.map((star, i) => (
          <circle key={i} cx={star.x} cy={star.y} r={star.r} fill="#e7eeff" opacity={0.6} />
        ))}
      </svg>
    )
  }

  const stars = Array.from({ length: 64 }, (_, i) => ({
    x: 28 + seeded(i, 1) * 184,
    y: 34 + seeded(i, 2) * 172,
    r: 0.5 + seeded(i, 3) * 1.5,
    blue: seeded(i, 4) > 0.3,
  }))
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full" role="img" aria-label="Schematic of an irregular galaxy: lopsided glowing clumps and scattered young blue stars">
      <defs>
        <radialGradient id="ir-a" cx="40%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#d7e6ff" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#6f9bff" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#04050a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ir-b" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#ffe6c2" stopOpacity="0.75" />
          <stop offset="55%" stopColor="#e29a7a" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#04050a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="96" cy="108" rx="82" ry="52" fill="url(#ir-a)" transform="rotate(-28 96 108)" />
      <ellipse cx="150" cy="144" rx="62" ry="42" fill="url(#ir-b)" transform="rotate(22 150 144)" />
      <ellipse cx="118" cy="126" rx="34" ry="20" fill="#fff2dc" opacity="0.15" transform="rotate(12 118 126)" />
      <path d="M52 150 Q96 176 152 150" fill="none" stroke="#9cc0ff" strokeOpacity="0.35" strokeWidth="2.5" strokeLinecap="round" />
      {stars.map((star, i) => (
        <circle
          key={i}
          cx={star.x}
          cy={star.y}
          r={star.r}
          fill={star.blue ? '#a9c9ff' : '#ffe2b5'}
          opacity={0.5 + seeded(i, 5) * 0.5}
        />
      ))}
      <circle cx="84" cy="94" r="2.4" fill="#ffffff" opacity="0.9" />
      <circle cx="160" cy="138" r="2" fill="#ffe3bd" opacity="0.85" />
    </svg>
  )
}

/** Top-down schematic of the Milky Way with the Sun's orbit marked. */
function MilkyWayDiagram() {
  const arms = [
    spiralPath(12, 1.28, 226),
    spiralPath(102, 1.28, 226),
    spiralPath(192, 1.28, 226),
    spiralPath(282, 1.28, 226),
  ]
  const arcStars = Array.from({ length: 90 }, (_, i) => {
    const arm = i % 4
    const t = seeded(i, 1)
    const radius = 26 + t * 214
    const angle = ((12 + arm * 90 + (t * 1.28) * 360 + (seeded(i, 2) - 0.5) * 16) * Math.PI) / 180
    return {
      x: 260 + Math.cos(angle) * radius,
      y: 260 + Math.sin(angle) * radius,
      r: 0.6 + seeded(i, 3) * 1.5,
      kind: seeded(i, 4),
      opacity: 0.35 + seeded(i, 5) * 0.6,
    }
  })

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[540px]">
      <svg
        viewBox="0 0 520 520"
        className="h-full w-full"
        role="img"
        aria-label="Top-down schematic of the Milky Way: a barred spiral with four arms, the Sun marked about 26,000 light-years from the centre, where Sagittarius A* lies"
      >
        <defs>
          <radialGradient id="mw-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7fa9ff" stopOpacity="0.24" />
            <stop offset="55%" stopColor="#4566c4" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#04050a" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="mw-core" cx="42%" cy="40%" r="66%">
            <stop offset="0%" stopColor="#fffaf0" />
            <stop offset="40%" stopColor="#f4d7a1" />
            <stop offset="100%" stopColor="#c28448" stopOpacity="0.25" />
          </radialGradient>
          <linearGradient id="mw-arm" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f4e0bb" stopOpacity="0.8" />
            <stop offset="45%" stopColor="#93b9ff" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#6e8fe8" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        <circle cx="260" cy="260" r="256" fill="url(#mw-halo)" />
        {[110, 172, 236].map((radius) => (
          <circle
            key={radius}
            cx="260"
            cy="260"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.07)"
            strokeDasharray="3 7"
          />
        ))}

        {arms.map((d, i) => (
          <g key={i}>
            <path d={d} fill="none" stroke="#7fa9ff" strokeOpacity="0.16" strokeWidth="22" strokeLinecap="round" />
            <path d={d} fill="none" stroke="url(#mw-arm)" strokeWidth="5" strokeLinecap="round" />
          </g>
        ))}

        {arcStars.map((star, i) => (
          <circle
            key={i}
            cx={star.x}
            cy={star.y}
            r={star.r}
            fill={star.kind > 0.82 ? '#ffd7b0' : star.kind > 0.4 ? '#cfe0ff' : '#ffeec9'}
            opacity={star.opacity}
          />
        ))}

        {/* Central bar */}
        <g transform="rotate(-32 260 260)">
          <rect x="190" y="244" width="140" height="32" rx="16" fill="url(#mw-core)" opacity="0.92" />
          <ellipse cx="260" cy="260" rx="58" ry="44" fill="url(#mw-core)" opacity="0.75" />
          <ellipse cx="260" cy="260" rx="24" ry="17" fill="#fffbf3" opacity="0.85" />
        </g>

        {/* Sun's orbital circle */}
        <circle
          cx="260"
          cy="260"
          r="120"
          fill="none"
          stroke="rgba(230,197,140,0.42)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        {/* Line from centre to Sun */}
        <line x1="260" y1="260" x2="359" y2="191" stroke="rgba(230,197,140,0.55)" strokeWidth="1" strokeDasharray="2 4" />
      </svg>

      {/* Centre label */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 translate-y-3 sm:translate-y-4">
        <span className="rounded-full border border-gold/30 bg-void/75 px-2 py-0.5 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-gold-bright backdrop-blur-sm sm:px-2.5 sm:text-[0.55rem]">
          Sgr A* · 4.3M M☉
        </span>
      </div>

      {/* Sun marker */}
      <div
        className="absolute"
        style={{ left: '69.04%', top: '36.73%', transform: 'translate(-50%, -50%)' }}
      >
        <span className="relative flex h-3.5 w-3.5 items-center justify-center">
          <span className="absolute h-full w-full animate-ping rounded-full bg-gold/60 motion-reduce:hidden" />
          <span className="relative h-2.5 w-2.5 rounded-full bg-gold-bright shadow-[0_0_14px_rgba(247,225,181,1)] ring-2 ring-void" />
        </span>
        <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-gold/35 bg-void/85 px-2.5 py-1 font-mono text-[0.52rem] uppercase tracking-[0.14em] text-gold-bright backdrop-blur-sm sm:text-[0.58rem]">
          The Sun · 26,000 ly
        </span>
      </div>

      <p className="absolute right-2 top-2 font-mono text-[0.52rem] uppercase tracking-[0.18em] text-mist/45">
        Schematic · face-on
      </p>
    </div>
  )
}

function FamousGalaxyCard({ index, galaxy }: { index: number; galaxy: (typeof FAMOUS_GALAXIES)[number] }) {
  return (
    <article
      id={`galaxy-${galaxy.id}`}
      className="group relative flex h-full scroll-mt-28 flex-col overflow-hidden rounded-[1.5rem] border border-white/[0.085] bg-[#070b17] transition-colors duration-500 hover:border-gold/25"
    >
      <div className="relative h-56 overflow-hidden sm:h-60">
        {galaxy.image ? (
          <>
            <img
              src={galaxy.image}
              alt={galaxy.imageAlt ?? galaxy.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#070b17] via-transparent to-transparent"
            />
            {galaxy.imageCredit ? (
              <span className="absolute bottom-2.5 right-3 rounded-full bg-void/70 px-2.5 py-1 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-white/65 backdrop-blur-sm">
                {galaxy.imageCredit}
              </span>
            ) : null}
          </>
        ) : (
          <div className="relative h-full w-full overflow-hidden bg-[radial-gradient(circle_at_55%_42%,rgba(127,169,255,0.2),transparent_58%),linear-gradient(150deg,#0b1224,#060913)]">
            <div className="hairline-grid absolute inset-0 opacity-60" />
            <div className="absolute inset-0 flex items-center justify-center p-4 opacity-90 transition-transform duration-[1.6s] group-hover:scale-105">
              <div className="h-48 w-48">
                <GalaxyTypeGlyph type="spiral" />
              </div>
            </div>
            <span className="absolute bottom-2.5 right-3 rounded-full bg-void/70 px-2.5 py-1 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-white/65">
              Schematic · M33
            </span>
          </div>
        )}
        <span className="absolute left-4 top-4 flex h-7 min-w-7 items-center justify-center rounded-full border border-white/15 bg-void/65 px-2 font-mono text-[0.58rem] tracking-[0.12em] text-gold-bright backdrop-blur-md">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h3 className="font-display text-[1.5rem] font-medium leading-tight tracking-[-0.03em] text-starlight transition-colors group-hover:text-gold-bright">
            {galaxy.name}
          </h3>
          <span className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-gold/80">
            {galaxy.alias}
          </span>
        </div>

        <dl className="mt-4 grid grid-cols-2 gap-3 border-y border-white/[0.07] py-3.5 text-xs">
          <div>
            <dt className="font-mono text-[0.52rem] uppercase tracking-[0.18em] text-mist/45">Type</dt>
            <dd className="mt-1 text-starlight/90">{galaxy.type}</dd>
          </div>
          <div>
            <dt className="font-mono text-[0.52rem] uppercase tracking-[0.18em] text-mist/45">
              Distance
            </dt>
            <dd className="mt-1 text-starlight/90">{galaxy.distance}</dd>
          </div>
        </dl>

        <p className="mt-4 text-[0.88rem] leading-relaxed text-mist">{galaxy.description}</p>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
          <p className="text-[0.8rem] leading-relaxed text-starlight/85">{galaxy.fact}</p>
        </div>

        <p className="mt-auto pt-4 font-mono text-[0.54rem] uppercase tracking-[0.18em] text-mist/45">
          Constellation · {galaxy.constellation}
        </p>
      </div>
    </article>
  )
}

export function Galaxies() {
  const [activeTypeId, setActiveTypeId] = useState<GalaxyType['id']>('spiral')
  const reduce = useReducedMotion()
  const activeType = GALAXY_TYPES.find((type) => type.id === activeTypeId) ?? GALAXY_TYPES[0]

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = -1
    if (event.key === 'ArrowRight') next = (index + 1) % GALAXY_TYPES.length
    else if (event.key === 'ArrowLeft') next = (index - 1 + GALAXY_TYPES.length) % GALAXY_TYPES.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = GALAXY_TYPES.length - 1
    if (next === -1) return
    event.preventDefault()
    const nextType = GALAXY_TYPES[next]
    setActiveTypeId(nextType.id)
    document.getElementById(`galaxy-tab-${nextType.id}`)?.focus()
  }

  return (
    <section id="galaxies" aria-labelledby="galaxies-title" className="chapter chapter-rule">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-40 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(127,169,255,0.11),transparent_64%)] blur-2xl"
      />

      <div className="shell relative">
        <SectionHeading
          index="03"
          eyebrow="Galaxies"
          title={
            <span id="galaxies-title">
              Islands of stars,
              <br />
              <span className="serif-accent font-normal text-gold-bright">adrift in time.</span>
            </span>
          }
          description="A galaxy is a gravitationally bound city of stars, gas, dust and dark matter. Their shapes record their histories — and the Milky Way is only one of many."
        />

        {/* Galaxy types */}
        <div id="galaxy-types" className="mt-14 scroll-mt-28">
          <Reveal>
            <div className="glass-deep overflow-hidden rounded-[1.75rem]">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.07] px-5 py-5 sm:px-8">
                <div>
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.24em] text-gold">
                    The Hubble sequence
                  </p>
                  <p className="mt-1 text-sm text-mist">Four family portraits — choose a type to compare.</p>
                </div>
                <div
                  role="tablist"
                  aria-label="Galaxy types"
                  className="flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-void/50 p-1 sm:rounded-full"
                >
                  {GALAXY_TYPES.map((type, index) => {
                    const active = type.id === activeTypeId
                    return (
                      <button
                        key={type.id}
                        id={`galaxy-tab-${type.id}`}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-controls={`galaxy-panel-${type.id}`}
                        tabIndex={active ? 0 : -1}
                        onClick={() => setActiveTypeId(type.id)}
                        onKeyDown={(event) => onTabKeyDown(event, index)}
                        className={`relative rounded-full px-4 py-2 text-xs transition-colors duration-300 ${
                          active ? 'text-void' : 'text-mist hover:text-starlight'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="galaxy-type-pill"
                            className="absolute inset-0 rounded-full bg-gold"
                            transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                          />
                        )}
                        <span className="relative font-medium">{type.name}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10">
                <div className="lg:col-span-5">
                  <div className="relative mx-auto aspect-square w-full max-w-[360px] overflow-hidden rounded-2xl border border-white/[0.07] bg-[radial-gradient(circle_at_50%_45%,#0d1730,#05070f_72%)] p-4">
                    <div className="hairline-grid absolute inset-0 opacity-40" />
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={activeType.id}
                        initial={reduce ? false : { opacity: 0, scale: 0.94, rotate: -4 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        exit={reduce ? undefined : { opacity: 0, scale: 0.96, rotate: 3 }}
                        transition={{ duration: 0.45, ease: EASE }}
                        className="relative h-full w-full"
                      >
                        <GalaxyTypeGlyph type={activeType.id} />
                      </motion.div>
                    </AnimatePresence>
                    <span className="absolute bottom-3 left-3 rounded-full border border-white/10 bg-void/70 px-2.5 py-1 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-mist/60">
                      Schematic · {activeType.name.toLowerCase()}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeType.id}
                      id={`galaxy-panel-${activeType.id}`}
                      role="tabpanel"
                      aria-labelledby={`galaxy-tab-${activeType.id}`}
                      initial={reduce ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.32, ease: EASE }}
                    >
                      <p className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-gold">
                        {activeType.kicker}
                      </p>
                      <h3 className="mt-2 font-display text-[clamp(2rem,4vw,2.8rem)] font-medium leading-none tracking-[-0.035em] text-starlight">
                        {activeType.name} galaxies
                      </h3>
                      <p className="mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-mist">
                        {activeType.description}
                      </p>

                      <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                        {activeType.traits.map((trait) => (
                          <li key={trait} className="flex items-start gap-2.5 text-[0.86rem] text-starlight/88">
                            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-gold/35 bg-gold/10 text-gold">
                              <Check className="h-2.5 w-2.5" aria-hidden="true" />
                            </span>
                            {trait}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-white/[0.08] pt-4">
                        <span className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-mist/50">
                          Examples in the sky
                        </span>
                        <span className="text-sm text-gold-bright">{activeType.examples}</span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Milky Way */}
        <div id="milky-way" className="mt-24 scroll-mt-28 lg:mt-32">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <Reveal className="lg:col-span-6">
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-gold">
                Home address · The Milky Way
              </p>
              <h3 className="mt-3 font-display text-[clamp(2.2rem,4.4vw,3.4rem)] font-medium leading-[0.98] tracking-[-0.04em] text-starlight">
                A barred spiral,
                <br />
                <span className="serif-accent font-normal text-gold-bright">seen from inside.</span>
              </h3>
              <p className="mt-5 max-w-xl text-[0.96rem] leading-relaxed text-mist">
                We cannot photograph our own galaxy from above, so this map is built from stellar
                surveys, radio observations of cold hydrogen and the orbits of stars around
                Sagittarius A*. The Sun sits on a quiet stretch of the Orion Arm, roughly 26,000
                light-years from the centre.
              </p>

              <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.07] sm:grid-cols-2">
                {MILKY_WAY_FACTS.map((fact) => (
                  <div key={fact.label} className="bg-[#070b17] p-5">
                    <dt className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-mist/50">
                      {fact.label}
                    </dt>
                    <dd className="mt-1.5 font-display text-lg font-medium tracking-[-0.02em] text-starlight">
                      {fact.value}
                    </dd>
                    <dd className="mt-1.5 text-[0.78rem] leading-relaxed text-mist/70">{fact.note}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="glass relative overflow-hidden rounded-[1.75rem] p-4 sm:p-7">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(127,169,255,0.08),transparent_60%)]"
                />
                <div className="relative">
                  <MilkyWayDiagram />
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Famous galaxies */}
        <div className="mt-24 lg:mt-32">
          <Reveal>
            <div className="flex flex-col gap-5 border-b border-white/[0.08] pb-7 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-gold">
                  Field gallery
                </p>
                <h3 className="mt-3 font-display text-[clamp(2rem,4vw,3rem)] font-medium leading-none tracking-[-0.035em] text-starlight">
                  Six galaxies worth <span className="serif-accent font-normal text-gold-bright">knowing.</span>
                </h3>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-mist">
                From our nearest large neighbour to a pair of galaxies caught mid-collision — all
                imaged by Hubble, Spitzer or the Event Horizon Telescope.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {FAMOUS_GALAXIES.map((galaxy, index) => (
              <Reveal key={galaxy.id} delay={(index % 3) * 0.07} className="h-full">
                <FamousGalaxyCard index={index} galaxy={galaxy} />
              </Reveal>
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <a
              href={GALAXY_SECTION_SOURCE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="source-link"
            >
              {GALAXY_SECTION_SOURCE.label}
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
