import { describe, expect, it } from 'vitest'
import { SECTIONS } from '../data/navigation'
import { SEARCH_ENTRIES, normalizeText, searchAtlas } from '../lib/search'

describe('searchAtlas', () => {
  it('normalizes case, accents, curly apostrophes and repeated spaces', () => {
    expect(normalizeText('  Boötes   Void ')).toBe('bootes void')
    expect(normalizeText('Webb’s First Deep Field')).toBe('webbs first deep field')
    expect(normalizeText('TRAPPIST-1 e')).toBe('trappist-1 e')
  })

  it('returns nothing for empty or whitespace queries', () => {
    expect(searchAtlas('')).toEqual([])
    expect(searchAtlas('   ')).toEqual([])
  })

  it('ranks exact planet names first', () => {
    const results = searchAtlas('jupiter')
    expect(results[0]?.id).toBe('planet-jupiter')
    expect(searchAtlas('mars')[0]?.id).toBe('planet-mars')
    expect(searchAtlas('saturn')[0]?.id).toBe('planet-saturn')
  })

  it('is diacritic-insensitive across the catalogue', () => {
    const results = searchAtlas('bootes')
    expect(results.some((entry) => entry.id === 'structure-bootes')).toBe(true)
  })

  it('finds stars, galaxies, nebulae, exoplanets and black holes', () => {
    expect(searchAtlas('betelgeuse')[0]?.id).toBe('star-betelgeuse')
    expect(searchAtlas('andromeda')[0]?.id).toBe('galaxy-andromeda')
    expect(searchAtlas('carina')[0]?.id).toBe('nebula-carina')
    expect(searchAtlas('trappist-1 e')[0]?.id).toBe('trappist-e')
    expect(searchAtlas('betelgeuse')[0]?.focus).toEqual({ kind: 'star', id: 'betelgeuse' })
    expect(searchAtlas('sagittarius a').some((entry) => entry.id === 'milky-way')).toBe(true)
  })

  it('supports multi-term queries and assigns focus hints', () => {
    const eventHorizon = searchAtlas('event horizon')
    expect(eventHorizon.some((entry) => entry.id === 'black-hole-event-horizon')).toBe(true)
    expect(eventHorizon.find((entry) => entry.id === 'black-hole-event-horizon')?.focus).toEqual({
      kind: 'blackhole',
      id: 'event-horizon',
    })

    const planets = searchAtlas('trappist')
    expect(planets.filter((entry) => entry.kind === 'Exoplanet').length).toBeGreaterThanOrEqual(7)
  })
})

describe('search catalogue integrity', () => {
  it('has unique ids and only known target sections', () => {
    const ids = SEARCH_ENTRIES.map((entry) => entry.id)
    expect(new Set(ids).size).toBe(ids.length)
    const sectionIds = new Set(SECTIONS.map((section) => section.id))
    for (const entry of SEARCH_ENTRIES) {
      expect(sectionIds.has(entry.section), `${entry.id} targets ${entry.section}`).toBe(true)
      expect(entry.title.trim().length).toBeGreaterThan(0)
      expect(entry.subtitle.trim().length).toBeGreaterThan(0)
      expect(entry.keywords.trim().length).toBeGreaterThan(0)
    }
  })

  it('indexes every chapter and every anchor used by quick search', () => {
    expect(SEARCH_ENTRIES.length).toBeGreaterThan(70)
    for (const section of SECTIONS) {
      expect(SEARCH_ENTRIES.some((entry) => entry.id === `section-${section.id}`)).toBe(true)
    }
    for (const quickId of [
      'planet-jupiter',
      'planet-earth',
      'star-betelgeuse',
      'galaxy-andromeda',
      'nebula-carina',
      'trappist-e',
      'milky-way',
    ]) {
      expect(SEARCH_ENTRIES.some((entry) => entry.id === quickId), quickId).toBe(true)
    }
  })

  it('never returns more than the requested limit', () => {
    expect(searchAtlas('a', 5)).toHaveLength(5)
    expect(searchAtlas('the').length).toBeLessThanOrEqual(16)
  })
})
