import { describe, expect, it } from 'vitest'
import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BlackHoleAnatomy } from '../components/BlackHoleAnatomy'
import { BLACK_HOLE_PARTS } from '../data/blackholes'
import { emitFocus } from '../lib/focusEvents'

function part(id: string) {
  const found = BLACK_HOLE_PARTS.find((candidate) => candidate.id === id)
  if (!found) throw new Error(`missing black hole part ${id}`)
  return found
}

describe('BlackHoleAnatomy', () => {
  it('opens on the event horizon and explains every hotspot', async () => {
    const user = userEvent.setup()
    render(<BlackHoleAnatomy />)

    expect(screen.getByText(part('event-horizon').description)).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Hotspot 02: Event horizon' }),
    ).toHaveAttribute('aria-pressed', 'true')

    await user.click(screen.getByRole('button', { name: 'Hotspot 01: Singularity' }))
    expect(screen.getByText(part('singularity').description)).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Hotspot 01: Singularity' }),
    ).toHaveAttribute('aria-pressed', 'true')
    expect(
      screen.getByRole('button', { name: 'Hotspot 02: Event horizon' }),
    ).toHaveAttribute('aria-pressed', 'false')
  })

  it('selects layers from the button list', async () => {
    const user = userEvent.setup()
    render(<BlackHoleAnatomy />)

    const layers = screen.getByRole('group', { name: 'Black hole layers' })
    await user.click(within(layers).getByRole('button', { name: /Accretion disk/ }))
    expect(screen.getByText(part('accretion-disk').description)).toBeInTheDocument()
    expect(within(layers).getByRole('button', { name: /Accretion disk/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    )

    await user.click(within(layers).getByRole('button', { name: /Relativistic jets/ }))
    expect(screen.getByText(part('relativistic-jets').description)).toBeInTheDocument()
  })

  it('follows black hole focus events from search', () => {
    render(<BlackHoleAnatomy />)

    act(() => emitFocus({ kind: 'blackhole', id: 'photon-sphere' }))
    expect(screen.getByText(part('photon-sphere').description)).toBeInTheDocument()

    act(() => emitFocus({ kind: 'planet', id: 'mars' }))
    expect(screen.getByText(part('photon-sphere').description)).toBeInTheDocument()

    act(() => emitFocus({ kind: 'blackhole', id: 'unknown-part' }))
    expect(screen.getByText(part('photon-sphere').description)).toBeInTheDocument()
  })
})
