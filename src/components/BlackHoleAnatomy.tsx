import { useEffect, useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { BLACK_HOLE_PARTS } from '../data/blackholes'
import { subscribeFocus } from '../lib/focusEvents'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

export function BlackHoleAnatomy() {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const reduce = useReducedMotion()
  const [activeId, setActiveId] = useState('event-horizon')

  useEffect(
    () =>
      subscribeFocus((detail) => {
        if (detail.kind === 'blackhole' && BLACK_HOLE_PARTS.some((part) => part.id === detail.id)) {
          setActiveId(detail.id)
        }
      }),
    [],
  )

  const active = BLACK_HOLE_PARTS.find((part) => part.id === activeId) ?? BLACK_HOLE_PARTS[0]

  return (
    <div id="black-hole-anatomy" className="glass-deep scroll-mt-28 overflow-hidden rounded-[1.75rem] p-5 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Diagram */}
        <div className="lg:col-span-7">
          <div className="relative mx-auto aspect-square w-full max-w-[580px] overflow-hidden rounded-2xl border border-white/[0.07] bg-[radial-gradient(circle_at_50%_46%,#0d1326_0%,#05070f_64%,#030408_100%)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                backgroundImage:
                  'radial-gradient(1px 1px at 12% 18%, rgba(255,255,255,0.65), transparent), radial-gradient(1px 1px at 84% 12%, rgba(210,225,255,0.6), transparent), radial-gradient(1.5px 1.5px at 92% 76%, rgba(255,235,200,0.6), transparent), radial-gradient(1px 1px at 8% 82%, rgba(255,255,255,0.5), transparent), radial-gradient(1px 1px at 26% 92%, rgba(190,214,255,0.55), transparent), radial-gradient(1.2px 1.2px at 72% 94%, rgba(255,255,255,0.45), transparent), radial-gradient(1px 1px at 44% 6%, rgba(255,255,255,0.5), transparent)',
              }}
            />

            <svg
              viewBox="0 0 600 600"
              className="relative h-full w-full"
              role="img"
              aria-label="Anatomy of a black hole: twin blue jets, a glowing orange accretion disk and photon ring wrapped around a dark event horizon"
            >
              <defs>
                <radialGradient id={`${uid}-halo`} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ff9a4d" stopOpacity="0.32" />
                  <stop offset="48%" stopColor="#ff7a2a" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#ff7a2a" stopOpacity="0" />
                </radialGradient>
                <linearGradient id={`${uid}-jet`} x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#cfe2ff" stopOpacity="0.85" />
                  <stop offset="35%" stopColor="#7fa9ff" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#7fa9ff" stopOpacity="0" />
                </linearGradient>
                <linearGradient id={`${uid}-disk`} x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#7a2d07" stopOpacity="0.55" />
                  <stop offset="18%" stopColor="#ff8b33" stopOpacity="0.95" />
                  <stop offset="42%" stopColor="#ffe6b0" />
                  <stop offset="60%" stopColor="#ff9e45" />
                  <stop offset="82%" stopColor="#e8641c" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#7a2d07" stopOpacity="0.5" />
                </linearGradient>
                <linearGradient id={`${uid}-ring`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#fff3d6" />
                  <stop offset="45%" stopColor="#ffc575" />
                  <stop offset="100%" stopColor="#ff8a3a" />
                </linearGradient>
                <radialGradient id={`${uid}-shadow`} cx="42%" cy="38%" r="68%">
                  <stop offset="0%" stopColor="#0a0c14" />
                  <stop offset="70%" stopColor="#020308" />
                  <stop offset="100%" stopColor="#000000" />
                </radialGradient>
                <filter id={`${uid}-blur`} x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="12" />
                </filter>
                <filter id={`${uid}-blur-sm`} x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="4" />
                </filter>
                <clipPath id={`${uid}-front`}>
                  <rect x="0" y="300" width="600" height="320" />
                </clipPath>
              </defs>

              {/* Ambient halo */}
              <ellipse cx="300" cy="300" rx="286" ry="230" fill={`url(#${uid}-halo)`} />

              {/* Relativistic jets */}
              <g filter={`url(#${uid}-blur)`}>
                <path
                  d="M270 300 C 279 210 286 118 287 22 L 313 22 C 314 118 321 210 330 300 Z"
                  fill={`url(#${uid}-jet)`}
                  opacity="0.72"
                />
                <path
                  d="M282 300 C 288 388 292 470 293 578 L 307 578 C 308 470 312 388 318 300 Z"
                  fill={`url(#${uid}-jet)`}
                  opacity="0.32"
                />
              </g>
              <path
                d="M293 296 C 297 210 300 130 300 44"
                fill="none"
                stroke="#cfe2ff"
                strokeOpacity="0.55"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M300 492 C 300 522 300 546 300 566"
                fill="none"
                stroke="#9dc0ff"
                strokeOpacity="0.3"
                strokeWidth="1.6"
                strokeLinecap="round"
              />

              {/* Accretion disk — far side, shadow, near side */}
              <g transform="rotate(-18 300 300)">
                <ellipse
                  cx="300"
                  cy="300"
                  rx="250"
                  ry="80"
                  fill={`url(#${uid}-disk)`}
                  opacity="0.55"
                  filter={`url(#${uid}-blur)`}
                />
                <ellipse cx="300" cy="300" rx="238" ry="70" fill={`url(#${uid}-disk)`} opacity="0.92" />
                <ellipse
                  cx="300"
                  cy="300"
                  rx="196"
                  ry="56"
                  fill="none"
                  stroke="#ffdca6"
                  strokeOpacity="0.35"
                  strokeWidth="1.2"
                />
                <ellipse
                  cx="300"
                  cy="300"
                  rx="164"
                  ry="45"
                  fill="none"
                  stroke="#5a1f05"
                  strokeOpacity="0.55"
                  strokeWidth="5"
                />

                {/* Shadow */}
                <circle cx="300" cy="300" r="88" fill={`url(#${uid}-shadow)`} />
                <circle cx="300" cy="300" r="88" fill="none" stroke="#000000" strokeWidth="2" />

                {/* Lensed arc of far-side disk bending over the shadow */}
                <path
                  d="M 226 286 A 78 78 0 0 1 374 286"
                  fill="none"
                  stroke="#ffd9a0"
                  strokeOpacity="0.55"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  filter={`url(#${uid}-blur-sm)`}
                />

                {/* Near side of the disk crossing in front */}
                <g clipPath={`url(#${uid}-front)`}>
                  <ellipse
                    cx="300"
                    cy="300"
                    rx="250"
                    ry="80"
                    fill={`url(#${uid}-disk)`}
                    opacity="0.5"
                    filter={`url(#${uid}-blur)`}
                  />
                  <ellipse cx="300" cy="300" rx="238" ry="70" fill={`url(#${uid}-disk)`} />
                  <ellipse cx="300" cy="300" rx="196" ry="56" fill="none" stroke="#fff0d2" strokeOpacity="0.4" strokeWidth="1.2" />
                  <ellipse cx="300" cy="300" rx="164" ry="45" fill="none" stroke="#6b2607" strokeOpacity="0.5" strokeWidth="4" />
                  <ellipse cx="300" cy="300" rx="120" ry="34" fill="#fff2d8" opacity="0.35" filter={`url(#${uid}-blur-sm)`} />
                </g>

                {/* Photon ring */}
                <circle
                  cx="300"
                  cy="300"
                  r="96"
                  fill="none"
                  stroke={`url(#${uid}-ring)`}
                  strokeWidth="9"
                  opacity="0.35"
                  filter={`url(#${uid}-blur-sm)`}
                />
                <circle cx="300" cy="300" r="95" fill="none" stroke={`url(#${uid}-ring)`} strokeWidth="2.4" />
                <circle cx="300" cy="300" r="99.5" fill="none" stroke="#ffd9a0" strokeOpacity="0.2" strokeWidth="1" />
              </g>
            </svg>

            {/* Hotspots */}
            {BLACK_HOLE_PARTS.map((part) => {
              const isActive = part.id === activeId
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => setActiveId(part.id)}
                  aria-label={`Hotspot ${part.index}: ${part.name}`}
                  aria-pressed={isActive}
                  className={`absolute z-10 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border font-mono text-[0.58rem] transition-all duration-300 sm:h-9 sm:w-9 sm:text-[0.62rem] ${
                    isActive
                      ? 'scale-110 border-gold bg-gold text-void shadow-[0_0_26px_rgba(230,197,140,0.85)]'
                      : 'border-gold/55 bg-void/75 text-gold-bright backdrop-blur-sm hover:scale-110 hover:border-gold hover:bg-gold/20'
                  }`}
                  style={{ left: `${part.x}%`, top: `${part.y}%` }}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute -inset-1.5 animate-ping rounded-full border border-gold/60 motion-reduce:hidden"
                    />
                  )}
                  {part.index}
                </button>
              )
            })}

            <p className="pointer-events-none absolute bottom-3 left-3.5 font-mono text-[0.5rem] uppercase tracking-[0.18em] text-mist/45">
              Schematic · not to scale
            </p>
          </div>
        </div>

        {/* Explanation */}
        <div className="lg:col-span-5">
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-gold">
            Anatomy · Interactive diagram
          </p>
          <h3 className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.6rem)] font-medium leading-[1.02] tracking-[-0.035em] text-starlight">
            Five features of a <span className="serif-accent font-normal text-gold-bright">black hole.</span>
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-mist">
            Select a numbered marker on the diagram — or a layer below — to see what happens as you
            fall inward in a non-rotating black hole.
          </p>

          <div className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.028] p-5 sm:p-6" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/40 bg-gold/10 font-mono text-[0.62rem] text-gold-bright">
                    {active.index}
                  </span>
                  <div>
                    <p className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-gold/80">
                      {active.kicker}
                    </p>
                    <h4 className="font-display text-xl font-medium tracking-[-0.02em] text-starlight">
                      {active.name}
                    </h4>
                  </div>
                </div>
                <p className="mt-4 text-[0.9rem] leading-relaxed text-mist">{active.description}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-5 grid gap-1.5" role="group" aria-label="Black hole layers">
            {BLACK_HOLE_PARTS.map((part) => {
              const isActive = part.id === activeId
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => setActiveId(part.id)}
                  aria-pressed={isActive}
                  className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-all duration-300 ${
                    isActive
                      ? 'border-gold/45 bg-gold/[0.09] text-starlight'
                      : 'border-transparent text-mist hover:border-white/10 hover:bg-white/[0.03] hover:text-starlight'
                  }`}
                >
                  <span
                    className={`font-mono text-[0.56rem] tracking-[0.1em] ${
                      isActive ? 'text-gold' : 'text-mist/45'
                    }`}
                  >
                    {part.index}
                  </span>
                  {part.name}
                  <span
                    aria-hidden="true"
                    className={`ml-auto h-1.5 w-1.5 rounded-full transition-colors ${
                      isActive ? 'bg-gold' : 'bg-white/10'
                    }`}
                  />
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
