import { describe, it, expect, vi, afterEach } from 'vitest'

import { calculate } from './calculatorService'

describe('calculatorService', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.unstubAllEnvs()
  })

  it('sends a POST request and returns the calculation result', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        operation: 'add',
        result: 15,
      }),
    })

    vi.stubGlobal('fetch', mockFetch)

    const result = await calculate({
      operation: 'add',
      a: 10,
      b: 5,
    })

    expect(mockFetch).toHaveBeenCalledWith(import.meta.env.VITE_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        operation: 'add',
        a: 10,
        b: 5,
      }),
    })

    expect(result.result).toBe(15)
  })

  it('throws an error when the API responds with an error', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({
        error: 'Cannot divide by zero',
      }),
    })

    vi.stubGlobal('fetch', mockFetch)

    await expect(
      calculate({
        operation: 'divide',
        a: 10,
        b: 0,
      })
    ).rejects.toThrow('Cannot divide by zero')
  })

  it('uses a fallback message when the API returns no error message', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({}),
    })

    vi.stubGlobal('fetch', mockFetch)

    await expect(
      calculate({
        operation: 'divide',
        a: 10,
        b: 0,
      })
    ).rejects.toThrow('Calculation failed')
  })

  it('uses a fallback message when the API returns non-JSON on error', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: false,
      json: async () => {
        throw new SyntaxError('Unexpected token')
      },
    })

    vi.stubGlobal('fetch', mockFetch)

    await expect(
      calculate({
        operation: 'add',
        a: 2,
        b: 3,
      })
    ).rejects.toThrow('Calculation failed')
  })

  it('throws an error when VITE_API_URL is not configured', async () => {
    vi.stubEnv('VITE_API_URL', '')

    await expect(
      calculate({
        operation: 'add',
        a: 2,
        b: 3,
      })
    ).rejects.toThrow('VITE_API_URL is not configured')
  })
})
