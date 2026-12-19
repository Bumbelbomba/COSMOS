import { useId, useMemo, useState } from 'react'
import type { CSSProperties } from 'react'
import {
  AU_KM,
  BLACK_HOLE_PRESETS,
  KM_PER_SOLAR_MASS,
  SUN_RADIUS_KM,
} from '../data/blackholes'

const MAX_LOG = 10.3
const SPEED_OF_LIGHT_KM_S = 299_792.458

export function formatHorizonMass(mass: number): string {
  if (mass < 1e3) return `${mass.toFixed(mass < 10 ? 2 : 1)} M☉`
  if (mass < 1e6) return `${(mass / 1e3).toFixed(1)} thousand M☉`
  if (mass < 1e9) return `${(mass / 1e6).toFixed(2)} million M☉`
  return `${(mass / 1e9).toFixed(2)} billion M☉`
}

export function formatHorizonKm(km: number): string {
  if (km < 1e4) return `${km.toFixed(2)} km`
  if (km < 1e6) return `${Math.round(km).toLocaleString('en-US')} km`
  if (km < 1e9) return `${(km / 1e6).toFixed(2)} million km`
  return `${(km / 1e9).toFixed(2)} billion km`
}

export function formatHorizonLightTime(km: number): string {
  const seconds = km / SPEED_OF_LIGHT_KM_S
  if (seconds < 0.001) return `${(seconds * 1e6).toFixed(2)} microseconds`
  if (seconds < 1) return `${(seconds * 1000).toFixed(2)} milliseconds`
  if (seconds < 120) return `${seconds.toFixed(1)} seconds`
  if (seconds < 7200) return `${(seconds / 60).toFixed(1)} minutes`
  if (seconds < 172800) return `${(seconds / 3600).toFixed(1)} hours`
  return `${(seconds / 86400).toFixed(1)} days`
}

function contextLine(radiusKm: number): string {
  if (radiusKm < 6_371) {
    return `Its event horizon is ${(radiusKm * 2).toFixed(1)} km across — smaller than Earth (12,742 km).`
  }
  if (radiusKm < SUN_RADIUS_KM) {
    return 'Its event horizon is wider than Earth, but the whole sphere would fit inside the Sun.'
  }
  if (radiusKm < AU_KM) {
    return 'Its event horizon is wider than the Sun, but its radius is still less than 1 AU — Earth’s distance from the Sun.'
  }
  if (radiusKm / AU_KM < 30.07) {
    return 'Its event horizon radius exceeds 1 AU, Earth’s distance from the Sun, but is still smaller than Neptune’s 30 AU orbit.'
  }
  return 'Its event horizon radius alone is wider than Neptune’s orbit (30 AU) — nearly 3 billion km from the centre.'
}

export function BlackHoleCalculator() {
  const id = useId()
  const [logMass, setLogMass] = useState(Math.log10(4.3e6))

  const result = useMemo(() => {
    const mass = 10 ** logMass
    const radiusKm = KM_PER_SOLAR_MASS * mass
    const radiusAu = radiusKm / AU_KM
    return {
      mass,
      radiusKm,
      radiusAu,
      auText:
        radiusAu >= 0.001
          ? `${radiusAu.toLocaleString('en-US', { maximumFractionDigits: radiusAu < 1 ? 4 : 2 })} AU`
          : `${radiusAu.toExponential(2)} AU`,
    }
  }, [logMass])

  const diameter = 46 + (logMass / MAX_LOG) * 148

  return (
    <div id="black-hole-calculator" className="glass-deep scroll-mt-28 overflow-hidden rounded-[1.75rem] p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-gold">
            Interactive instrument
          </p>
          <h3 className="mt-2 font-display text-[clamp(1.7rem,3vw,2.3rem)] font-medium leading-tight tracking-[-0.035em] text-starlight">
            How big is its <span className="serif-accent font-normal text-gold-bright">shadow?</span>
          </h3>
        </div>
        <span className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-mist/70">
          rₛ = 2GM / c²
        </span>
      </div>

      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mist">
        Drag through ten orders of magnitude of mass. The Schwarzschild radius is how far the event
        horizon sits from the centre of a non-rotating black hole.
      </p>

      <div className="mt-7 grid gap-7 sm:grid-cols-12 sm:items-center">
        {/* Horizon visual */}
        <div className="sm:col-span-5">
          <div className="relative mx-auto flex aspect-square w-full max-w-[230px] items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,140,60,0.18),transparent_64%)]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-[8%] rounded-full border border-dashed border-white/[0.09]"
            />
            <div
              className="relative grid place-items-center rounded-full transition-[width,height] duration-200 ease-out"
              style={{ width: `${diameter}px`, height: `${diameter}px` }}
            >
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-full bg-[conic-gradient(from_210deg,rgba(255,154,77,0.9),rgba(127,169,255,0.55),rgba(255,214,150,0.95),rgba(255,120,40,0.85),rgba(255,154,77,0.9))] opacity-80 blur-[7px]"
              />
              <div
                aria-hidden="true"
                className="absolute -inset-[3px] rounded-full border border-gold-bright/70"
              />
              <div className="relative h-full w-full rounded-full bg-[radial-gradient(circle_at_40%_34%,#10131f,#020308_62%,#000000)] shadow-[inset_0_0_30px_rgba(0,0,0,0.9)]" />
            </div>
          </div>
          <p className="mt-2 text-center font-mono text-[0.52rem] uppercase tracking-[0.18em] text-mist/45">
            Horizon scales with log₁₀ mass · not to scale
          </p>
        </div>

        {/* Readouts */}
        <div className="sm:col-span-7">
          <div className="grid gap-3">
            <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4">
              <p className="font-mono text-[0.54rem] uppercase tracking-[0.2em] text-mist/50">
                Black hole mass
              </p>
              <p
                data-testid="bh-mass"
                className="mt-1 font-display text-2xl font-medium tracking-[-0.03em] text-starlight"
              >
                {formatHorizonMass(result.mass)}
              </p>
            </div>

            <div className="grid gap-3 min-[430px]:grid-cols-[1.18fr_1fr]">
              <div className="rounded-xl border border-gold/25 bg-gold/[0.065] p-4">
                <p className="font-mono text-[0.54rem] uppercase tracking-[0.2em] text-gold/80">
                  Schwarzschild radius
                </p>
                <p
                  data-testid="bh-radius-km"
                  className="mt-1 whitespace-nowrap font-display text-[1.22rem] font-medium leading-tight tracking-[-0.02em] text-gold-bright"
                >
                  {formatHorizonKm(result.radiusKm)}
                </p>
                <p data-testid="bh-radius-au" className="mt-1 text-xs text-mist/75">
                  {result.auText}
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4">
                <p className="font-mono text-[0.54rem] uppercase tracking-[0.2em] text-mist/50">
                  Light crossing time
                </p>
                <p
                  data-testid="bh-light-time"
                  className="mt-1 font-display text-[1.35rem] font-medium leading-tight tracking-[-0.02em] text-starlight"
                >
                  {formatHorizonLightTime(result.radiusKm)}
                </p>
                <p className="mt-1 text-xs text-mist/60">from horizon to centre</p>
              </div>
            </div>
          </div>

          <div className="mt-5">
            <label
              htmlFor={`${id}-mass`}
              className="flex items-center justify-between font-mono text-[0.56rem] uppercase tracking-[0.18em] text-mist/55"
            >
              <span>Mass · logarithmic scale</span>
              <span>10⁰ → 10¹⁰·³ M☉</span>
            </label>
            <input
              id={`${id}-mass`}
              type="range"
              min={0}
              max={MAX_LOG}
              step={0.01}
              value={logMass}
              onChange={(event) => setLogMass(Number(event.target.value))}
              aria-label="Black hole mass in solar masses, logarithmic slider"
              aria-valuetext={`${formatHorizonMass(result.mass)}, Schwarzschild radius ${formatHorizonKm(result.radiusKm)}`}
              className="range mt-4"
              style={{ '--fill': `${(logMass / MAX_LOG) * 100}%` } as CSSProperties}
            />
            <div className="tick-row mt-3">
              <span>1 M☉</span>
              <span>10³</span>
              <span>10⁶</span>
              <span>10⁹</span>
              <span>2×10¹⁰</span>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Black hole presets">
            {BLACK_HOLE_PRESETS.map((preset) => {
              const presetLog = Math.log10(preset.mass)
              const active = Math.abs(presetLog - logMass) < 0.006
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setLogMass(presetLog)}
                  aria-pressed={active}
                  title={preset.detail}
                  className={`rounded-full border px-3.5 py-2 text-xs transition-all duration-300 ${
                    active
                      ? 'border-gold/55 bg-gold/[0.13] text-gold-bright'
                      : 'border-white/10 bg-white/[0.03] text-mist hover:border-gold/35 hover:text-starlight'
                  }`}
                >
                  {preset.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <p className="mt-6 rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3 text-[0.84rem] leading-relaxed text-mist">
        <span className="text-starlight">{contextLine(result.radiusKm)}</span>{' '}
        <span className="text-mist/70">
          For scale, the Sun’s radius is about 695,700 km. Real black holes rotate, which shrinks
          the horizon slightly; the formula here is for an ideal, non-rotating Schwarzschild black
          hole.
        </span>
      </p>
    </div>
  )
}
