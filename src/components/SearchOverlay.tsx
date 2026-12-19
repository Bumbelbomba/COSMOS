import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { motion } from 'framer-motion'
import {
  CircleDot,
  Cloud,
  Compass,
  CornerDownLeft,
  Globe,
  Network,
  Orbit,
  Search,
  Sparkles,
  Star,
  Telescope,
  X,
} from 'lucide-react'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { emitFocus } from '../lib/focusEvents'
import { SEARCH_ENTRIES, searchAtlas } from '../lib/search'
import type { SearchEntry, SearchKind } from '../lib/search'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

const QUICK_IDS = [
  'section-solar-system',
  'section-galaxies',
  'section-black-holes',
  'section-stars',
  'section-deep-space',
  'planet-jupiter',
  'planet-earth',
  'star-betelgeuse',
  'galaxy-andromeda',
  'nebula-carina',
  'trappist-e',
  'milky-way',
]

const QUICK_ENTRIES: SearchEntry[] = QUICK_IDS.map((id) =>
  SEARCH_ENTRIES.find((entry) => entry.id === id),
).filter((entry): entry is SearchEntry => Boolean(entry))

function KindIcon({ kind }: { kind: SearchKind }) {
  const className = 'h-4 w-4'
  switch (kind) {
    case 'Section':
      return <Compass className={className} aria-hidden="true" />
    case 'Planet':
      return <Orbit className={className} aria-hidden="true" />
    case 'Galaxy':
      return <Sparkles className={className} aria-hidden="true" />
    case 'Black hole':
      return <CircleDot className={className} aria-hidden="true" />
    case 'Star':
      return <Star className={className} aria-hidden="true" />
    case 'Nebula':
      return <Cloud className={className} aria-hidden="true" />
    case 'Exoplanet':
      return <Globe className={className} aria-hidden="true" />
    case 'Discovery':
      return <Telescope className={className} aria-hidden="true" />
    case 'Structure':
      return <Network className={className} aria-hidden="true" />
  }
}

function Highlight({ text, query }: { text: string; query: string }) {
  const q = query.trim()
  if (!q) return <>{text}</>
  const lower = text.toLowerCase()
  let start = lower.indexOf(q.toLowerCase())
  let length = q.length
  if (start === -1) {
    const first = q.split(/\s+/)[0] ?? ''
    start = first ? lower.indexOf(first.toLowerCase()) : -1
    length = first.length
  }
  if (start === -1 || length === 0) return <>{text}</>
  return (
    <>
      {text.slice(0, start)}
      <mark className="bg-transparent text-gold-bright">{text.slice(start, start + length)}</mark>
      {text.slice(start + length)}
    </>
  )
}

interface SearchOverlayProps {
  open: boolean
  onClose: () => void
}

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const dialogRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const chooseTimer = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (chooseTimer.current !== null) window.clearTimeout(chooseTimer.current)
    },
    [],
  )

  useFocusTrap(open, dialogRef, onClose, '#atlas-search-input')

  useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIndex(0)
    }
  }, [open])

  const results = useMemo(() => {
    if (!query.trim()) return QUICK_ENTRIES
    return searchAtlas(query, 18)
  }, [query])

  useEffect(() => {
    if (!open) return
    const id = window.setTimeout(() => {
      document.getElementById(`search-option-${activeIndex}`)?.scrollIntoView?.({ block: 'nearest' })
    }, 0)
    return () => window.clearTimeout(id)
  }, [activeIndex, open])

  const choose = useCallback(
    (entry: SearchEntry) => {
      onClose()
      if (chooseTimer.current !== null) window.clearTimeout(chooseTimer.current)
      chooseTimer.current = window.setTimeout(() => {
        chooseTimer.current = null
        const target = document.getElementById(entry.anchorId ?? entry.section) ?? document.getElementById(entry.section)
        const reduce =
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches
        target?.scrollIntoView?.({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
        if (entry.focus) emitFocus(entry.focus)
      }, 90)
    },
    [onClose],
  )

  const onInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (results.length > 0) setActiveIndex((index) => (index + 1) % results.length)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (results.length > 0) setActiveIndex((index) => (index - 1 + results.length) % results.length)
    } else if (event.key === 'Enter') {
      event.preventDefault()
      const entry = results[activeIndex]
      if (entry) choose(entry)
    }
  }

  if (!open) return null

  const searching = query.trim().length > 0
  const hasResults = results.length > 0
  const activeEntry = results[activeIndex]

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex items-start justify-center overflow-y-auto px-3 pb-10 pt-[8vh] sm:px-6 sm:pt-[11vh]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.22 }}
    >
      <button
        type="button"
        aria-label="Close search"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-void/82 backdrop-blur-md"
      />

      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Search the atlas"
        tabIndex={-1}
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.32, ease: EASE }}
        className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-[#090d1a]/96 shadow-[0_40px_140px_-30px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.03)_inset]"
      >
        <div className="flex items-center gap-3 border-b border-white/[0.07] px-4 py-3.5 sm:px-5">
          <Search className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
          <input
            ref={inputRef}
            id="atlas-search-input"
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="atlas-search-results"
            aria-autocomplete="list"
            aria-activedescendant={hasResults && activeEntry ? `search-option-${activeIndex}` : undefined}
            aria-label="Search planets, galaxies, black holes, stars, nebulae and discoveries"
            autoComplete="off"
            spellCheck={false}
            placeholder="Search planets, galaxies, black holes, stars…"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActiveIndex(0)
            }}
            onKeyDown={onInputKeyDown}
            className="min-w-0 flex-1 bg-transparent text-[1rem] text-starlight outline-none placeholder:text-mist/45"
          />
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setActiveIndex(0)
                inputRef.current?.focus()
              }}
              aria-label="Clear search"
              className="flex h-7 w-7 items-center justify-center rounded-full text-mist/70 transition-colors hover:bg-white/5 hover:text-starlight"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search dialog"
            className="hidden items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-mist/75 transition-colors hover:text-starlight sm:flex"
          >
            Esc
          </button>
        </div>

        <div className="flex items-center justify-between px-5 py-2.5 font-mono text-[0.58rem] uppercase tracking-[0.2em] text-mist/45">
          <span>{searching ? 'Search results' : 'Jump to'}</span>
          <span>
            {searching ? `${results.length} ${results.length === 1 ? 'match' : 'matches'}` : `${SEARCH_ENTRIES.length} objects indexed`}
          </span>
        </div>

        <div
          id="atlas-search-results"
          role="listbox"
          aria-label="Search results"
          className="max-h-[54vh] overflow-y-auto overscroll-contain px-2 pb-2"
        >
          {hasResults ? (
            results.map((entry, index) => {
              const isActive = index === activeIndex
              return (
                <button
                  key={entry.id}
                  id={`search-option-${index}`}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onClick={() => choose(entry)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-150 ${
                    isActive ? 'bg-white/[0.07]' : 'bg-transparent'
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isActive
                        ? 'border-gold/40 bg-gold/10 text-gold-bright'
                        : 'border-white/10 bg-white/[0.03] text-mist'
                    }`}
                  >
                    <KindIcon kind={entry.kind} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[0.92rem] font-medium text-starlight">
                      <Highlight text={entry.title} query={query} />
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-mist/80">{entry.subtitle}</span>
                  </span>
                  <span className="hidden shrink-0 rounded-full border border-white/10 px-2 py-0.5 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-mist/60 sm:block">
                    {entry.kind}
                  </span>
                  {isActive ? (
                    <CornerDownLeft className="hidden h-3.5 w-3.5 shrink-0 text-gold sm:block" aria-hidden="true" />
                  ) : null}
                </button>
              )
            })
          ) : (
            <div className="px-6 py-10 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-mist/60">
                <Search className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="font-display text-lg text-starlight">No objects match “{query.trim()}”</p>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-mist">
                Try a planet, a galaxy, a star, or a mission — for example{' '}
                <button
                  type="button"
                  className="text-gold underline decoration-gold/40 underline-offset-4"
                  onClick={() => {
                    setQuery('Jupiter')
                    setActiveIndex(0)
                    inputRef.current?.focus()
                  }}
                >
                  Jupiter
                </button>
                ,{' '}
                <button
                  type="button"
                  className="text-gold underline decoration-gold/40 underline-offset-4"
                  onClick={() => {
                    setQuery('TRAPPIST-1')
                    setActiveIndex(0)
                    inputRef.current?.focus()
                  }}
                >
                  TRAPPIST-1
                </button>{' '}
                or{' '}
                <button
                  type="button"
                  className="text-gold underline decoration-gold/40 underline-offset-4"
                  onClick={() => {
                    setQuery('event horizon')
                    setActiveIndex(0)
                    inputRef.current?.focus()
                  }}
                >
                  event horizon
                </button>
                .
              </p>
            </div>
          )}
        </div>

        <div className="hidden items-center justify-between border-t border-white/[0.07] px-5 py-3 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-mist/50 sm:flex">
          <span className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <kbd className="rounded border border-white/10 px-1.5 py-0.5">↑</kbd>
              <kbd className="rounded border border-white/10 px-1.5 py-0.5">↓</kbd>
              navigate
            </span>
            <span className="flex items-center gap-1.5">
              <kbd className="rounded border border-white/10 px-1.5 py-0.5">↵</kbd>
              open
            </span>
          </span>
          <span>Selected result scrolls to its chapter</span>
        </div>
      </motion.div>
    </motion.div>
  )
}
