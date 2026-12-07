import type {
  CalculationError,
  CalculationRequest,
  CalculationResponse,
} from '../types/calculator'

function getApiUrl(): string {
  const apiUrl = import.meta.env.VITE_API_URL?.trim()

  if (!apiUrl) {
    throw new Error('VITE_API_URL is not configured')
  }

  return apiUrl
}

async function parseJsonSafely(response: Response): Promise<unknown> {
  try {
    return await response.json()
  } catch {
    return null
  }
}

function isCalculationError(data: unknown): data is CalculationError {
  return (
    typeof data === 'object' &&
    data !== null &&
    'error' in data &&
    typeof data.error === 'string'
  )
}

function isCalculationResponse(data: unknown): data is CalculationResponse {
  return (
    typeof data === 'object' &&
    data !== null &&
    'result' in data &&
    typeof data.result === 'number'
  )
}

export async function calculate(
  request: CalculationRequest
): Promise<CalculationResponse> {
  const response = await fetch(getApiUrl(), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  })

  const data = await parseJsonSafely(response)

  if (!response.ok) {
    const message =
      isCalculationError(data) && data.error.trim() !== ''
        ? data.error
        : 'Calculation failed'
    throw new Error(message)
  }

  if (!isCalculationResponse(data)) {
    throw new Error('Invalid response from server')
  }

  return data
}
