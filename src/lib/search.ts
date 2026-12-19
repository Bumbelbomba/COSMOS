import { BLACK_HOLE_CLASSES, BLACK_HOLE_PARTS, BLACK_HOLE_TIMELINE } from '../data/blackholes'
import {
  COSMIC_STRUCTURES,
  JWST_DISCOVERIES,
  NEBULAE,
  NOTABLE_EXOPLANETS,
  TRAPPIST_SYSTEM,
} from '../data/deepspace'
import { FAMOUS_GALAXIES, GALAXY_TYPES } from '../data/galaxies'
import { SECTIONS } from '../data/navigation'
import { PLANETS } from '../data/planets'
import { EVOLUTION_PATHS, HR_STARS, STELLAR_TOPICS } from '../data/stars'
import type { FocusDetail } from './focusEvents'

export type SearchKind =
  | 'Section'
  | 'Planet'
  | 'Galaxy'
  | 'Black hole'
  | 'Star'
  | 'Nebula'
  | 'Exoplanet'
  | 'Discovery'
  | 'Structure'

export interface SearchEntry {
  id: string
  title: string
  subtitle: string
  kind: SearchKind
  /** Target section id, e.g. "solar-system". */
  section: string
  /** Optional element id inside the section to scroll to. */
  anchorId?: string
  keywords: string
  focus?: FocusDetail
}

function buildEntries(): SearchEntry[] {
  const entries: SearchEntry[] = []

  for (const section of SECTIONS) {
    entries.push({
      id: `section-${section.id}`,
      title: section.label,
      subtitle: `Atlas chapter ${section.index}`,
      kind: 'Section',
      section: section.id,
      keywords: `chapter ${section.index} ${section.label}`,
    })
  }

  for (const planet of PLANETS) {
    entries.push({
      id: `planet-${planet.id}`,
      title: planet.name,
      subtitle: `${planet.type} · ${planet.tagline}`,
      kind: 'Planet',
      section: 'solar-system',
      anchorId: 'planet-detail',
      keywords: `${planet.designation} ${planet.description} ${planet.fact} ${planet.highlights.join(' ')} ${planet.composition}`,
      focus: { kind: 'planet', id: planet.id },
    })
  }

  for (const type of GALAXY_TYPES) {
    entries.push({
      id: `galaxy-type-${type.id}`,
      title: `${type.name} galaxies`,
      subtitle: `${type.kicker} · galaxy type`,
      kind: 'Galaxy',
      section: 'galaxies',
      anchorId: 'galaxy-types',
      keywords: `${type.description} ${type.traits.join(' ')} ${type.examples}`,
    })
  }

  entries.push({
    id: 'milky-way',
    title: 'Milky Way',
    subtitle: 'Our barred spiral galaxy',
    kind: 'Galaxy',
    section: 'galaxies',
    anchorId: 'milky-way',
    keywords: 'home galaxy sagittarius a local group 100000 light years stars',
  })

  for (const galaxy of FAMOUS_GALAXIES) {
    entries.push({
      id: `galaxy-${galaxy.id}`,
      title: galaxy.name,
      subtitle: `${galaxy.type} · ${galaxy.distance}`,
      kind: 'Galaxy',
      section: 'galaxies',
      anchorId: `galaxy-${galaxy.id}`,
      keywords: `${galaxy.alias} ${galaxy.description} ${galaxy.fact} ${galaxy.constellation}`,
    })
  }

  for (const part of BLACK_HOLE_PARTS) {
    entries.push({
      id: `black-hole-${part.id}`,
      title: part.name,
      subtitle: `${part.kicker} · anatomy of a black hole`,
      kind: 'Black hole',
      section: 'black-holes',
      anchorId: 'black-hole-anatomy',
      keywords: `${part.description} event horizon singularity accretion photon jet`,
      focus: { kind: 'blackhole', id: part.id },
    })
  }

  for (const cls of BLACK_HOLE_CLASSES) {
    entries.push({
      id: `black-hole-class-${cls.id}`,
      title: `${cls.name} black holes`,
      subtitle: `${cls.mass} · ${cls.examples}`,
      kind: 'Black hole',
      section: 'black-holes',
      anchorId: 'black-hole-classes',
      keywords: `${cls.text} supermassive stellar intermediate`,
    })
  }

  for (const item of BLACK_HOLE_TIMELINE) {
    entries.push({
      id: `black-hole-history-${item.year}`,
      title: `${item.title} (${item.year})`,
      subtitle: 'Black hole discovery timeline',
      kind: 'Black hole',
      section: 'black-holes',
      anchorId: 'black-hole-timeline',
      keywords: `${item.text} ${item.source}`,
    })
  }

  entries.push({
    id: 'black-hole-calculator',
    title: 'Event horizon calculator',
    subtitle: 'Schwarzschild radius for any mass',
    kind: 'Black hole',
    section: 'black-holes',
    anchorId: 'black-hole-calculator',
    keywords: 'calculator schwarzschild radius mass gravity hawking spaghettification',
  })

  for (const star of HR_STARS) {
    entries.push({
      id: `star-${star.id}`,
      title: star.name,
      subtitle: `${star.stage} · ${star.spectralType}`,
      kind: 'Star',
      section: 'stars',
      anchorId: 'hr-diagram',
      keywords: `${star.description} hertzsprung russell diagram temperature luminosity`,
      focus: { kind: 'star', id: star.id },
    })
  }

  for (const path of EVOLUTION_PATHS) {
    entries.push({
      id: `evolution-${path.id}`,
      title: `${path.label} evolution`,
      subtitle: path.mass,
      kind: 'Star',
      section: 'stars',
      anchorId: 'stellar-evolution',
      keywords: `${path.summary} ${path.stages.map((s) => `${s.name} ${s.text}`).join(' ')}`,
    })
  }

  for (const topic of STELLAR_TOPICS) {
    entries.push({
      id: `stellar-topic-${topic.title.toLowerCase().replace(/\W+/g, '-')}`,
      title: topic.title,
      subtitle: topic.kicker,
      kind: 'Star',
      section: 'stars',
      anchorId: 'stellar-fates',
      keywords: `${topic.text} ${topic.stat} ${topic.statLabel} supernova pulsar neutron star magnetar`,
    })
  }

  for (const nebula of NEBULAE) {
    entries.push({
      id: `nebula-${nebula.id}`,
      title: nebula.name,
      subtitle: `${nebula.type} · ${nebula.distance}`,
      kind: 'Nebula',
      section: 'deep-space',
      anchorId: 'nebula-gallery',
      keywords: `${nebula.catalog} ${nebula.description} ${nebula.fact} ${nebula.constellation}`,
      focus: { kind: 'nebula', id: nebula.id },
    })
  }

  for (const planet of TRAPPIST_SYSTEM.planets) {
    entries.push({
      id: `trappist-${planet.id}`,
      title: planet.name,
      subtitle: `${planet.radius.toFixed(2)} R⊕ · ${planet.period.toFixed(2)} day orbit${planet.inHZ ? ' · habitable zone' : ''}`,
      kind: 'Exoplanet',
      section: 'deep-space',
      anchorId: 'trappist',
      keywords: `trappist-1 exoplanet red dwarf habitable zone period ${planet.period} radius ${planet.radius} ${planet.note}`,
      focus: { kind: 'trappist', id: planet.id },
    })
  }

  for (const exoplanet of NOTABLE_EXOPLANETS) {
    entries.push({
      id: `exoplanet-${exoplanet.id}`,
      title: exoplanet.name,
      subtitle: `${exoplanet.stat} · ${exoplanet.statLabel}`,
      kind: 'Exoplanet',
      section: 'deep-space',
      anchorId: 'exoplanets',
      keywords: `${exoplanet.text} exoplanet planet outside solar system`,
    })
  }

  for (const structure of COSMIC_STRUCTURES) {
    entries.push({
      id: `structure-${structure.id}`,
      title: structure.name,
      subtitle: `${structure.stat} · ${structure.statLabel}`,
      kind: 'Structure',
      section: 'deep-space',
      anchorId: 'cosmic-structures',
      keywords: `${structure.text} cosmic web supercluster void filament great wall`,
    })
  }

  for (const discovery of JWST_DISCOVERIES) {
    entries.push({
      id: `discovery-${discovery.id}`,
      title: discovery.title,
      subtitle: `James Webb discovery · ${discovery.date}`,
      kind: 'Discovery',
      section: 'deep-space',
      anchorId: 'jwst-discoveries',
      keywords: `${discovery.text} webb jwst ${discovery.date}`,
    })
  }

  return entries
}

export const SEARCH_ENTRIES: SearchEntry[] = buildEntries()

export function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’']/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Ranked, diacritic-insensitive search across every object in the atlas. */
export function searchAtlas(query: string, limit = 16): SearchEntry[] {
  const q = normalizeText(query)
  if (!q) return []
  const terms = q.split(' ').filter(Boolean)

  const scored: { entry: SearchEntry; score: number; order: number }[] = []

  SEARCH_ENTRIES.forEach((entry, order) => {
    const title = normalizeText(entry.title)
    const subtitle = normalizeText(entry.subtitle)
    const haystack = `${title} ${subtitle} ${normalizeText(entry.keywords)}`
    let score = 0

    for (const term of terms) {
      if (!haystack.includes(term)) return
      if (title === term) score += 40
      else if (title.startsWith(term)) score += 24
      else if (title.split(' ').some((word) => word.startsWith(term))) score += 16
      else if (title.includes(term)) score += 10
      else if (subtitle.includes(term)) score += 5
      else score += 2
    }

    if (title === q) score += 20
    else if (title.startsWith(q)) score += 12
    if (normalizeText(entry.kind) === q) score += 8

    scored.push({ entry, score, order })
  })

  scored.sort((a, b) => b.score - a.score || a.order - b.order)
  return scored.slice(0, limit).map((item) => item.entry)
}
