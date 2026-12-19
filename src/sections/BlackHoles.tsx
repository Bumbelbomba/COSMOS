import { ArrowUpRight, Orbit } from 'lucide-react'
import { BlackHoleAnatomy } from '../components/BlackHoleAnatomy'
import { BlackHoleCalculator } from '../components/BlackHoleCalculator'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import {
  BLACK_HOLE_CLASSES,
  BLACK_HOLE_TIMELINE,
  FORMATION_STEPS,
} from '../data/blackholes'

const BH_SOURCE = {
  label: 'NASA Science — Black Holes',
  url: 'https://science.nasa.gov/universe/black-holes/',
}

export function BlackHoles() {
  return (
    <section id="black-holes" aria-labelledby="black-holes-title" className="chapter chapter-rule">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 h-[620px] w-[980px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,138,58,0.09),transparent_64%)] blur-2xl"
      />

      <div className="shell relative">
        <SectionHeading
          index="04"
          eyebrow="Black Holes"
          title={
            <span id="black-holes-title">
              Where gravity
              <br />
              <span className="serif-accent font-normal text-gold-bright">always wins.</span>
            </span>
          }
          description="When matter is squeezed past a certain density, spacetime folds in on itself and not even light can climb back out. Explore the anatomy, the masses and the discoveries that turned theory into images."
        />

        <Reveal className="mt-12 lg:mt-16">
          <BlackHoleAnatomy />
        </Reveal>

        {/* Formation */}
        <div className="mt-24 lg:mt-32">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-gold">
                  Formation
                </p>
                <h3 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-medium leading-none tracking-[-0.035em] text-starlight">
                  How a stellar black hole is <span className="serif-accent font-normal text-gold-bright">born.</span>
                </h3>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-mist">
                It starts with a massive star and ends in a fraction of a second, when the core’s
                inward fall becomes unstoppable.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.07] md:grid-cols-3">
            {FORMATION_STEPS.map((step, index) => (
              <Reveal key={step.step} delay={index * 0.08} className="h-full">
                <article className="group relative flex h-full flex-col bg-[#060916] p-7 transition-colors duration-500 hover:bg-[#0a1022] lg:p-8">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/35 bg-gold/[0.08] font-mono text-[0.62rem] text-gold-bright">
                      {step.step}
                    </span>
                    <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-gold/35 to-transparent" />
                  </div>
                  <h4 className="mt-6 font-display text-xl font-medium leading-snug tracking-[-0.02em] text-starlight">
                    {step.title}
                  </h4>
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-mist">{step.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Classes */}
        <div id="black-hole-classes" className="mt-24 scroll-mt-28 lg:mt-32">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-gold">
                  The family tree
                </p>
                <h3 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-medium leading-none tracking-[-0.035em] text-starlight">
                  Three weight classes of <span className="serif-accent font-normal text-gold-bright">darkness.</span>
                </h3>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-mist">
                Mass sets the scale — from cities’ worth of matter crushed into a few kilometres to
                giants that anchor entire galaxies.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {BLACK_HOLE_CLASSES.map((cls, index) => (
              <Reveal key={cls.id} delay={index * 0.08} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.085] bg-gradient-to-b from-white/[0.045] to-white/[0.012] p-7 transition-colors duration-500 hover:border-gold/25">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(255,154,77,0.16),transparent_66%)] opacity-60 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div className="relative flex items-center justify-between">
                    <span className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-mist/45">
                      Class {String(index + 1).padStart(2, '0')}
                    </span>
                    <Orbit className="h-4 w-4 text-gold/70" aria-hidden="true" />
                  </div>
                  <h4 className="relative mt-6 font-display text-[1.65rem] font-medium tracking-[-0.03em] text-starlight">
                    {cls.name}
                  </h4>
                  <p className="relative mt-1.5 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-gold">
                    {cls.mass}
                  </p>
                  <p className="relative mt-4 text-[0.9rem] leading-relaxed text-mist">{cls.text}</p>
                  <div className="relative mt-auto pt-6">
                    <p className="border-t border-white/[0.08] pt-4 text-[0.8rem] leading-relaxed text-starlight/80">
                      <span className="font-mono text-[0.54rem] uppercase tracking-[0.18em] text-mist/50">
                        Examples ·{' '}
                      </span>
                      {cls.examples}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Calculator + EHT image */}
        <div className="mt-24 grid gap-6 lg:mt-32 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-7">
            <BlackHoleCalculator />
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <figure className="glass relative flex h-full flex-col overflow-hidden rounded-[1.75rem]">
              <div className="relative overflow-hidden bg-black">
                <img
                  src="/images/m87.webp"
                  alt="Event Horizon Telescope image of M87*: a blurred, glowing orange-gold ring surrounding a dark central shadow"
                  loading="lazy"
                  width={1600}
                  height={1600}
                  className="aspect-[5/4] w-full object-cover transition-transform duration-[1.8s] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_48%,rgba(4,5,10,0.55)_100%)]"
                />
                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-void/70 px-3 py-1 font-mono text-[0.55rem] uppercase tracking-[0.18em] text-gold-bright backdrop-blur-sm">
                  First image · 2019
                </span>
              </div>
              <figcaption className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.22em] text-gold">
                  Event Horizon Telescope · M87*
                </p>
                <h3 className="mt-2.5 font-display text-2xl font-medium leading-tight tracking-[-0.03em] text-starlight">
                  A ring of light around a dark shadow
                </h3>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-mist">
                  Eight radio telescopes, linked into a virtual dish the size of Earth, imaged the
                  supermassive black hole at the heart of galaxy M87. The bright ring is radiation
                  from hot gas bent around the horizon; the dark centre is the shadow.
                </p>
                <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-4 text-xs">
                  <div>
                    <dt className="font-mono text-[0.52rem] uppercase tracking-[0.18em] text-mist/45">
                      Mass
                    </dt>
                    <dd className="mt-1 text-starlight">6.5 billion M☉</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.52rem] uppercase tracking-[0.18em] text-mist/45">
                      Distance
                    </dt>
                    <dd className="mt-1 text-starlight">≈ 55 million ly</dd>
                  </div>
                </dl>
                <p className="mt-auto pt-5 font-mono text-[0.52rem] uppercase tracking-[0.16em] text-mist/45">
                  Image · EHT Collaboration · CC BY 4.0
                </p>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Timeline */}
        <div id="black-hole-timeline" className="mt-24 scroll-mt-28 lg:mt-32">
          <Reveal>
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-gold">
                  A century of evidence
                </p>
                <h3 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-medium leading-none tracking-[-0.035em] text-starlight">
                  From equations to <span className="serif-accent font-normal text-gold-bright">event horizons.</span>
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-mist lg:col-span-5">
                Black holes moved from mathematical curiosity to observed reality through
                gravitational waves, X-ray binaries and a telescope the size of a planet.
              </p>
            </div>
          </Reveal>

          <ol className="mt-10 border-t border-white/[0.08]">
            {BLACK_HOLE_TIMELINE.map((item, index) => (
              <Reveal key={item.year} delay={Math.min(index * 0.04, 0.2)}>
                <li className="group grid gap-3 border-b border-white/[0.08] py-7 transition-colors sm:grid-cols-12 sm:gap-6">
                  <div className="flex items-baseline gap-4 sm:col-span-3">
                    <span className="font-mono text-[0.58rem] tracking-[0.18em] text-mist/40">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-[2rem] font-medium leading-none tracking-[-0.04em] text-gold-bright sm:text-[2.4rem]">
                      {item.year}
                    </span>
                  </div>
                  <div className="sm:col-span-6">
                    <h4 className="font-display text-xl font-medium tracking-[-0.02em] text-starlight">
                      {item.title}
                    </h4>
                    <p className="mt-2 max-w-2xl text-[0.9rem] leading-relaxed text-mist">
                      {item.text}
                    </p>
                  </div>
                  <div className="sm:col-span-3 sm:text-right">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="source-link"
                    >
                      {item.source}
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>

          <div className="mt-8 flex justify-end">
            <a
              href={BH_SOURCE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="source-link"
            >
              {BH_SOURCE.label}
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
