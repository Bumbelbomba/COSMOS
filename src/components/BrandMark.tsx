interface BrandMarkProps {
  className?: string
  compact?: boolean
}

export function BrandMark({ className = '', compact = false }: BrandMarkProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className="h-9 w-9 shrink-0">
        <defs>
          <radialGradient id="brand-core" cx="35%" cy="28%" r="78%">
            <stop offset="0" stopColor="#fff4d9" />
            <stop offset="0.5" stopColor="#e6c58c" />
            <stop offset="1" stopColor="#8f6d3c" />
          </radialGradient>
        </defs>
        <ellipse
          cx="20"
          cy="21"
          rx="17.5"
          ry="6.2"
          stroke="#7fa9ff"
          strokeOpacity="0.65"
          strokeWidth="1.1"
          transform="rotate(-24 20 21)"
        />
        <circle cx="20" cy="20" r="8.6" fill="url(#brand-core)" />
        <circle cx="33.2" cy="11.4" r="1.7" fill="#f6dfb2" />
        <circle cx="7.2" cy="30.4" r="1" fill="#ffffff" fillOpacity="0.7" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[0.95rem] font-semibold tracking-[0.34em] text-starlight">
          COSMOS
        </span>
        {!compact && (
          <span className="mt-1.5 font-mono text-[0.52rem] uppercase tracking-[0.28em] text-mist/60">
            Universe Atlas
          </span>
        )}
      </span>
    </span>
  )
}
