import type { Operation } from '../types/calculator'

interface OperationSelectorProps {
  value: Operation
  onChange: (operation: Operation) => void
}

const operations: {
  value: Operation
  label: string
  symbol: string
}[] = [
  { value: 'add', label: 'Sum', symbol: '+' },
  { value: 'subtract', label: 'Sub', symbol: '−' },
  { value: 'multiply', label: 'Mul', symbol: '×' },
  { value: 'divide', label: 'Div', symbol: '÷' },
]

export function OperationSelector({
  value,
  onChange,
}: OperationSelectorProps) {
  return (
    <div className="grid grid-cols-4 gap-3">
      {operations.map((operation) => {
        const isSelected = value === operation.value

        return (
          <button
            key={operation.value}
            type="button"
            onClick={() => onChange(operation.value)}
            aria-pressed={isSelected}
            className={`group relative flex flex-col items-center justify-center rounded-2xl border-[3px] border-zinc-900 px-2 py-3 font-mono transition-all duration-100 select-none ${
              isSelected
                ? 'translate-y-0.75 bg-zinc-900 text-white shadow-[0_2px_0_0_#09090b]'
                : 'bg-zinc-100 text-zinc-900 shadow-[0_5px_0_0_#18181b] hover:bg-white active:translate-y-1 active:shadow-[0_1px_0_0_#18181b]'
            }`}
          >
            <span
              className={`mb-0.5 block text-2xl font-black leading-none ${
                isSelected ? 'text-white' : 'text-zinc-950'
              }`}
            >
              {operation.symbol}
            </span>
            <span
              className={`text-[10px] font-bold tracking-wider uppercase ${
                isSelected ? 'text-zinc-300' : 'text-zinc-500'
              }`}
            >
              {operation.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
