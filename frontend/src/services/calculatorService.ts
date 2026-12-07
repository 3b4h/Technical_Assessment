
import type {
  CalculationRequest,
  CalculationResponse,
  CalculationError,
} from '../types/calculator'

const API_URL = 'http://localhost:8080/api/v1/calculations'

export async function calculate(
  request: CalculationRequest
): Promise<CalculationResponse> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  })

  const data = await response.json()

  if (!response.ok) {
    const error = data as CalculationError
    throw new Error(error.error || 'Calculation failed')
  }

  return data as CalculationResponse
}
