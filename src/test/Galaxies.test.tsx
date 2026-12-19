import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Galaxies } from '../sections/Galaxies'

describe('Galaxies', () => {
  it('shows the spiral tab by default and switches types on click', async () => {
    const user = userEvent.setup()
    render(<Galaxies />)

    expect(screen.getByRole('heading', { level: 2, name: /Islands of stars/ })).toBeInTheDocument()
    const tabs = screen.getAllByRole('tab')
    expect(tabs.map((tab) => tab.textContent)).toEqual([
      'Spiral',
      'Elliptical',
      'Lenticular',
      'Irregular',
    ])
    expect(screen.getByRole('tab', { name: 'Spiral' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Spiral galaxies')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Whirlpool (M51) · Andromeda (M31) · Milky Way')

    await user.click(screen.getByRole('tab', { name: 'Elliptical' }))
    expect(screen.getByRole('tab', { name: 'Elliptical' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tab', { name: 'Spiral' })).toHaveAttribute('aria-selected', 'false')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Elliptical galaxies')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('M87 (Virgo A) · Messier 32 · IC 1101')

    await user.click(screen.getByRole('tab', { name: 'Irregular' }))
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Irregular galaxies')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Large Magellanic Cloud')
  })

  it('supports roving focus with arrow, Home and End keys', async () => {
    const user = userEvent.setup()
    render(<Galaxies />)

    const spiral = screen.getByRole('tab', { name: 'Spiral' })
    spiral.focus()
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Elliptical' })).toHaveFocus()
    expect(screen.getByRole('tab', { name: 'Elliptical' })).toHaveAttribute('aria-selected', 'true')

    await user.keyboard('{End}')
    expect(screen.getByRole('tab', { name: 'Irregular' })).toHaveFocus()
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Irregular galaxies')

    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Spiral' })).toHaveFocus()
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Spiral galaxies')

    await user.keyboard('{ArrowLeft}')
    expect(screen.getByRole('tab', { name: 'Irregular' })).toHaveFocus()

    await user.keyboard('{Home}')
    expect(screen.getByRole('tab', { name: 'Spiral' })).toHaveFocus()
    expect(screen.getByRole('tab', { name: 'Spiral' })).toHaveAttribute('tabindex', '0')
    expect(screen.getByRole('tab', { name: 'Elliptical' })).toHaveAttribute('tabindex', '-1')
  })

  it('renders the Milky Way schematic and its facts', () => {
    render(<Galaxies />)

    const milkyWay = document.getElementById('milky-way')
    expect(milkyWay).not.toBeNull()
    const scope = within(milkyWay as HTMLElement)
    expect(scope.getByRole('heading', { name: /A barred spiral/ })).toBeInTheDocument()
    expect(scope.getByText(/roughly 26,000 light-years from the centre/)).toBeInTheDocument()
    expect(
      scope.getByRole('img', { name: /Top-down schematic of the Milky Way/ }),
    ).toBeInTheDocument()
    expect(scope.getByText(/Sgr A\* · 4\.3M M☉/)).toBeInTheDocument()
  })

  it('builds image cards for the field gallery and falls back to a glyph for Triangulum', () => {
    render(<Galaxies />)

    const andromeda = document.getElementById('galaxy-andromeda')
    expect(andromeda).not.toBeNull()
    expect(within(andromeda as HTMLElement).getByRole('img')).toHaveAttribute(
      'src',
      '/images/andromeda.webp',
    )
    expect(within(andromeda as HTMLElement).getByRole('heading', { name: 'Andromeda' })).toBeInTheDocument()

    const triangulum = document.getElementById('galaxy-triangulum')
    expect(triangulum).not.toBeNull()
    const triangulumScope = within(triangulum as HTMLElement)
    expect(triangulumScope.getByRole('heading', { name: 'Triangulum' })).toBeInTheDocument()
    expect(
      triangulumScope.getByRole('img', { name: /Schematic of a spiral galaxy/ }),
    ).toBeInTheDocument()
    expect(triangulumScope.queryByRole('img', { name: /Triangulum/i })).not.toBeInTheDocument()

    for (const id of ['whirlpool', 'sombrero', 'm87', 'antennae']) {
      expect(document.getElementById(`galaxy-${id}`)).not.toBeNull()
    }
  })

  it('links to the NASA galaxy source', () => {
    render(<Galaxies />)
    const link = screen.getByRole('link', { name: /NASA Science — Galaxies/i })
    expect(link).toHaveAttribute('href', 'https://science.nasa.gov/universe/galaxies/')
    expect(link).toHaveAttribute('target', '_blank')
  })
})
