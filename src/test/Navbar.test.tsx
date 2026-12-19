import { describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Navbar } from '../components/Navbar'
import { SECTIONS } from '../data/navigation'

describe('Navbar', () => {
  it('renders numbered chapter links in the primary navigation', () => {
    render(<Navbar onOpenSearch={vi.fn()} />)

    const primary = within(screen.getByRole('navigation', { name: 'Primary' }))
    const links = primary.getAllByRole('link')
    expect(links).toHaveLength(SECTIONS.length)
    for (const [index, section] of SECTIONS.entries()) {
      expect(links[index]).toHaveAttribute('href', `#${section.id}`)
      expect(links[index]).toHaveTextContent(section.index)
      expect(links[index]).toHaveTextContent(section.label)
    }
    expect(links[0]).toHaveAttribute('aria-current', 'location')

    expect(screen.getByRole('button', { name: 'Search the atlas' })).toHaveAttribute(
      'aria-keyshortcuts',
      'Meta+K Control+K',
    )
  })

  it('calls onOpenSearch from the header search button', async () => {
    const user = userEvent.setup()
    const onOpenSearch = vi.fn()
    render(<Navbar onOpenSearch={onOpenSearch} />)

    await user.click(screen.getByRole('button', { name: 'Search the atlas' }))
    expect(onOpenSearch).toHaveBeenCalledTimes(1)
  })

  it('opens and closes the mobile menu with full chapter navigation', async () => {
    const user = userEvent.setup()
    render(<Navbar onOpenSearch={vi.fn()} />)

    const trigger = screen.getByRole('button', { name: 'Open navigation menu' })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('dialog', { name: 'Site navigation' })).not.toBeInTheDocument()

    await user.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    const dialog = screen.getByRole('dialog', { name: 'Site navigation' })
    const mobileNav = within(dialog).getByRole('navigation', { name: 'Mobile' })
    expect(within(mobileNav).getAllByRole('link')).toHaveLength(SECTIONS.length)

    await user.click(within(dialog).getByRole('button', { name: 'Close navigation menu' }))
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: 'Site navigation' })).not.toBeInTheDocument()
    })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes on Escape and focuses inside the dialog', async () => {
    const user = userEvent.setup()
    render(<Navbar onOpenSearch={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: 'Open navigation menu' }))
    const dialog = screen.getByRole('dialog', { name: 'Site navigation' })
    await waitFor(() => {
      expect(dialog.contains(document.activeElement)).toBe(true)
    })

    await user.keyboard('{Escape}')
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: 'Site navigation' })).not.toBeInTheDocument()
    })
  })

  it('closes the menu when a chapter link is chosen', async () => {
    const user = userEvent.setup()
    render(<Navbar onOpenSearch={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: 'Open navigation menu' }))
    const dialog = screen.getByRole('dialog', { name: 'Site navigation' })
    const link = within(dialog).getByRole('link', { name: /Galaxies/ })
    expect(link).toHaveAttribute('href', '#galaxies')

    await user.click(link)
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: 'Site navigation' })).not.toBeInTheDocument()
    })
  })

  it('opens search from inside the mobile menu and closes the menu', async () => {
    const user = userEvent.setup()
    const onOpenSearch = vi.fn()
    render(<Navbar onOpenSearch={onOpenSearch} />)

    await user.click(screen.getByRole('button', { name: 'Open navigation menu' }))
    const dialog = screen.getByRole('dialog', { name: 'Site navigation' })
    await user.click(within(dialog).getByRole('button', { name: /Search the atlas/ }))

    expect(onOpenSearch).toHaveBeenCalledTimes(1)
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: 'Site navigation' })).not.toBeInTheDocument()
    })
  })
})
