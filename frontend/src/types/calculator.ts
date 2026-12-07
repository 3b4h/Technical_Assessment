
export type Operation = 
  | 'add'
  | 'subtract'
  | 'multiply'
  | 'divide'

export interface CalculationRequest {
  operation: Operation
  a: number
  b: number
}

export interface CalculationResponse {
  operation: Operation
  result: number
}

export interface CalculationError {
  error: string
}
