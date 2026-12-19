import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {
  BlackHoleCalculator,
  formatHorizonKm,
  formatHorizonLightTime,
  formatHorizonMass,
} from '../components/BlackHoleCalculator'

describe('black hole formatting helpers', () => {
  it('formats masses across ten orders of magnitude', () => {
    expect(formatHorizonMass(1)).toBe('1.00 M☉')
    expect(formatHorizonMass(4300)).toBe('4.3 thousand M☉')
    expect(formatHorizonMass(4.3e6)).toBe('4.30 million M☉')
    expect(formatHorizonMass(6.5e9)).toBe('6.50 billion M☉')
  })

  it('formats Schwarzschild radii in km', () => {
    expect(formatHorizonKm(2.953)).toBe('2.95 km')
    expect(formatHorizonKm(29530)).toBe('29,530 km')
    expect(formatHorizonKm(12_697_900)).toBe('12.70 million km')
    expect(formatHorizonKm(19_194_500_000)).toBe('19.19 billion km')
  })

  it('formats light crossing times from microseconds to hours', () => {
    expect(formatHorizonLightTime(2.953)).toBe('9.85 microseconds')
    expect(formatHorizonLightTime(599.585)).toBe('2.00 milliseconds')
    expect(formatHorizonLightTime(12_697_900)).toBe('42.4 seconds')
    expect(formatHorizonLightTime(19_194_500_000)).toBe('17.8 hours')
  })
})

describe('BlackHoleCalculator', () => {
  it('opens on Sagittarius A* with the expected Schwarzschild radius', () => {
    render(<BlackHoleCalculator />)

    expect(screen.getByTestId('bh-mass')).toHaveTextContent('4.30 million M☉')
    // r = 2.953 km × 4.3 million ≈ 12.70 million km ≈ 0.0849 AU
    expect(screen.getByTestId('bh-radius-km')).toHaveTextContent('12.70 million km')
    expect(screen.getByTestId('bh-radius-au')).toHaveTextContent('0.0849 AU')
    expect(screen.getByTestId('bh-light-time')).toHaveTextContent('42.4 seconds')
    expect(screen.getByRole('button', { name: 'Sgr A*' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('computes a one-solar-mass black hole from a preset', async () => {
    const user = userEvent.setup()
    render(<BlackHoleCalculator />)

    await user.click(screen.getByRole('button', { name: '1 M☉' }))
    expect(screen.getByTestId('bh-mass')).toHaveTextContent('1.00 M☉')
    expect(screen.getByTestId('bh-radius-km')).toHaveTextContent('2.95 km')
    expect(screen.getByTestId('bh-light-time')).toHaveTextContent('9.85 microseconds')
    expect(screen.getByText(/smaller than Earth/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '1 M☉' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Sgr A*' })).toHaveAttribute('aria-pressed', 'false')
  })

  it('computes M87* from a preset', async () => {
    const user = userEvent.setup()
    render(<BlackHoleCalculator />)

    await user.click(screen.getByRole('button', { name: 'M87*' }))
    expect(screen.getByTestId('bh-mass')).toHaveTextContent('6.50 billion M☉')
    expect(screen.getByTestId('bh-radius-km')).toHaveTextContent('19.19 billion km')
    expect(screen.getByTestId('bh-radius-au')).toHaveTextContent('128.31 AU')
    expect(screen.getByTestId('bh-light-time')).toHaveTextContent('17.8 hours')
    expect(screen.getByText(/wider than Neptune/)).toBeInTheDocument()
  })

  it('updates live from the logarithmic mass slider', () => {
    render(<BlackHoleCalculator />)
    const slider = screen.getByRole('slider', { name: /Black hole mass/i })
    expect(slider).toHaveAttribute('min', '0')
    expect(slider).toHaveAttribute('max', '10.3')

    fireEvent.change(slider, { target: { value: '0' } })
    expect(screen.getByTestId('bh-radius-km')).toHaveTextContent('2.95 km')
    expect(screen.getByTestId('bh-mass')).toHaveTextContent('1.00 M☉')

    fireEvent.change(slider, { target: { value: '6' } })
    expect(screen.getByTestId('bh-mass')).toHaveTextContent('1.00 million M☉')
    // 2.953 × 10^6 km ≈ 2.95 million km
    expect(screen.getByTestId('bh-radius-km')).toHaveTextContent('2.95 million km')

    fireEvent.change(slider, { target: { value: '10.3' } })
    expect(screen.getByTestId('bh-mass')).toHaveTextContent('19.95 billion M☉')
    expect(screen.getByText(/wider than Neptune/)).toBeInTheDocument()
    expect(slider).toHaveAttribute('aria-valuetext', expect.stringContaining('billion km'))
  })
})
