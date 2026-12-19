import { describe, expect, it } from 'vitest'
import { act, render, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { NEBULAE, NOTABLE_EXOPLANETS, TRAPPIST_SYSTEM } from '../data/deepspace'
import { emitFocus } from '../lib/focusEvents'
import { DeepSpace } from '../sections/DeepSpace'

function byId(id: string) {
  const element = document.getElementById(id)
  if (!element) throw new Error(`missing #${id}`)
  return element
}

function nebula(id: string) {
  const found = NEBULAE.find((item) => item.id === id)
  if (!found) throw new Error(`missing nebula ${id}`)
  return found
}

describe('DeepSpace — nebula gallery', () => {
  it('starts on the Carina Nebula and switches plates on click', async () => {
    const user = userEvent.setup()
    render(<DeepSpace />)

    const gallery = within(byId('nebula-gallery'))
    expect(gallery.getByRole('heading', { level: 3, name: /Clouds where stars are/ })).toBeInTheDocument()
    expect(gallery.getByRole('heading', { level: 4 })).toHaveTextContent('Carina Nebula')
    expect(gallery.getByText(nebula('carina').description)).toBeInTheDocument()
    expect(gallery.getByText('NASA, ESA, CSA, STScI')).toBeInTheDocument()
    expect(gallery.getByText('Plate 01 / 04')).toBeInTheDocument()

    const selector = gallery.getByRole('group', { name: 'Choose a nebula' })
    const buttons = within(selector).getAllByRole('button')
    expect(buttons).toHaveLength(4)
    expect(buttons[0]).toHaveAttribute('aria-pressed', 'true')

    await user.click(within(selector).getByRole('button', { name: /Orion Nebula/ }))
    expect(gallery.getByRole('heading', { level: 4 })).toHaveTextContent('Orion Nebula')
    expect(gallery.getByText(nebula('orion').description)).toBeInTheDocument()
    expect(gallery.getByText('Plate 02 / 04')).toBeInTheDocument()
    expect(within(selector).getByRole('button', { name: /Orion Nebula/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(within(selector).getByRole('button', { name: /Carina Nebula/ })).toHaveAttribute(
      'aria-pressed',
      'false',
    )

    await user.click(within(selector).getByRole('button', { name: /Helix Nebula/ }))
    expect(gallery.getByRole('heading', { level: 4 })).toHaveTextContent('Helix Nebula')
    expect(gallery.getByText(/one of the closest planetary nebulae/i)).toBeInTheDocument()
  })

  it('follows nebula focus events from search', () => {
    render(<DeepSpace />)
    const gallery = within(byId('nebula-gallery'))

    act(() => emitFocus({ kind: 'nebula', id: 'crab' }))
    expect(gallery.getByRole('heading', { level: 4 })).toHaveTextContent('Crab Nebula')
    expect(gallery.getByText(nebula('crab').description)).toBeInTheDocument()
    expect(gallery.getByText('Plate 04 / 04')).toBeInTheDocument()

    act(() => emitFocus({ kind: 'planet', id: 'crab' }))
    expect(gallery.getByRole('heading', { level: 4 })).toHaveTextContent('Crab Nebula')

    act(() => emitFocus({ kind: 'nebula', id: 'not-a-nebula' }))
    expect(gallery.getByRole('heading', { level: 4 })).toHaveTextContent('Crab Nebula')
  })
})

describe('DeepSpace — TRAPPIST-1', () => {
  it('opens on planet e in the habitable zone and switches planets', async () => {
    const user = userEvent.setup()
    render(<DeepSpace />)
    const system = within(byId('trappist'))

    expect(system.getByRole('heading', { level: 4 })).toHaveTextContent('TRAPPIST-1 e')
    expect(system.getByText('In the habitable zone')).toBeInTheDocument()
    expect(system.getByText('251 K')).toBeInTheDocument()
    expect(system.getByText('0.0293 AU')).toBeInTheDocument()
    expect(system.getByText('6.10 days')).toBeInTheDocument()
    expect(system.getByText('0.92 R⊕')).toBeInTheDocument()

    const group = system.getByRole('group', { name: 'Choose a TRAPPIST-1 planet' })
    expect(within(group).getAllByRole('button')).toHaveLength(TRAPPIST_SYSTEM.planets.length)

    await user.click(within(group).getByRole('button', { name: 'TRAPPIST-1 b' }))
    expect(system.getByRole('heading', { level: 4 })).toHaveTextContent('TRAPPIST-1 b')
    expect(system.getByText('Outside the habitable zone')).toBeInTheDocument()
    expect(system.getByText('400 K')).toBeInTheDocument()
    expect(within(group).getByRole('button', { name: 'TRAPPIST-1 b' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )

    await user.click(within(group).getByRole('button', { name: 'TRAPPIST-1 f' }))
    expect(system.getByRole('heading', { level: 4 })).toHaveTextContent('TRAPPIST-1 f')
    expect(system.getByText('In the habitable zone')).toBeInTheDocument()
    expect(system.getByText('219 K')).toBeInTheDocument()
  })

  it('supports orbit hotspots and focus events', () => {
    render(<DeepSpace />)
    const system = within(byId('trappist'))

    expect(
      system.getByRole('img', { name: /Top-down schematic of the TRAPPIST-1 system/ }),
    ).toBeInTheDocument()

    act(() => emitFocus({ kind: 'trappist', id: 'g' }))
    expect(system.getByRole('heading', { level: 4 })).toHaveTextContent('TRAPPIST-1 g')
    expect(system.getByText('199 K')).toBeInTheDocument()

    act(() => emitFocus({ kind: 'star', id: 'g' }))
    expect(system.getByRole('heading', { level: 4 })).toHaveTextContent('TRAPPIST-1 g')

    act(() => emitFocus({ kind: 'trappist', id: 'unknown' }))
    expect(system.getByRole('heading', { level: 4 })).toHaveTextContent('TRAPPIST-1 g')

    const hotspot = system.getByRole('button', { name: /Orbit marker TRAPPIST-1 h/ })
    act(() => hotspot.click())
    expect(system.getByRole('heading', { level: 4 })).toHaveTextContent('TRAPPIST-1 h')
    expect(system.getByText('171 K')).toBeInTheDocument()
  })
})

describe('DeepSpace — exoplanets, structures and Webb', () => {
  it('lists notable exoplanets and the total confirmed count', () => {
    render(<DeepSpace />)
    const section = within(byId('exoplanets'))

    for (const planet of NOTABLE_EXOPLANETS) {
      expect(section.getByRole('heading', { level: 4, name: planet.name })).toBeInTheDocument()
    }
    expect(section.getByText('6,000+')).toBeInTheDocument()
    expect(section.getByRole('link', { name: /NASA Exoplanets/ })).toHaveAttribute(
      'href',
      'https://science.nasa.gov/exoplanets/',
    )
  })

  it('renders the cosmic web schematic alongside the structures table', () => {
    render(<DeepSpace />)
    const section = within(byId('cosmic-structures'))

    expect(section.getByRole('img', { name: /Schematic of the cosmic web/ })).toBeInTheDocument()
    for (const name of [
      'The cosmic web',
      'Laniakea Supercluster',
      'Boötes Void',
      'Hercules–Corona Borealis Great Wall',
      'Cosmic microwave background',
    ]) {
      expect(section.getByRole('heading', { level: 4, name })).toBeInTheDocument()
    }
    expect(section.getByText('380,000 yrs')).toBeInTheDocument()
  })

  it('presents the James Webb discoveries with images, dates and sources', () => {
    render(<DeepSpace />)
    const section = within(byId('jwst-discoveries'))

    expect(section.getAllByRole('img')).toHaveLength(2)
    expect(
      section.getByRole('heading', { level: 4, name: 'Webb’s First Deep Field' }),
    ).toBeInTheDocument()
    expect(
      section.getByRole('heading', { level: 4, name: 'The Cosmic Cliffs of Carina' }),
    ).toBeInTheDocument()
    expect(
      section.getByRole('heading', { level: 4, name: 'Carbon dioxide on a distant world' }),
    ).toBeInTheDocument()
    expect(
      section.getByRole('heading', {
        level: 4,
        name: 'A galaxy from 290 million years after the Big Bang',
      }),
    ).toBeInTheDocument()
    expect(section.getByText(/JADES-GS-z14-0 broke the distance record/)).toBeInTheDocument()

    const links = section.getAllByRole('link', { name: /NASA — Webb/ })
    expect(links).toHaveLength(5)
    for (const link of links) {
      expect(link).toHaveAttribute('target', '_blank')
      expect(link.getAttribute('rel')).toContain('noopener')
    }
  })
})
