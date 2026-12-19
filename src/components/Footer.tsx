import { ArrowUp, ArrowUpRight, Search } from 'lucide-react'
import { SECTIONS } from '../data/navigation'
import { BrandMark } from './BrandMark'
import { Reveal } from './Reveal'

const SOURCES = [
  { label: 'NASA Science', url: 'https://science.nasa.gov/' },
  { label: 'ESA — Space Science', url: 'https://www.esa.int/Science_Exploration/Space_Science' },
  { label: 'NASA NSSDC Planetary Fact Sheet', url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/' },
  { label: 'NASA Exoplanets', url: 'https://science.nasa.gov/exoplanets/' },
  { label: 'James Webb Space Telescope', url: 'https://science.nasa.gov/mission/webb/' },
  { label: 'Event Horizon Telescope', url: 'https://eventhorizontelescope.org/' },
  { label: 'LIGO Scientific Collaboration', url: 'https://www.ligo.org/' },
]

interface FooterProps {
  onOpenSearch: () => void
}

export function Footer({ onOpenSearch }: FooterProps) {
  return (
    <footer className="relative z-10 mt-10 overflow-hidden border-t border-white/[0.07] bg-gradient-to-b from-void/40 via-abyss/80 to-void">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-56 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(127,169,255,0.12),transparent_65%)]"
      />

      <div className="relative mx-auto max-w-[1320px] px-5 pb-10 pt-20 sm:px-8 lg:px-12 lg:pt-28">
        <Reveal>
          <div className="flex flex-col gap-8 border-b border-white/[0.07] pb-16 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow mb-5">End of transmission · 06 / 06</p>
              <p className="font-display text-[clamp(2.8rem,7.4vw,6.4rem)] font-medium leading-[0.92] tracking-[-0.04em] text-starlight">
                Keep looking
                <br />
                <span className="serif-accent font-normal text-gold-bright">up.</span>
              </p>
            </div>
            <div className="max-w-sm lg:pb-2 lg:text-right">
              <p className="text-sm leading-relaxed text-mist">
                There are more stars in the observable universe than grains of sand on every beach on
                Earth. This atlas is only a beginning.
              </p>
              <a
                href="#home"
                className="group mt-6 inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/[0.08] px-5 py-2.5 text-sm text-gold-bright transition-colors hover:border-gold/60 hover:bg-gold/[0.14]"
              >
                <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
                Back to the beginning
              </a>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-12 py-14 md:grid-cols-12">
          <div className="md:col-span-5 lg:col-span-4">
            <BrandMark />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-mist/85">
              An independent, interactive field guide to the observable universe — from our own
              planetary neighbourhood to the first galaxies seen after the Big Bang.
            </p>
            <button
              type="button"
              onClick={onOpenSearch}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-mist transition-colors hover:border-gold/40 hover:text-starlight"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              Search the atlas
              <kbd className="ml-1 rounded border border-white/10 px-1.5 py-0.5 font-mono text-[0.55rem]">⌘K</kbd>
            </button>
          </div>

          <div className="md:col-span-3 lg:col-span-3">
            <h3 className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-gold/80">Chapters</h3>
            <ul className="mt-5 space-y-2.5">
              {SECTIONS.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="group inline-flex items-baseline gap-2.5 text-sm text-mist transition-colors hover:text-starlight"
                  >
                    <span className="font-mono text-[0.6rem] text-mist/45">{section.index}</span>
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 lg:col-span-5">
            <h3 className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-gold/80">
              Primary sources
            </h3>
            <ul className="mt-5 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
              {SOURCES.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-start gap-1.5 text-sm text-mist transition-colors hover:text-starlight"
                  >
                    <span>{source.label}</span>
                    <ArrowUpRight
                      className="mt-0.5 h-3 w-3 shrink-0 text-mist/40 transition-colors group-hover:text-gold"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-md text-xs leading-relaxed text-mist/55">
              Imagery: NASA, ESA, CSA, STScI, JPL-Caltech, Hubble, the Event Horizon Telescope
              Collaboration and ESA/Webb. All images are stored locally; credits appear alongside
              each object.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/[0.07] pt-8 text-xs text-mist/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 COSMOS · An independent educational atlas. Not affiliated with NASA or ESA.</p>
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em]">
            Figures verified against NASA / ESA · Dec 2026
          </p>
        </div>
      </div>
    </footer>
  )
}
