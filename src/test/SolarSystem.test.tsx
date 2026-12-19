import { describe, expect, it } from 'vitest'
import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { PLANET_BY_ID } from '../data/planets'
import { emitFocus } from '../lib/focusEvents'
import { SolarSystem } from '../sections/SolarSystem'

function detail() {
  const element = document.getElementById('planet-detail')
  if (!element) throw new Error('planet detail panel missing')
  return within(element)
}

describe('SolarSystem', () => {
  it('starts on Earth and shows its dossier facts', () => {
    render(<SolarSystem />)
    expect(screen.getByRole('heading', { level: 2, name: /Nine worlds/ })).toBeInTheDocument()
    expect(detail().getByRole('heading', { level: 3, name: 'Earth' })).toBeInTheDocument()
    expect(detail().getByText(PLANET_BY_ID.earth.tagline)).toBeInTheDocument()
    expect(detail().getByText(PLANET_BY_ID.earth.fact)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Earth' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Select Earth' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('selects a world from the pill selector and from the orrery', async () => {
    const user = userEvent.setup()
    render(<SolarSystem />)

    await user.click(screen.getByRole('button', { name: 'Mars' }))
    expect(detail().getByRole('heading', { level: 3, name: 'Mars' })).toBeInTheDocument()
    expect(detail().getByText(PLANET_BY_ID.mars.tagline)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Mars' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Earth' })).toHaveAttribute('aria-pressed', 'false')

    await user.click(screen.getByRole('button', { name: 'Select Saturn' }))
    expect(detail().getByRole('heading', { level: 3, name: 'Saturn' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Saturn' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('expands the full dossier with nine measurements and three field notes', async () => {
    const user = userEvent.setup()
    render(<SolarSystem />)

    const toggle = screen.getByRole('button', { name: /Open full dossier/i })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText('Field notes')).not.toBeInTheDocument()

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(toggle).toHaveTextContent('Hide full dossier')
    expect(screen.getByText('Field notes')).toBeInTheDocument()
    expect(document.querySelectorAll('#planet-detail dt')).toHaveLength(9)
    const earth = PLANET_BY_ID.earth
    for (const value of [
      earth.diameter,
      earth.distance,
      earth.orbit,
      earth.day,
      earth.moons,
      earth.gravity,
      earth.temperature,
      earth.composition,
      earth.atmosphere,
    ]) {
      expect(detail().getByText(value)).toBeInTheDocument()
    }
    for (const highlight of earth.highlights) {
      expect(detail().getByText(highlight)).toBeInTheDocument()
    }

    await user.click(screen.getByRole('button', { name: 'Jupiter' }))
    expect(detail().getByRole('heading', { level: 3, name: 'Jupiter' })).toBeInTheDocument()
    expect(detail().getByText(PLANET_BY_ID.jupiter.gravity)).toBeInTheDocument()
    expect(screen.getByText('Field notes')).toBeInTheDocument()

    await user.click(toggle)
    expect(screen.queryByText('Field notes')).not.toBeInTheDocument()
  })

  it('pauses and resumes the orrery animation', async () => {
    const user = userEvent.setup()
    render(<SolarSystem />)

    const map = screen.getByRole('group', { name: 'Animated schematic of the Solar System' })
    expect(map).toHaveAttribute('data-paused', 'false')

    const pause = screen.getByRole('button', { name: 'Pause orbits' })
    expect(pause).toHaveAttribute('aria-pressed', 'false')
    await user.click(pause)
    expect(map).toHaveAttribute('data-paused', 'true')
    expect(screen.getByRole('button', { name: 'Resume orbits' })).toHaveAttribute('aria-pressed', 'true')

    await user.click(screen.getByRole('button', { name: 'Resume orbits' }))
    expect(map).toHaveAttribute('data-paused', 'false')
  })

  it('reacts to search focus requests for planets and ignores other kinds', () => {
    render(<SolarSystem />)

    act(() => emitFocus({ kind: 'planet', id: 'neptune' }))
    expect(detail().getByRole('heading', { level: 3, name: 'Neptune' })).toBeInTheDocument()

    act(() => emitFocus({ kind: 'star', id: 'sun' }))
    expect(detail().getByRole('heading', { level: 3, name: 'Neptune' })).toBeInTheDocument()

    act(() => emitFocus({ kind: 'planet', id: 'not-a-planet' }))
    expect(detail().getByRole('heading', { level: 3, name: 'Neptune' })).toBeInTheDocument()

    act(() => emitFocus({ kind: 'planet', id: 'sun' }))
    expect(detail().getByRole('heading', { level: 3, name: 'The Sun' })).toBeInTheDocument()
  })
})
