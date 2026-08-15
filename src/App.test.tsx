import { describe, expect, it, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

beforeEach(() => {
  localStorage.clear()
})

describe('<App />', () => {
  it('renders the heading', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /task board/i })).toBeInTheDocument()
  })

  it('adds a new task', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText(/new task title/i), 'Buy milk')
    await user.click(screen.getByRole('button', { name: /^add$/i }))

    expect(screen.getByText('Buy milk')).toBeInTheDocument()
  })

  it('toggles a task and updates progress', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText(/new task title/i), 'Finish report')
    await user.click(screen.getByRole('button', { name: /^add$/i }))

    const checkbox = screen.getByRole('checkbox', { name: /finish report/i })
    expect(checkbox).not.toBeChecked()

    await user.click(checkbox)
    expect(checkbox).toBeChecked()
  })

  it('filters to active tasks', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText(/new task title/i), 'Active one')
    await user.click(screen.getByRole('button', { name: /^add$/i }))

    const checkbox = screen.getByRole('checkbox', { name: /active one/i })
    await user.click(checkbox)

    await user.click(screen.getByRole('tab', { name: /^active$/i }))
    expect(screen.queryByText('Active one')).not.toBeInTheDocument()
  })
})
