import { describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SearchOverlay } from '../components/SearchOverlay'
import { subscribeFocus } from '../lib/focusEvents'
import { searchAtlas } from '../lib/search'
import type { FocusDetail } from '../lib/focusEvents'

describe('SearchOverlay', () => {
  it('renders nothing when closed', () => {
    const { container } = render(<SearchOverlay open={false} onClose={vi.fn()} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('shows quick links, searches on input and clears the query', async () => {
    const user = userEvent.setup()
    render(<SearchOverlay open onClose={vi.fn()} />)

    const dialog = screen.getByRole('dialog', { name: 'Search the atlas' })
    expect(dialog).toBeInTheDocument()
    const input = screen.getByRole('combobox')
    expect(screen.getByText('Jump to')).toBeInTheDocument()
    expect(screen.getAllByRole('option').length).toBeGreaterThanOrEqual(8)

    await user.type(input, 'jupiter')
    expect(screen.getByText('Search results')).toBeInTheDocument()
    const options = screen.getAllByRole('option')
    expect(options[0]).toHaveTextContent('Jupiter')
    expect(screen.getByText('Jupiter', { selector: 'mark' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Clear search' }))
    expect(input).toHaveValue('')
    expect(screen.getByText('Jump to')).toBeInTheDocument()
  })

  it('shows an empty state with suggestions that refill the query', async () => {
    const user = userEvent.setup()
    render(<SearchOverlay open onClose={vi.fn()} />)

    const input = screen.getByRole('combobox')
    await user.type(input, 'zzzznotanobject')
    expect(screen.getByText(/No objects match/)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Jupiter' }))
    expect(input).toHaveValue('Jupiter')
    expect(screen.getAllByRole('option')[0]).toHaveTextContent('Jupiter')
  })

  it('navigates results with arrow keys and opens the active entry', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    render(<SearchOverlay open onClose={onClose} />)

    const input = screen.getByRole('combobox')
    await user.type(input, 'trappist')
    expect(input).toHaveAttribute('aria-activedescendant', 'search-option-0')

    await user.keyboard('{ArrowDown}')
    expect(input).toHaveAttribute('aria-activedescendant', 'search-option-1')
    const options = screen.getAllByRole('option')
    expect(options[1]).toHaveAttribute('aria-selected', 'true')

    await user.keyboard('{ArrowUp}')
    expect(input).toHaveAttribute('aria-activedescendant', 'search-option-0')

    await user.keyboard('{ArrowUp}')
    expect(input).toHaveAttribute('aria-activedescendant', `search-option-${options.length - 1}`)

    await user.keyboard('{Enter}')
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('closes with Escape and calls onClose when the backdrop is clicked', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    render(<SearchOverlay open onClose={onClose} />)

    await user.keyboard('{Escape}')
    expect(onClose).toHaveBeenCalledTimes(1)

    await user.click(screen.getByRole('button', { name: 'Close search' }))
    expect(onClose).toHaveBeenCalledTimes(2)
  })

  it('scrolls, closes and emits a focus event for the chosen object', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    const received: FocusDetail[] = []
    const unsubscribe = subscribeFocus((detail) => received.push(detail))
    const target = document.createElement('div')
    target.id = 'planet-detail'
    document.body.appendChild(target)

    try {
      render(<SearchOverlay open onClose={onClose} />)
      await user.type(screen.getByRole('combobox'), 'jupiter')
      await user.click(screen.getAllByRole('option')[0])

      expect(onClose).toHaveBeenCalledTimes(1)
      await waitFor(() => {
        expect(received).toEqual([{ kind: 'planet', id: 'jupiter' }])
      })
      expect(target.scrollIntoView).toHaveBeenCalled()
    } finally {
      unsubscribe()
      target.remove()
    }
  })

  it('focuses the search input shortly after opening', async () => {
    render(<SearchOverlay open onClose={vi.fn()} />)
    const input = screen.getByRole('combobox')
    await waitFor(() => expect(input).toHaveFocus())
  })

  it('emits the focus hint of the keyboard-selected search result', async () => {
    const user = userEvent.setup()
    const received: FocusDetail[] = []
    const unsubscribe = subscribeFocus((detail) => received.push(detail))
    const matches = searchAtlas('trappist', 18)
    const focused = 2
    const expected = matches[focused].focus
    expect(expected?.kind).toBe('trappist')

    try {
      render(<SearchOverlay open onClose={vi.fn()} />)
      const input = screen.getByRole('combobox')
      await user.type(input, 'trappist')
      for (let i = 0; i < focused; i++) await user.keyboard('{ArrowDown}')
      await user.keyboard('{Enter}')

      await waitFor(() => {
        expect(received).toEqual([expected])
      })
    } finally {
      unsubscribe()
    }
  })
})
