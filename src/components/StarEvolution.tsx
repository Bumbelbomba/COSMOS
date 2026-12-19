import { useState } from 'react'
import type { KeyboardEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { EVOLUTION_PATHS } from '../data/stars'
import type { EvolutionPath } from '../data/stars'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

export function StarEvolution() {
  const [activeId, setActiveId] = useState<EvolutionPath['id']>('sunlike')
  const reduce = useReducedMotion()
  const active = EVOLUTION_PATHS.find((path) => path.id === activeId) ?? EVOLUTION_PATHS[0]

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = -1
    if (event.key === 'ArrowRight') next = (index + 1) % EVOLUTION_PATHS.length
    else if (event.key === 'ArrowLeft') next = (index - 1 + EVOLUTION_PATHS.length) % EVOLUTION_PATHS.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = EVOLUTION_PATHS.length - 1
    if (next === -1) return
    event.preventDefault()
    const nextPath = EVOLUTION_PATHS[next]
    setActiveId(nextPath.id)
    document.getElementById(`evolution-tab-${nextPath.id}`)?.focus()
  }

  return (
    <div id="stellar-evolution" className="scroll-mt-28">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-gold">
            Stellar life cycles
          </p>
          <h3 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-medium leading-none tracking-[-0.035em] text-starlight">
            A star’s fate is written in its{' '}
            <span className="serif-accent font-normal text-gold-bright">mass.</span>
          </h3>
        </div>
        <div
          role="tablist"
          aria-label="Stellar evolution paths by mass"
          className="flex flex-wrap gap-1.5 self-start rounded-full border border-white/10 bg-void/50 p-1 lg:self-auto"
        >
          {EVOLUTION_PATHS.map((path, index) => {
            const isActive = path.id === activeId
            return (
              <button
                key={path.id}
                id={`evolution-tab-${path.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`evolution-panel-${path.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveId(path.id)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
                className={`relative rounded-full px-4 py-2.5 text-xs transition-colors duration-300 ${
                  isActive ? 'text-void' : 'text-mist hover:text-starlight'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="evolution-tab-pill"
                    className="absolute inset-0 rounded-full bg-gold"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative font-medium">{path.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="glass-deep mt-8 overflow-hidden rounded-[1.75rem] p-5 sm:p-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            id={`evolution-panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`evolution-tab-${active.id}`}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-white/[0.08] pb-6">
              <p className="max-w-2xl text-[0.95rem] leading-relaxed text-mist">{active.summary}</p>
              <p className="rounded-full border border-gold/30 bg-gold/[0.08] px-3.5 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-gold-bright">
                {active.mass}
              </p>
            </div>

            <ol className="mt-7 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {active.stages.map((stage, index) => (
                <li key={stage.name} className="relative flex flex-col">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 rounded-full"
                      style={{
                        backgroundColor: stage.color,
                        boxShadow: `0 0 16px ${stage.color}, 0 0 3px ${stage.color}`,
                      }}
                    />
                    <span className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-mist/45">
                      Stage {String(index + 1).padStart(2, '0')}
                    </span>
                    {index < active.stages.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="ml-auto hidden h-px flex-1 bg-gradient-to-r from-white/20 to-transparent xl:block"
                      />
                    )}
                  </div>
                  <h4 className="mt-4 font-display text-xl font-medium leading-tight tracking-[-0.025em] text-starlight">
                    {stage.name}
                  </h4>
                  <p className="mt-1.5 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-gold/80">
                    {stage.duration}
                  </p>
                  <p className="mt-3 text-[0.88rem] leading-relaxed text-mist">{stage.text}</p>
                </li>
              ))}
            </ol>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
