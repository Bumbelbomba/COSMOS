import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, Search } from 'lucide-react'
import { SEARCH_ENTRIES } from '../lib/search'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

interface HeroProps {
  onOpenSearch: () => void
}

export function Hero({ onOpenSearch }: HeroProps) {
  const reduce = useReducedMotion()
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: EASE },
        }

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-20"
    >
      {/* Atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="hairline-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,black,transparent_78%)]" />
        <div className="absolute -left-40 top-10 h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(127,169,255,0.13),transparent_65%)] blur-2xl" />
        <div className="absolute -right-32 top-1/3 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(230,197,140,0.12),transparent_65%)] blur-2xl" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-void" />
      </div>

      <div className="shell relative grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <motion.div {...rise(0.05)}>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.035] px-3.5 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.24em] text-mist/85 backdrop-blur-md">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
              </span>
              An interactive atlas of the observable universe
            </p>
          </motion.div>

          <motion.h1
            id="hero-title"
            {...rise(0.14)}
            className="mt-7 text-balance font-display text-[clamp(3.3rem,8.4vw,7.3rem)] font-medium leading-[0.88] tracking-[-0.05em] text-starlight"
          >
            The universe,
            <br />
            <span className="serif-accent inline-block pb-[0.08em] font-normal tracking-[-0.02em] text-gold-bright">
              within reach.
            </span>
          </motion.h1>

          <motion.p
            {...rise(0.24)}
            className="mt-7 max-w-xl text-[1.02rem] leading-relaxed text-mist sm:text-[1.1rem]"
          >
            From the storms of Jupiter to the first galaxies after the Big Bang — a field guide to
            the cosmos built on real data and imagery from NASA, ESA and the Event Horizon
            Telescope.
          </motion.p>

          <motion.div {...rise(0.34)} className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#solar-system"
              className="group inline-flex items-center gap-2.5 rounded-full bg-gold px-6 py-3.5 text-sm font-medium tracking-[-0.01em] text-void shadow-[0_0_42px_-8px_rgba(230,197,140,0.65)] transition-all duration-300 hover:bg-gold-bright hover:shadow-[0_0_56px_-6px_rgba(230,197,140,0.8)]"
            >
              Begin the journey
              <ArrowDown
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <button
              type="button"
              onClick={onOpenSearch}
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.035] px-5 py-3.5 text-sm text-starlight backdrop-blur-md transition-all duration-300 hover:border-gold/40 hover:bg-white/[0.06]"
            >
              <Search className="h-4 w-4 text-gold" aria-hidden="true" />
              Search the atlas
              <kbd className="ml-1 hidden rounded border border-white/10 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[0.58rem] text-mist/75 sm:inline">
                ⌘K
              </kbd>
            </button>
          </motion.div>

          <motion.dl
            {...rise(0.44)}
            className="mt-12 flex max-w-lg flex-wrap gap-x-8 gap-y-4 border-t border-white/[0.08] pt-6 sm:gap-x-10"
          >
            {[
              { value: '06', label: 'chapters to explore' },
              { value: String(SEARCH_ENTRIES.length), label: 'objects indexed' },
              { value: '13.8B', label: 'years of cosmic history' },
            ].map((item) => (
              <div key={item.label}>
                <dt className="sr-only">{item.label}</dt>
                <dd className="font-display text-xl font-medium tracking-[-0.02em] text-starlight">
                  {item.value}
                </dd>
                <dd className="mt-0.5 text-xs text-mist/70">{item.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Deep-field porthole */}
        <motion.div
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0, scale: 0.94 },
                animate: { opacity: 1, scale: 1 },
                transition: { duration: 1.25, delay: 0.25, ease: EASE },
              })}
          className="relative mx-auto w-full max-w-[400px] sm:max-w-[460px] lg:col-span-5 lg:max-w-[520px] lg:justify-self-end"
        >
          <div className="relative aspect-square">
            {/* Orbit rings */}
            <div
              aria-hidden="true"
              className="anim-spin-slow absolute -inset-[7%] rounded-full border border-dashed border-white/[0.11]"
            >
              <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold shadow-[0_0_14px_rgba(230,197,140,0.9)]" />
            </div>
            <div
              aria-hidden="true"
              className="absolute -inset-[2%] rounded-full border border-white/[0.07]"
            />
            <div
              aria-hidden="true"
              className="absolute -inset-[16%] rounded-full border border-white/[0.045]"
            />

            {/* Glow */}
            <div
              aria-hidden="true"
              className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle,rgba(127,169,255,0.34),transparent_66%)] blur-2xl"
            />

            {/* Porthole */}
            <figure className="absolute inset-[3%]">
              <div className="relative h-full w-full overflow-hidden rounded-full border border-white/12 shadow-[0_40px_120px_-24px_rgba(0,0,0,0.95),inset_0_0_60px_rgba(4,5,10,0.7)]">
                <img
                  src="/images/deep-field.webp"
                  alt="Webb’s First Deep Field: thousands of galaxies, including gravitationally lensed arcs, glittering in gold, white and blue"
                  width={1881}
                  height={1920}
                  fetchPriority="high"
                  className="h-full w-full scale-[1.06] object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_50%,transparent_52%,rgba(4,5,10,0.72)_100%)]"
                />
                {/* Reticle */}
                <div
                  aria-hidden="true"
                  className="absolute left-[63%] top-[44%] flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold/80"
                >
                  <span className="absolute -left-3 h-px w-2 bg-gold/80" />
                  <span className="absolute -right-3 h-px w-2 bg-gold/80" />
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-bright shadow-[0_0_10px_rgba(247,225,181,1)]" />
                </div>
              </div>
              <figcaption className="absolute inset-x-0 -bottom-4 mx-auto flex w-fit max-w-[96%] flex-col items-center gap-x-4 gap-y-1 rounded-2xl border border-white/10 bg-[#070b17]/88 px-5 py-3 text-center shadow-[0_18px_50px_-18px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:-bottom-3 sm:flex-row sm:rounded-full sm:text-left">
                <span className="whitespace-nowrap font-mono text-[0.54rem] uppercase tracking-[0.22em] text-gold">
                  Webb · First Deep Field
                </span>
                <span aria-hidden="true" className="hidden h-3 w-px bg-white/15 sm:block" />
                <span className="font-display text-[0.82rem] font-medium leading-snug text-starlight">
                  SMACS 0723 · 4.6 billion ly lens
                  <span className="mt-0.5 block font-mono text-[0.5rem] font-normal uppercase tracking-[0.18em] text-mist/55">
                    NASA · ESA · CSA · STScI
                  </span>
                </span>
              </figcaption>
            </figure>

            {/* Floating telemetry chips */}
            <div className="glass anim-float absolute -left-3 top-[16%] hidden rounded-xl px-3.5 py-2.5 sm:block lg:-left-8">
              <p className="font-mono text-[0.52rem] uppercase tracking-[0.2em] text-mist/65">
                Lookback time
              </p>
              <p className="mt-0.5 font-display text-sm font-medium text-starlight">
                13.5 billion yrs
              </p>
            </div>
            <div
              className="glass anim-float absolute -right-2 bottom-[22%] hidden rounded-xl px-3.5 py-2.5 sm:block lg:-right-6"
              style={{ animationDelay: '-3.5s' }}
            >
              <p className="font-mono text-[0.52rem] uppercase tracking-[0.2em] text-mist/65">
                Galaxies in frame
              </p>
              <p className="mt-0.5 font-display text-sm font-medium text-starlight">
                Thousands
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <div className="pointer-events-none absolute inset-x-0 bottom-5 hidden justify-center lg:flex">
        <div className="flex flex-col items-center gap-2.5 text-mist/50">
          <span className="font-mono text-[0.55rem] uppercase tracking-[0.3em]">Scroll to explore</span>
          <span aria-hidden="true" className="h-9 w-px overflow-hidden bg-white/10">
            <span className="block h-4 w-px animate-[cosmos-float_2.4s_ease-in-out_infinite] bg-gold" />
          </span>
        </div>
      </div>
    </section>
  )
}
