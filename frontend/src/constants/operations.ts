import type { Operation } from '../types/calculator'

export interface OperationOption {
  value: Operation
  label: string
  symbol: string
}

const OPERATION_CONFIG: Record<Operation, { label: string; symbol: string }> = {
  add: { label: 'Sum', symbol: '+' },
  subtract: { label: 'Sub', symbol: '−' },
  multiply: { label: 'Mul', symbol: '×' },
  divide: { label: 'Div', symbol: '÷' },
}

export const OPERATIONS: readonly OperationOption[] = (
  Object.entries(OPERATION_CONFIG) as [
    Operation,
    { label: string; symbol: string },
  ][]
).map(([value, config]) => ({ value, ...config }))

export function getOperationSymbol(operation: Operation): string {
  return OPERATION_CONFIG[operation].symbol
}
