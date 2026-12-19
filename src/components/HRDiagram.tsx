import { useEffect, useState } from 'react'
import { HR_STARS } from '../data/stars'
import type { HrStar } from '../data/stars'
import { subscribeFocus } from '../lib/focusEvents'

const X_MIN = 3.42
const X_MAX = 4.55
const Y_MIN = -4
const Y_MAX = 6

/** Hot stars on the left (reversed temperature axis), luminous stars at the top. */
function xPercent(tempK: number): number {
  return ((X_MAX - Math.log10(tempK)) / (X_MAX - X_MIN)) * 100
}

function yPercent(luminosity: number): number {
  return ((Y_MAX - Math.log10(luminosity)) / (Y_MAX - Y_MIN)) * 100
}

const TEMP_TICKS = [30000, 10000, 6000, 3000]
const LUM_TICKS: { log: number; label: string }[] = [
  { log: 6, label: '10⁶' },
  { log: 4, label: '10⁴' },
  { log: 2, label: '10²' },
  { log: 0, label: '1' },
  { log: -2, label: '10⁻²' },
  { log: -4, label: '10⁻⁴' },
]

const LABEL_SIDE: Record<string, 'left' | 'right'> = {
  rigel: 'right',
  'sirius-a': 'right',
  polaris: 'right',
  sun: 'right',
  betelgeuse: 'left',
  proxima: 'left',
}

function formatLuminosity(value: number): string {
  if (value >= 1) return `${Math.round(value).toLocaleString('en-US')} × Sun`
  return `${value.toLocaleString('en-US', { maximumFractionDigits: 4 })} × Sun`
}

export function HRDiagram() {
  const [selectedId, setSelectedId] = useState('sun')

  useEffect(
    () =>
      subscribeFocus((detail) => {
        if (detail.kind === 'star' && HR_STARS.some((star) => star.id === detail.id)) {
          setSelectedId(detail.id)
        }
      }),
    [],
  )

  const selected: HrStar = HR_STARS.find((star) => star.id === selectedId) ?? HR_STARS[0]

  return (
    <div
      id="hr-diagram"
      className="glass-deep scroll-mt-28 overflow-hidden rounded-[1.75rem] p-5 sm:p-8 lg:p-10"
    >
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-gold">
            Interactive · Hertzsprung–Russell diagram
          </p>
          <h3 className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.6rem)] font-medium leading-none tracking-[-0.035em] text-starlight">
            Every star has a <span className="serif-accent font-normal text-gold-bright">temperature</span>{' '}
            and a brightness.
          </h3>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-mist">
          Plot one against the other and stellar lives fall into neighbourhoods. Select any star to
          inspect its real measurements.
        </p>
      </div>

      <div className="mt-9 grid gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Chart */}
        <div className="lg:col-span-8">
          <div className="relative mt-2 pb-10 pl-11 pr-2 sm:pl-14">
            <p className="pointer-events-none absolute left-0 top-1/2 -translate-x-1/2 -rotate-90 whitespace-nowrap font-mono text-[0.55rem] uppercase tracking-[0.22em] text-mist/50">
              Luminosity
            </p>

            <div className="relative h-[380px] border-b border-l border-white/15 sm:h-[480px]">
              {/* Y tick labels */}
              {LUM_TICKS.map((tick) => {
                const y = ((Y_MAX - tick.log) / (Y_MAX - Y_MIN)) * 100
                return (
                  <span
                    key={`y-${tick.log}`}
                    className="pointer-events-none absolute right-full top-0 z-10 mr-2.5 -translate-y-1/2 font-mono text-[0.56rem] text-mist/55"
                    style={{ top: `${y}%` }}
                  >
                    {tick.label}
                  </span>
                )
              })}

              {/* X tick labels */}
              {TEMP_TICKS.map((temp) => {
                const x = xPercent(temp)
                return (
                  <span
                    key={`x-${temp}`}
                    className="pointer-events-none absolute left-0 top-full z-10 mt-2.5 -translate-x-1/2 whitespace-nowrap font-mono text-[0.56rem] text-mist/55"
                    style={{ left: `${x}%` }}
                  >
                    {temp.toLocaleString('en-US')} K
                  </span>
                )
              })}

              {/* Grid + regions */}
              <svg
                aria-hidden="true"
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                {LUM_TICKS.map((tick) => {
                  const y = ((Y_MAX - tick.log) / (Y_MAX - Y_MIN)) * 100
                  return (
                    <line
                      key={tick.log}
                      x1="0"
                      x2="100"
                      y1={y}
                      y2={y}
                      stroke="rgba(255,255,255,0.065)"
                      strokeWidth="1"
                      vectorEffect="non-scaling-stroke"
                    />
                  )
                })}
                {TEMP_TICKS.map((temp) => {
                  const x = xPercent(temp)
                  return (
                    <line
                      key={temp}
                      x1={x}
                      x2={x}
                      y1="0"
                      y2="100"
                      stroke="rgba(255,255,255,0.065)"
                      strokeWidth="1"
                      vectorEffect="non-scaling-stroke"
                    />
                  )
                })}

                {/* White dwarfs */}
                <ellipse cx="15" cy="74" rx="14" ry="11" fill="rgba(127,227,212,0.09)" />
                {/* Giants */}
                <ellipse cx="84" cy="33" rx="16" ry="14" fill="rgba(255,154,107,0.1)" />
                {/* Supergiants */}
                <ellipse cx="52" cy="11" rx="44" ry="15" fill="rgba(230,197,140,0.085)" />
                {/* Main sequence */}
                <path
                  d="M 2 4 C 22 14, 40 28, 54 46 C 66 59, 82 76, 100 97 L 93 99 C 77 82, 61 66, 46 52 C 32 38, 14 24, 0 14 Z"
                  fill="rgba(127,169,255,0.12)"
                />
              </svg>

              {/* Region labels */}
              <span className="pointer-events-none absolute left-[31%] top-[2.5%] font-mono text-[0.52rem] uppercase tracking-[0.2em] text-gold/70">
                Supergiants
              </span>
              <span className="pointer-events-none absolute left-[70%] top-[21%] font-mono text-[0.52rem] uppercase tracking-[0.2em] text-ember/70">
                Giants
              </span>
              <span className="pointer-events-none absolute left-[34%] top-[32%] -rotate-2 rounded-full border border-electric/25 bg-void/50 px-2 py-0.5 font-mono text-[0.52rem] uppercase tracking-[0.18em] text-electric/80 backdrop-blur-sm">
                Main sequence
              </span>
              <span className="pointer-events-none absolute left-[2%] top-[86%] font-mono text-[0.52rem] uppercase tracking-[0.18em] text-aurora/70">
                White dwarfs
              </span>

              {/* Stars */}
              {HR_STARS.map((star) => {
                const isSelected = star.id === selectedId
                const side = LABEL_SIDE[star.id] ?? 'right'
                return (
                  <button
                    key={star.id}
                    type="button"
                    onClick={() => setSelectedId(star.id)}
                    aria-label={`Select ${star.name}`}
                    aria-pressed={isSelected}
                    className="group absolute z-10 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
                    style={{
                      left: `${xPercent(star.tempK)}%`,
                      top: `${yPercent(star.luminosity)}%`,
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="block rounded-full transition-transform duration-300 group-hover:scale-125"
                      style={{
                        width: isSelected ? 15 : 11,
                        height: isSelected ? 15 : 11,
                        backgroundColor: star.color,
                        boxShadow: `0 0 12px ${star.color}, 0 0 3px ${star.color}`,
                        outline: isSelected ? '2px solid rgba(247,225,181,0.95)' : '2px solid transparent',
                        outlineOffset: 4,
                      }}
                    />
                    {star.label || isSelected ? (
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap font-mono text-[0.56rem] uppercase tracking-[0.1em] transition-colors ${
                          side === 'right' ? 'left-full ml-1.5' : 'right-full mr-1.5'
                        } ${isSelected ? 'text-gold-bright' : 'hidden text-mist/65 sm:inline'} ${
                          isSelected && !star.label ? 'sm:hidden' : ''
                        }`}
                      >
                        {star.name}
                      </span>
                    ) : null}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-1 flex flex-wrap items-center justify-between gap-2 font-mono text-[0.54rem] uppercase tracking-[0.18em] text-mist/45">
            <span>← Hotter</span>
            <span>Surface temperature</span>
            <span>Cooler →</span>
          </div>
          <p className="mt-3 text-[0.78rem] leading-relaxed text-mist/60">
            Positions use measured surface temperature and luminosity on logarithmic axes. Marker
            size is illustrative; faint red dwarfs sit far below and to the right.
          </p>
        </div>

        {/* Star detail */}
        <div className="lg:col-span-4">
          <div
            aria-live="polite"
            className="glass relative flex h-full flex-col overflow-hidden rounded-2xl p-6"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-60 blur-3xl transition-colors duration-700"
              style={{ background: `radial-gradient(circle, ${selected.color}, transparent 68%)` }}
            />

            <div className="relative flex items-center justify-between gap-3">
              <p className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-gold">
                Selected star
              </p>
              <span
                aria-hidden="true"
                className="h-6 w-6 rounded-full border border-white/20"
                style={{
                  background: `radial-gradient(circle at 35% 30%, #ffffff, ${selected.color} 45%, transparent 110%)`,
                  boxShadow: `0 0 22px ${selected.color}`,
                }}
              />
            </div>

            <h4 className="relative mt-4 font-display text-[2rem] font-medium leading-none tracking-[-0.035em] text-starlight">
              {selected.name}
            </h4>
            <p className="relative mt-2 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-gold/85">
              {selected.spectralType} · {selected.stage}
            </p>
            <p className="relative mt-4 text-[0.9rem] leading-relaxed text-mist">
              {selected.description}
            </p>

            <dl className="relative mt-6 grid gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08]">
              <div className="flex items-baseline justify-between gap-3 bg-[#070b17] px-4 py-3">
                <dt className="font-mono text-[0.54rem] uppercase tracking-[0.18em] text-mist/50">
                  Temperature
                </dt>
                <dd className="text-sm text-starlight">
                  {selected.tempK.toLocaleString('en-US')} K
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-3 bg-[#070b17] px-4 py-3">
                <dt className="font-mono text-[0.54rem] uppercase tracking-[0.18em] text-mist/50">
                  Luminosity
                </dt>
                <dd className="text-sm text-starlight">{formatLuminosity(selected.luminosity)}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3 bg-[#070b17] px-4 py-3">
                <dt className="font-mono text-[0.54rem] uppercase tracking-[0.18em] text-mist/50">
                  Mass
                </dt>
                <dd className="text-sm text-starlight">
                  {selected.mass.toLocaleString('en-US', { maximumFractionDigits: 2 })} × Sun
                </dd>
              </div>
            </dl>

            <div className="relative mt-auto flex flex-wrap gap-1.5 pt-5">
              {HR_STARS.map((star) => (
                <button
                  key={`chip-${star.id}`}
                  type="button"
                  onClick={() => setSelectedId(star.id)}
                  className={`rounded-full border px-2.5 py-1 text-[0.68rem] transition-colors ${
                    star.id === selectedId
                      ? 'border-gold/45 bg-gold/[0.1] text-gold-bright'
                      : 'border-white/10 text-mist/75 hover:border-white/25 hover:text-starlight'
                  }`}
                >
                  {star.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
