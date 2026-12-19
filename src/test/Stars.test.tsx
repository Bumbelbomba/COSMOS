import { describe, expect, it } from 'vitest'
import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HRDiagram } from '../components/HRDiagram'
import { StarEvolution } from '../components/StarEvolution'
import { emitFocus } from '../lib/focusEvents'

function selectedStarCard() {
  const heading = screen.getByRole('heading', { level: 4 })
  return heading.closest('div') as HTMLElement
}

describe('HRDiagram', () => {
  it('starts on the Sun with real temperature, luminosity and mass', () => {
    render(<HRDiagram />)

    expect(screen.getByRole('button', { name: 'Select Sun' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('heading', { level: 4, name: 'Sun' })).toBeInTheDocument()
    expect(screen.getByText('G2 V · Main sequence')).toBeInTheDocument()
    expect(screen.getByText('5,772 K')).toBeInTheDocument()
    expect(screen.getAllByText('1 × Sun')).toHaveLength(2)
    expect(selectedStarCard()).toHaveTextContent('Our home star')
  })

  it('selects stars on the chart and from the chip list', async () => {
    const user = userEvent.setup()
    render(<HRDiagram />)

    for (const star of ['Spica', 'Rigel', 'Sirius A', 'Vega', 'Polaris Aa', 'Sun', 'Aldebaran', 'Betelgeuse', 'Proxima Centauri', 'Sirius B']) {
      expect(screen.getByRole('button', { name: `Select ${star}` })).toBeInTheDocument()
    }

    await user.click(screen.getByRole('button', { name: 'Select Betelgeuse' }))
    expect(screen.getByRole('heading', { level: 4, name: 'Betelgeuse' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Select Betelgeuse' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(screen.getByText('3,600 K')).toBeInTheDocument()
    expect(screen.getByText('100,000 × Sun')).toBeInTheDocument()
    expect(screen.getByText('16.5 × Sun')).toBeInTheDocument()

    const proximaChip = screen.getByRole('button', { name: 'Proxima Centauri' })
    await user.click(proximaChip)
    expect(screen.getByRole('heading', { level: 4, name: 'Proxima Centauri' })).toBeInTheDocument()
    expect(screen.getByText('3,042 K')).toBeInTheDocument()
    expect(screen.getByText('0.0017 × Sun')).toBeInTheDocument()
  })

  it('updates from star focus events and ignores other kinds', () => {
    render(<HRDiagram />)

    act(() => emitFocus({ kind: 'star', id: 'sirius-a' }))
    expect(screen.getByRole('heading', { level: 4, name: 'Sirius A' })).toBeInTheDocument()
    expect(screen.getByText('9,940 K')).toBeInTheDocument()
    expect(screen.getByText('25 × Sun')).toBeInTheDocument()
    expect(screen.getByText('2.06 × Sun')).toBeInTheDocument()

    act(() => emitFocus({ kind: 'planet', id: 'sirius-a' }))
    expect(screen.getByRole('heading', { level: 4, name: 'Sirius A' })).toBeInTheDocument()

    act(() => emitFocus({ kind: 'star', id: 'not-in-chart' }))
    expect(screen.getByRole('heading', { level: 4, name: 'Sirius A' })).toBeInTheDocument()
  })
})

describe('StarEvolution', () => {
  it('starts on the Sun-like path and switches mass paths on click', async () => {
    const user = userEvent.setup()
    render(<StarEvolution />)

    expect(screen.getByRole('tab', { name: 'Sun-like star' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('≈ 0.3 – 8 M☉')
    for (const stage of ['Main sequence', 'Red giant', 'Planetary nebula', 'White dwarf']) {
      expect(screen.getByRole('tabpanel')).toHaveTextContent(stage)
    }

    await user.click(screen.getByRole('tab', { name: 'Massive star' }))
    expect(screen.getByRole('tabpanel')).toHaveTextContent('≈ 8 – 25 M☉')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Core-collapse supernova')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Neutron star')

    await user.click(screen.getByRole('tab', { name: 'Very massive star' }))
    expect(screen.getByRole('tabpanel')).toHaveTextContent('≈ 25 M☉ and above')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Black hole')
  })

  it('supports keyboard tab navigation', async () => {
    const user = userEvent.setup()
    render(<StarEvolution />)

    screen.getByRole('tab', { name: 'Sun-like star' }).focus()
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Massive star' })).toHaveFocus()
    expect(screen.getByRole('tab', { name: 'Massive star' })).toHaveAttribute('aria-selected', 'true')

    await user.keyboard('{ArrowLeft}')
    expect(screen.getByRole('tab', { name: 'Sun-like star' })).toHaveFocus()

    await user.keyboard('{ArrowLeft}')
    expect(screen.getByRole('tab', { name: 'Very massive star' })).toHaveFocus()

    await user.keyboard('{Home}')
    expect(screen.getByRole('tab', { name: 'Sun-like star' })).toHaveFocus()
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Planetary nebula')

    await user.keyboard('{End}')
    expect(screen.getByRole('tab', { name: 'Very massive star' })).toHaveFocus()
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Black hole')
  })
})
