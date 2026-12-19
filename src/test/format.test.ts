import { describe, expect, it } from 'vitest'
import {
  LIGHT_YEAR_KM,
  formatDistance,
  formatDistanceHint,
  formatKm,
  formatLightTime,
} from '../lib/format'

describe('astronomy formatters', () => {
  it('uses the exact Julian light-year so distance and light time agree', () => {
    expect(formatDistance(2 * LIGHT_YEAR_KM)).toBe('2 light-years')
    expect(formatLightTime(LIGHT_YEAR_KM)).toBe('1.0 years')
    expect(formatDistance(100_000 * LIGHT_YEAR_KM)).toBe('100,000 light-years')
    expect(formatLightTime(100_000 * LIGHT_YEAR_KM)).toBe('100,000 years')
    expect(formatDistanceHint(100_000 * LIGHT_YEAR_KM)).toBe('100,000 years across')
  })

  it('scales across km, AU and light-years', () => {
    expect(formatDistance(12_756)).toBe('12,756 km')
    expect(formatDistance(5_000_000)).toBe('5 million km')
    expect(formatDistance(4e9)).toBe('4 billion km')
    expect(formatDistance(2.5e6 * LIGHT_YEAR_KM)).toBe('2,500,000 light-years')
    expect(formatDistance(93e9 * LIGHT_YEAR_KM)).toBe('93 billion light-years')
    expect(formatDistanceHint(149_597_870.7)).toBe('1 AU')
    expect(formatDistanceHint(500)).toBe('311 miles')
    expect(formatDistance(0)).toBe('0 km')
  })

  it('formats light crossing times from milliseconds to billions of years', () => {
    expect(formatLightTime(299_792.458 * 0.043)).toBe('43 ms')
    expect(formatLightTime(299_792.458 * 8.3)).toBe('8.3 s')
    expect(formatLightTime(299_792.458 * 300)).toBe('5.0 min')
    expect(formatLightTime(299_792.458 * 172_800)).toBe('2.0 days')
    expect(formatLightTime(2_500_000 * LIGHT_YEAR_KM)).toBe('2,500,000 years')
    expect(formatLightTime(13.8e9 * LIGHT_YEAR_KM)).toBe('13.8 billion years')
  })

  it('formats event horizon lengths compactly', () => {
    expect(formatKm(0.42)).toBe('0.420 km')
    expect(formatKm(2.953)).toBe('2.95 km')
    expect(formatKm(12_697_900)).toBe('1.27E7 km')
  })
})
