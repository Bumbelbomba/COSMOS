const AU_KM = 149_597_870.7

/** A light-year in km: the distance light travels in one Julian year (365.25 days). */
export const LIGHT_YEAR_KM = 299_792.458 * 31_557_600

const LY_KM = LIGHT_YEAR_KM

/** Human-readable distance for the cosmic scale explorer. */
export function formatDistance(km: number): string {
  if (!Number.isFinite(km) || km <= 0) return '0 km'
  if (km < 1e6) return `${Math.round(km).toLocaleString('en-US')} km`
  if (km < 1e9) return `${(km / 1e6).toLocaleString('en-US', { maximumFractionDigits: 2 })} million km`
  if (km < 1e13) {
    return `${(km / 1e9).toLocaleString('en-US', { maximumFractionDigits: 2 })} billion km`
  }
  const ly = km / LY_KM
  if (ly < 1e9) {
    const rounded = Math.round(ly)
    return `${rounded.toLocaleString('en-US')} light-${rounded === 1 ? 'year' : 'years'}`
  }
  return `${(ly / 1e9).toLocaleString('en-US', { maximumFractionDigits: 1 })} billion light-years`
}

/** Secondary equivalent unit (AU or light-travel time). */
export function formatDistanceHint(km: number): string {
  if (km < 1e6) return `${(km / 1.609).toLocaleString('en-US', { maximumFractionDigits: 0 })} miles`
  if (km < 1e13) {
    const au = km / AU_KM
    if (au < 0.01) return `${Math.round(km / 1.609).toLocaleString('en-US')} miles`
    return `${au.toLocaleString('en-US', { maximumFractionDigits: au < 10 ? 2 : 0 })} AU`
  }
  return `${formatLightTime(km)} across`
}

/** How long light takes to cross a given distance in km. */
export function formatLightTime(km: number): string {
  const seconds = km / 299_792.458
  if (seconds < 1) return `${(seconds * 1000).toFixed(0)} ms`
  if (seconds < 90) return `${seconds.toFixed(1)} s`
  if (seconds < 5400) return `${(seconds / 60).toFixed(1)} min`
  const days = seconds / 86_400
  const years = days / 365.25
  if (seconds < 172_800) return `${(seconds / 3600).toFixed(1)} hours`
  if (years < 1 - 1e-9) return `${days.toFixed(1)} days`
  if (years < 1e9) {
    return years < 100
      ? `${years.toFixed(1)} years`
      : `${Math.round(years).toLocaleString('en-US')} years`
  }
  return `${(years / 1e9).toLocaleString('en-US', { maximumFractionDigits: 1 })} billion years`
}

/** Compact km figure with comma grouping (for event horizons). */
export function formatKm(km: number, digits = 2): string {
  if (km < 1) return `${km.toPrecision(3)} km`
  if (km < 1e6) return `${km.toLocaleString('en-US', { maximumFractionDigits: digits })} km`
  return `${km.toLocaleString('en-US', { notation: 'scientific', maximumFractionDigits: 3 })} km`
}
