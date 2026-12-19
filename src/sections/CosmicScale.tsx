import { useId, useMemo, useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import type { CSSProperties } from 'react'
import { LIGHT_YEAR_KM, formatDistance, formatDistanceHint, formatLightTime } from '../lib/format'
import { Reveal } from '../components/Reveal'

interface ScaleStop {
  name: string
  logKm: number
  blurb: string
  /** Diameter in km, used for the readout. */
  km: number
}

const STOPS: ScaleStop[] = [
  {
    name: 'Earth',
    logKm: Math.log10(12_756),
    km: 12_756,
    blurb: 'One rocky world — every living thing we have ever known.',
  },
  {
    name: 'The Sun',
    logKm: Math.log10(1_391_400),
    km: 1_391_400,
    blurb: 'About 109 Earths could line up across the Sun’s diameter.',
  },
  {
    name: 'Earth’s orbit',
    logKm: Math.log10(2 * 149_597_870.7),
    km: 2 * 149_597_870.7,
    blurb: 'Across one astronomical unit, sunlight takes 8 minutes 20 seconds to reach us.',
  },
  {
    name: 'Neptune’s orbit',
    logKm: Math.log10(2 * 30.07 * 149_597_870.7),
    km: 2 * 30.07 * 149_597_870.7,
    blurb: 'The planetary neighbourhood: 30 AU from the Sun, reached by Voyager 2 in 1989.',
  },
  {
    name: 'The heliosphere',
    logKm: Math.log10(36e9),
    km: 36e9,
    blurb: 'The bubble of solar wind around the Sun, roughly 240 AU across — Voyager 1 crossed its edge in 2012.',
  },
  {
    name: 'The Milky Way',
    logKm: Math.log10(100_000 * LIGHT_YEAR_KM),
    km: 100_000 * LIGHT_YEAR_KM,
    blurb: 'A barred spiral of 100–400 billion stars, our Sun about 26,000 light-years from its centre.',
  },
  {
    name: 'The observable universe',
    logKm: Math.log10(93e9 * LIGHT_YEAR_KM),
    km: 93e9 * LIGHT_YEAR_KM,
    blurb: 'Everything whose light has had time to reach us in 13.8 billion years of cosmic history.',
  },
]

const MIN_LOG = STOPS[0].logKm
const MAX_LOG = STOPS[STOPS.length - 1].logKm
const SLIDER_STEPS = 240
const DEFAULT_STOP = 5 // The Milky Way
const DEFAULT_PROGRESS = (STOPS[DEFAULT_STOP].logKm - MIN_LOG) / (MAX_LOG - MIN_LOG)

export function CosmicScale() {
  const id = useId()
  const [progress, setProgress] = useState(DEFAULT_PROGRESS)
  const logKm = MIN_LOG + (MAX_LOG - MIN_LOG) * progress
  const km = 10 ** logKm

  const nearestIndex = useMemo(() => {
    let best = 0
    let bestDistance = Infinity
    STOPS.forEach((stop, index) => {
      const delta = Math.abs(stop.logKm - logKm)
      if (delta < bestDistance) {
        bestDistance = delta
        best = index
      }
    })
    return best
  }, [logKm])

  const nearest = STOPS[nearestIndex]
  const isExact = Math.abs(nearest.logKm - logKm) < 0.06
  const diameter = 74 + progress * 246

  const jumpTo = (index: number) => {
    const stop = STOPS[index]
    setProgress((stop.logKm - MIN_LOG) / (MAX_LOG - MIN_LOG))
  }

  const step = (direction: number) => {
    setProgress((value) => Math.min(1, Math.max(0, value + direction * 0.02)))
  }

  return (
    <Reveal>
      <div
        id="cosmic-scale"
        className="glass-deep relative overflow-hidden rounded-[1.75rem] p-6 sm:p-9 lg:p-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(230,197,140,0.14),transparent_66%)]"
        />

        <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.26em] text-gold">
              <span>Interactive</span>
              <span aria-hidden="true" className="h-px w-8 bg-gold/40" />
              <span>The scale of things</span>
            </p>
            <h3 className="mt-4 font-display text-3xl font-medium tracking-[-0.03em] text-starlight sm:text-4xl">
              Earth to the edge of <span className="serif-accent text-gold-bright">everything.</span>
            </h3>
            <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-mist">
              Each notch of this slider multiplies size by the same factor. Drag it slowly — most
              of the journey is empty space.
            </p>

            {/* Readout */}
            <div className="mt-8 flex flex-wrap items-end gap-x-8 gap-y-4 border-y border-white/[0.08] py-6">
              <div>
                <p className="font-mono text-[0.56rem] uppercase tracking-[0.22em] text-mist/55">
                  Span across
                </p>
                <p className="mt-1.5 font-display text-[clamp(1.7rem,3.4vw,2.5rem)] font-medium leading-none tracking-[-0.03em] text-starlight">
                  {formatDistance(km)}
                </p>
              </div>
              <div className="pb-0.5">
                <p className="font-mono text-[0.56rem] uppercase tracking-[0.22em] text-mist/55">
                  Equivalent
                </p>
                <p className="mt-2 text-sm text-gold-bright">{formatDistanceHint(km)}</p>
              </div>
              <div className="pb-0.5">
                <p className="font-mono text-[0.56rem] uppercase tracking-[0.22em] text-mist/55">
                  Light crossing time
                </p>
                <p className="mt-2 text-sm text-gold-bright">{formatLightTime(km)}</p>
              </div>
            </div>

            {/* Slider */}
            <div className="mt-7">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Zoom out one step"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-mist transition-colors hover:border-gold/40 hover:text-gold-bright"
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <input
                  id={`${id}-slider`}
                  type="range"
                  min={0}
                  max={SLIDER_STEPS}
                  step={1}
                  value={Math.round(progress * SLIDER_STEPS)}
                  onChange={(event) => setProgress(Number(event.target.value) / SLIDER_STEPS)}
                  aria-label="Cosmic scale — slide from Earth to the observable universe"
                  aria-valuetext={`${formatDistance(km)}, equivalent to ${formatDistanceHint(km)}`}
                  className="range"
                  style={{ '--fill': `${progress * 100}%` } as CSSProperties}
                />
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Zoom in one step"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-mist transition-colors hover:border-gold/40 hover:text-gold-bright"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
              <div className="tick-row mt-3">
                <span>10⁴ km</span>
                <span>10¹⁰ km</span>
                <span>10¹⁶ km</span>
                <span>10²⁴ km</span>
              </div>
            </div>

            {/* Stops */}
            <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Scale landmarks">
              {STOPS.map((stop, index) => (
                <button
                  key={stop.name}
                  type="button"
                  onClick={() => jumpTo(index)}
                  aria-pressed={nearestIndex === index}
                  className={`rounded-full border px-3 py-1.5 text-xs transition-colors duration-200 ${
                    nearestIndex === index
                      ? 'border-gold/50 bg-gold/[0.12] text-gold-bright'
                      : 'border-white/10 bg-white/[0.025] text-mist hover:border-white/25 hover:text-starlight'
                  }`}
                >
                  {stop.name}
                </button>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto flex aspect-square w-full max-w-[380px] items-center justify-center">
              <div aria-hidden="true" className="absolute inset-4 rounded-full border border-white/[0.06]" />
              <div aria-hidden="true" className="absolute inset-12 rounded-full border border-dashed border-white/[0.07]" />
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(127,169,255,0.14),transparent_62%)]"
              />
              <div
                className="relative grid place-items-center rounded-full transition-[width,height] duration-200 ease-out"
                style={{
                  width: `${diameter}px`,
                  height: `${diameter}px`,
                  maxWidth: '86%',
                  maxHeight: '86%',
                }}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border border-gold/30 bg-[radial-gradient(circle_at_34%_30%,rgba(247,225,181,0.32),rgba(127,169,255,0.14)_42%,rgba(7,11,22,0.9)_78%)] shadow-[0_0_60px_-12px_rgba(127,169,255,0.5),inset_0_0_40px_rgba(4,5,10,0.65)] transition-all duration-200"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle_at_68%_72%,rgba(230,197,140,0.2),transparent_55%)]"
                />
                <span className="relative -mt-6 font-mono text-[0.55rem] uppercase tracking-[0.26em] text-mist/60">
                  ≈ {Math.round(progress * 100)}%
                </span>
                <span className="relative mt-1 max-w-[80%] text-center font-display text-lg font-medium leading-tight tracking-[-0.02em] text-starlight">
                  {isExact ? nearest.name : 'Open space'}
                </span>
              </div>
            </div>
            <div className="mt-2 min-h-[5.5rem] text-center lg:mt-4">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.24em] text-gold/85">
                {isExact ? `Landmark · ${nearest.name}` : `Nearest landmark · ${nearest.name}`}
              </p>
              <p className="mx-auto mt-2.5 max-w-sm text-sm leading-relaxed text-mist">
                {nearest.blurb}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  )
}
