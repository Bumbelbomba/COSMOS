import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, Search, X } from 'lucide-react'
import { SECTIONS } from '../data/navigation'
import { useActiveSection } from '../hooks/useActiveSection'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { BrandMark } from './BrandMark'

const SECTION_IDS = SECTIONS.map((section) => section.id)
const SHORTCUT =
  typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘K' : 'Ctrl K'

interface NavbarProps {
  onOpenSearch: () => void
}

export function Navbar({ onOpenSearch }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)
  const menuRef = useRef<HTMLDivElement>(null)
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  useFocusTrap(menuOpen, menuRef, closeMenu, '[data-menu-link]')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const openSearchFromMenu = () => {
    setMenuOpen(false)
    onOpenSearch()
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || menuOpen
            ? 'border-b border-white/[0.07] bg-void/75 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-[4.4rem] max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="#home"
            aria-label="COSMOS — back to the beginning"
            className="rounded-sm transition-opacity hover:opacity-85"
          >
            <BrandMark />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
            {SECTIONS.map((section) => {
              const isActive = active === section.id
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-[0.82rem] tracking-[-0.005em] transition-colors duration-300 ${
                    isActive ? 'text-starlight' : 'text-mist hover:text-starlight'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full border border-gold/25 bg-gold/[0.08]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative flex items-baseline gap-1.5">
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] text-gold/75">
                      {section.index}
                    </span>
                    {section.label}
                  </span>
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search the atlas"
              aria-keyshortcuts="Meta+K Control+K"
              className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-mist transition-colors duration-300 hover:border-gold/40 hover:text-starlight"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden rounded border border-white/10 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[0.58rem] text-mist/80 md:inline">
                {SHORTCUT}
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-starlight transition-colors hover:border-gold/40 lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            tabIndex={-1}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[80] flex flex-col bg-void/96 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex h-[4.4rem] items-center justify-between px-5 sm:px-8">
              <BrandMark />
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-starlight"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center overflow-y-auto px-5 py-6 sm:px-8">
              {SECTIONS.map((section, index) => (
                <motion.a
                  key={section.id}
                  data-menu-link
                  href={`#${section.id}`}
                  onClick={closeMenu}
                  aria-current={active === section.id ? 'location' : undefined}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + index * 0.045, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex items-baseline gap-4 border-b border-white/[0.07] py-4"
                >
                  <span className="font-mono text-[0.64rem] tracking-[0.14em] text-gold/75">
                    {section.index}
                  </span>
                  <span
                    className={`font-display text-[clamp(1.9rem,8vw,2.6rem)] font-medium tracking-[-0.03em] ${
                      active === section.id ? 'text-gold-bright' : 'text-starlight'
                    }`}
                  >
                    {section.label}
                  </span>
                  <ArrowUpRight
                    className="ml-auto h-4 w-4 text-mist/40 transition-colors group-hover:text-gold"
                    aria-hidden="true"
                  />
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4 px-5 pb-8 sm:px-8">
              <button
                type="button"
                onClick={openSearchFromMenu}
                className="flex w-full items-center justify-between rounded-full border border-gold/30 bg-gold/[0.08] px-5 py-3.5 text-sm text-gold-bright"
              >
                <span className="flex items-center gap-2.5">
                  <Search className="h-4 w-4" aria-hidden="true" />
                  Search the atlas
                </span>
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-gold/70">
                  {SHORTCUT}
                </span>
              </button>
              <p className="text-center font-mono text-[0.58rem] uppercase tracking-[0.22em] text-mist/45">
                Data &amp; imagery · NASA · ESA · EHT
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
