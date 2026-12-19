import type { PlanetId } from '../data/planets'

interface PlanetGlyphProps {
  id: PlanetId
  size: number
  /** Render Saturn's rings (always true for the big render, optional for tiny orrery dots). */
  withRings?: boolean
  className?: string
}

/**
 * CSS-rendered planet. Shared by the orrery, the detail panel and the selector.
 */
export function PlanetGlyph({ id, size, withRings = true, className = '' }: PlanetGlyphProps) {
  if (id === 'saturn' && withRings) {
    return (
      <span
        aria-hidden="true"
        className={`ringed-body shrink-0 ${className}`}
        style={{ width: size, height: size }}
      >
        <span className="ring ring--back" />
        <span className="body body--saturn" />
        <span className="ring ring--front" />
      </span>
    )
  }

  return (
    <span
      aria-hidden="true"
      className={`body body--${id} shrink-0 ${className}`}
      style={{ width: size, height: size }}
    />
  )
}
