import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'

function section(id: string) {
  const element = document.getElementById(id)
  if (!element) throw new Error(`missing section #${id}`)
  return element
}

describe('App integration', () => {
  it('renders every atlas chapter inside the main landmark', () => {
    render(<App />)

    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute(
      'href',
      '#main-content',
    )
    const main = screen.getByRole('main')
    expect(main).toHaveAttribute('id', 'main-content')

    expect(within(main).getByRole('heading', { level: 1, name: /The universe/ })).toBeInTheDocument()
    for (const id of ['home', 'solar-system', 'galaxies', 'black-holes', 'stars', 'deep-space']) {
      expect(section(id)).toBeInTheDocument()
      expect(main.contains(section(id))).toBe(true)
    }

    expect(
      within(main).getByRole('heading', { level: 2, name: /Nine worlds/ }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { level: 2, name: /Islands of stars/ }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { level: 2, name: /Where gravity/ }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { level: 2, name: /The universe’s/ }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { level: 2, name: /Beyond the/ }),
    ).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('toggles the search overlay with Ctrl+K and Meta+K', () => {
    render(<App />)
    expect(screen.queryByRole('dialog', { name: 'Search the atlas' })).not.toBeInTheDocument()

    fireEvent.keyDown(window, { key: 'k', ctrlKey: true })
    expect(screen.getByRole('dialog', { name: 'Search the atlas' })).toBeInTheDocument()

    fireEvent.keyDown(window, { key: 'k', ctrlKey: true })
    expect(screen.queryByRole('dialog', { name: 'Search the atlas' })).not.toBeInTheDocument()

    fireEvent.keyDown(window, { key: 'K', metaKey: true })
    expect(screen.getByRole('dialog', { name: 'Search the atlas' })).toBeInTheDocument()

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog', { name: 'Search the atlas' })).not.toBeInTheDocument()
  })

  it('jumps from search to the matching planet dossier', async () => {
    const user = userEvent.setup()
    render(<App />)

    const detail = () => within(section('planet-detail'))
    expect(detail().getByRole('heading', { level: 3, name: 'Earth' })).toBeInTheDocument()

    const searchButton = screen.getAllByRole('button', { name: 'Search the atlas' })[0]
    await user.click(searchButton)
    const dialog = screen.getByRole('dialog', { name: 'Search the atlas' })
    await user.type(within(dialog).getByRole('combobox'), 'saturn')
    await user.click(within(dialog).getAllByRole('option')[0])

    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: 'Search the atlas' })).not.toBeInTheDocument()
    })
    await waitFor(() => {
      expect(detail().getByRole('heading', { level: 3, name: 'Saturn' })).toBeInTheDocument()
    })
    expect(within(section('planet-detail')).getByText(/274 confirmed/)).toBeInTheDocument()
  })
})
