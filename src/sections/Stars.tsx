import { ArrowUpRight, Flame } from 'lucide-react'
import { HRDiagram } from '../components/HRDiagram'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { StarEvolution } from '../components/StarEvolution'
import { FORMATION_STAGES, STARS_SOURCE, STELLAR_TOPICS } from '../data/stars'

export function Stars() {
  return (
    <section id="stars" aria-labelledby="stars-title" className="chapter chapter-rule">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-32 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(127,169,255,0.1),transparent_64%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-[46%] h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(230,197,140,0.08),transparent_64%)] blur-2xl"
      />

      <div className="shell relative">
        <SectionHeading
          index="05"
          eyebrow="Stars"
          title={
            <span id="stars-title">
              The universe’s
              <br />
              <span className="serif-accent font-normal text-gold-bright">element factories.</span>
            </span>
          }
          description="Every atom heavier than helium was forged inside a star or in the violence of its death. Understand how stars shine, how they live, and what they leave behind."
        />

        <Reveal className="mt-12 lg:mt-16">
          <HRDiagram />
        </Reveal>

        <Reveal className="mt-24 lg:mt-32">
          <StarEvolution />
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
                  From cold cloud to <span className="serif-accent font-normal text-gold-bright">first light.</span>
                </h3>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-mist">
                A star is a balancing act: gravity pulls inward, while the heat of fusion pushes
                outward. Getting that balance started takes a few hundred thousand years.
              </p>
            </div>
          </Reveal>

          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FORMATION_STAGES.map((stage, index) => (
              <Reveal key={stage.step} delay={index * 0.07} className="h-full">
                <li className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.085] bg-gradient-to-b from-white/[0.045] to-white/[0.012] p-6 transition-colors duration-500 hover:border-gold/25">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-[2.2rem] font-medium leading-none tracking-[-0.04em] text-white/12 transition-colors duration-500 group-hover:text-gold/30">
                      {stage.step}
                    </span>
                    <Flame className="h-4 w-4 text-gold/55" aria-hidden="true" />
                  </div>
                  <h4 className="mt-5 font-display text-xl font-medium tracking-[-0.02em] text-starlight">
                    {stage.name}
                  </h4>
                  <p className="mt-2.5 text-[0.88rem] leading-relaxed text-mist">{stage.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Stellar fates */}
        <div id="stellar-fates" className="mt-24 scroll-mt-28 lg:mt-32">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-gold">
                  After the main sequence
                </p>
                <h3 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-medium leading-none tracking-[-0.035em] text-starlight">
                  When the fuel runs <span className="serif-accent font-normal text-gold-bright">out.</span>
                </h3>
              </Reveal>

              <div className="mt-8 space-y-4">
                {STELLAR_TOPICS.map((topic, index) => (
                  <Reveal key={topic.title} delay={index * 0.07}>
                    <article className="glass rounded-2xl p-6 transition-colors duration-500 hover:border-gold/20 sm:p-7">
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-gold/85">
                          {topic.kicker}
                        </p>
                        <span className="font-mono text-[0.56rem] tracking-[0.14em] text-mist/40">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <div className="mt-4 grid gap-5 sm:grid-cols-12 sm:gap-6">
                        <div className="sm:col-span-4">
                          <p className="font-display text-[2.1rem] font-medium leading-none tracking-[-0.04em] text-gold-bright">
                            {topic.stat}
                          </p>
                          <p className="mt-2 text-xs leading-snug text-mist/65">{topic.statLabel}</p>
                        </div>
                        <div className="sm:col-span-8">
                          <h4 className="font-display text-2xl font-medium tracking-[-0.025em] text-starlight">
                            {topic.title}
                          </h4>
                          <p className="mt-2.5 text-[0.9rem] leading-relaxed text-mist">
                            {topic.text}
                          </p>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal delay={0.12} className="lg:col-span-5">
              <figure className="glass sticky top-28 flex h-fit flex-col overflow-hidden rounded-[1.75rem]">
                <div className="relative overflow-hidden bg-black">
                  <img
                    src="/images/supernova-1987a.webp"
                    alt="Supernova 1987A: a glowing ring of debris around the exploded star, set against a field of stars"
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-[1.8s] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.05] sm:aspect-[5/5]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void via-void/20 to-transparent"
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-gold/30 bg-void/65 px-3 py-1 font-mono text-[0.55rem] uppercase tracking-[0.18em] text-gold-bright backdrop-blur-sm">
                    Supernova 1987A
                  </span>
                  <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                    <p className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-gold">
                      Large Magellanic Cloud · ≈ 168,000 ly
                    </p>
                    <p className="mt-2 font-display text-2xl font-medium leading-tight tracking-[-0.03em] text-starlight">
                      The closest supernova in nearly four centuries
                    </p>
                  </figcaption>
                </div>
                <div className="p-6 sm:p-7">
                  <p className="text-[0.9rem] leading-relaxed text-mist">
                    In February 1987, a massive star in a neighbouring galaxy exploded with the
                    power of a hundred million suns. Hubble has watched the blast wave light up
                    rings of gas shed before the star died — a live laboratory for how heavy
                    elements are scattered into space.
                  </p>
                  <p className="mt-4 font-mono text-[0.52rem] uppercase tracking-[0.16em] text-mist/45">
                    Image · NASA · ESA · P. Challis &amp; R. Kirshner (CfA)
                  </p>
                </div>
              </figure>
            </Reveal>
          </div>

          <div className="mt-8 flex justify-end">
            <a
              href={STARS_SOURCE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="source-link"
            >
              {STARS_SOURCE.label}
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
