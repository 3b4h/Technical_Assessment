import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { Calculator } from './Calculator'
import { calculate } from '../services/calculatorService'

vi.mock('../services/calculatorService', () => ({
  calculate: vi.fn(),
}))

const mockedCalculate = vi.mocked(calculate)

describe('Calculator', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders the calculator interface', () => {
    render(<Calculator />)

    expect(screen.getByLabelText('Number A')).toBeInTheDocument()
    expect(screen.getByLabelText('Number B')).toBeInTheDocument()

    expect(
      screen.getByRole('button', { name: /calculate/i })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('button', { name: 'Reset calculator' })
    ).toBeInTheDocument()
  })

  it('sends the correct data to the API', async () => {
    const user = userEvent.setup()

    mockedCalculate.mockResolvedValue({
      operation: 'add',
      result: 15,
    })

    render(<Calculator />)

    await user.type(screen.getByLabelText('Number A'), '10')
    await user.type(screen.getByLabelText('Number B'), '5')

    await user.click(screen.getByRole('button', { name: /calculate/i }))

    expect(mockedCalculate).toHaveBeenCalledWith({
      operation: 'add',
      a: 10,
      b: 5,
    })

    expect(await screen.findByText('15')).toBeInTheDocument()
  })

  it('does not call the API when inputs are empty', async () => {
    const user = userEvent.setup()

    render(<Calculator />)

    await user.click(screen.getByRole('button', { name: /calculate/i }))

    expect(
      screen.getByText('Please enter both numbers.')
    ).toBeInTheDocument()

    expect(mockedCalculate).not.toHaveBeenCalled()
  })

  it('allows the user to select another operation', async () => {
    const user = userEvent.setup()

    mockedCalculate.mockResolvedValue({
      operation: 'multiply',
      result: 50,
    })

    render(<Calculator />)

    await user.type(screen.getByLabelText('Number A'), '10')
    await user.type(screen.getByLabelText('Number B'), '5')

    await user.click(screen.getByRole('button', { name: /mul/i }))
    await user.click(screen.getByRole('button', { name: /calculate/i }))

    expect(mockedCalculate).toHaveBeenCalledWith({
      operation: 'multiply',
      a: 10,
      b: 5,
    })
  })

  it('displays an API error when the calculation fails', async () => {
    const user = userEvent.setup()

    mockedCalculate.mockRejectedValue(
      new Error('Cannot divide by zero')
    )

    render(<Calculator />)

    await user.type(screen.getByLabelText('Number A'), '10')
    await user.type(screen.getByLabelText('Number B'), '0')

    await user.click(screen.getByRole('button', { name: /calculate/i }))

    expect(
      await screen.findByText('Cannot divide by zero')
    ).toBeInTheDocument()
  })

  it('resets the calculator fields and operation', async () => {
    const user = userEvent.setup()

    render(<Calculator />)

    const inputA = screen.getByLabelText('Number A')
    const inputB = screen.getByLabelText('Number B')

    await user.type(inputA, '10')
    await user.type(inputB, '5')

    await user.click(screen.getByRole('button', { name: /mul/i }))
    await user.click(
      screen.getByRole('button', { name: 'Reset calculator' })
    )

    expect(inputA).toHaveValue(null)
    expect(inputB).toHaveValue(null)

    expect(
      screen.getByRole('button', { name: /\+ Sum/i })
    ).toHaveAttribute('aria-pressed', 'true')
  })
})
