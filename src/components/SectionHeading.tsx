import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  index: string
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  className?: string
}

export function SectionHeading({ index, eyebrow, title, description, className = '' }: SectionHeadingProps) {
  return (
    <div className={`relative ${className}`}>
      <Reveal>
        <p className="flex items-center gap-3 font-mono text-[0.66rem] uppercase tracking-[0.28em] text-gold">
          <span>{index}</span>
          <span aria-hidden="true" className="h-px w-10 bg-gold/45" />
          <span>{eyebrow}</span>
        </p>
      </Reveal>
      <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
        <Reveal delay={0.05} className="lg:col-span-8">
          <h2 className="text-balance font-display text-[clamp(2.4rem,5.4vw,4.9rem)] font-medium leading-[0.98] tracking-[-0.035em] text-starlight">
            {title}
          </h2>
        </Reveal>
        {description ? (
          <Reveal delay={0.12} className="lg:col-span-4 lg:pb-1.5">
            <p className="max-w-md text-[0.98rem] leading-relaxed text-mist lg:ml-auto">{description}</p>
          </Reveal>
        ) : null}
      </div>
    </div>
  )
}
