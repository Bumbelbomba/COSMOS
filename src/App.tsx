import { useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { ScrollProgress } from './components/ScrollProgress'
import { SearchOverlay } from './components/SearchOverlay'
import { Starfield } from './components/Starfield'
import { BlackHoles } from './sections/BlackHoles'
import { DeepSpace } from './sections/DeepSpace'
import { Galaxies } from './sections/Galaxies'
import { Home } from './sections/Home'
import { SolarSystem } from './sections/SolarSystem'
import { Stars } from './sections/Stars'

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false)
  const openSearch = useCallback(() => setSearchOpen(true), [])
  const closeSearch = useCallback(() => setSearchOpen(false), [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen((open) => !open)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Starfield />
      <div aria-hidden="true" className="noise" />
      <ScrollProgress />
      <Navbar onOpenSearch={openSearch} />

      <main id="main-content" tabIndex={-1} className="relative z-10 overflow-x-clip outline-none">
        <Home onOpenSearch={openSearch} />
        <SolarSystem />
        <Galaxies />
        <BlackHoles />
        <Stars />
        <DeepSpace />
      </main>

      <Footer onOpenSearch={openSearch} />
      <SearchOverlay open={searchOpen} onClose={closeSearch} />
    </MotionConfig>
  )
}
