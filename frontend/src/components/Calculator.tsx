import { useState, type FormEvent } from 'react'
import { Calculator as RotateCcw } from 'lucide-react'

import { calculate } from '../services/calculatorService'
import type { Operation } from '../types/calculator'

import { Display } from './Display'
import { OperationSelector } from './OperationSelector'

const operationSymbols: Record<Operation, string> = {
  add: '+',
  subtract: '−',
  multiply: '×',
  divide: '÷',
}

export function Calculator() {
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [operation, setOperation] = useState<Operation>('add')

  const [result, setResult] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const expression =
    a.trim() !== '' || b.trim() !== ''
      ? `${a || '0'} ${operationSymbols[operation]} ${b || '0'}`
      : undefined

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (a.trim() === '' || b.trim() === '') {
      setResult(null)
      setError('Please enter both numbers.')
      return
    }

    const numberA = Number(a)
    const numberB = Number(b)

    if (!Number.isFinite(numberA) || !Number.isFinite(numberB)) {
      setResult(null)
      setError('Please enter valid numbers.')
      return
    }

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const response = await calculate({
        operation,
        a: numberA,
        b: numberB,
      })

      setResult(response.result)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred.'
      )
    } finally {
      setLoading(false)
    }
  }

  function handleReset() {
    setA('')
    setB('')
    setOperation('add')
    setResult(null)
    setError(null)
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-black px-4 py-10 text-zinc-900">
      <div className="w-full max-w-md">
        <div className="rounded-[2.25rem] border-4 border-zinc-900 bg-zinc-200 p-6 shadow-[0_12px_0_0_#18181b,0_24px_38px_rgba(0,0,0,0.14),inset_0_4px_0_rgba(255,255,255,0.8)]">
          {/* CASE */}
          <header className="mb-5 flex items-center justify-between gap-4">

            {/* Classic decorative solar panel */}
            <div
              aria-hidden="true"
              className="grid grid-cols-4 overflow-hidden rounded-xl border-[3px] border-zinc-900 bg-zinc-800 shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)]"
            >
              <span className="h-7 w-5 border-r border-zinc-700 bg-linear-to-b from-zinc-700 to-zinc-900" />
              <span className="h-7 w-5 border-r border-zinc-700 bg-linear-to-b from-zinc-700 to-zinc-900" />
              <span className="h-7 w-5 border-r border-zinc-700 bg-linear-to-b from-zinc-700 to-zinc-900" />
              <span className="h-7 w-5 bg-linear-to-b from-zinc-700 to-zinc-900" />
            </div>
          </header>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Recessed LCD Display */}
            <Display
              result={result}
              loading={loading}
              error={error}
              expression={expression}
            />

            {/* Chunky Number Inputs */}
            <div className="rounded-3xl border-[3px] border-zinc-900 bg-zinc-300/80 p-3.5 shadow-[inset_0_3px_0_rgba(0,0,0,0.08)]">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="number-a"
                    className="mb-1.5 block font-mono text-[11px] font-extrabold tracking-wider text-zinc-700 uppercase"
                  >
                    Number A
                  </label>

                  <input
                    id="number-a"
                    type="number"
                    step="any"
                    value={a}
                    onChange={(event) => setA(event.target.value)}
                    placeholder="0"
                    className="w-full rounded-2xl border-[3px] border-zinc-900 bg-white px-3.5 py-3 font-mono text-xl font-bold text-zinc-950 placeholder:text-zinc-300 shadow-[inset_0_3px_0_rgba(0,0,0,0.1)] outline-none transition focus:bg-zinc-50 focus:ring-4 focus:ring-zinc-900/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="number-b"
                    className="mb-1.5 block font-mono text-[11px] font-extrabold tracking-wider text-zinc-700 uppercase"
                  >
                    Number B
                  </label>

                  <input
                    id="number-b"
                    type="number"
                    step="any"
                    value={b}
                    onChange={(event) => setB(event.target.value)}
                    placeholder="0"
                    className="w-full rounded-2xl border-[3px] border-zinc-900 bg-white px-3.5 py-3 font-mono text-xl font-bold text-zinc-950 placeholder:text-zinc-300 shadow-[inset_0_3px_0_rgba(0,0,0,0.1)] outline-none transition focus:bg-zinc-50 focus:ring-4 focus:ring-zinc-900/15"
                  />
                </div>
              </div>
            </div>

            {/* Operation Keys */}
            <div>
              <p className="mb-2 font-mono text-[11px] font-extrabold tracking-widest text-zinc-600 uppercase">
                Operation
              </p>

              <OperationSelector
                value={operation}
                onChange={setOperation}
              />
            </div>

            {/* Tactile Action Keys */}
            <div className="flex gap-3 pt-1">
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset calculator"
                className="flex items-center justify-center gap-1.5 rounded-2xl border-[3px] border-zinc-900 bg-zinc-300 px-5 py-4 font-mono text-sm font-black tracking-wider text-zinc-900 uppercase shadow-[0_6px_0_0_#18181b] transition-all duration-100 hover:bg-zinc-100 active:translate-y-1.25 active:shadow-[0_1px_0_0_#18181b]"
              >
                <RotateCcw size={18} strokeWidth={2.75} />
                <span>C</span>
              </button>

              <button
                type="submit"
                disabled={loading}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl border-[3px] border-zinc-950 bg-zinc-900 px-5 py-4 font-mono text-base font-black tracking-wider text-white uppercase shadow-[0_6px_0_0_#3f3f46] transition-all duration-100 hover:bg-zinc-800 active:translate-y-1.25 active:shadow-[0_1px_0_0_#3f3f46] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span className="text-xl leading-none">=</span>
                <span>{loading ? 'Working...' : 'Calculate'}</span>
              </button>
            </div>
          </form>

          {/* Subtle toy grip ridges */}
          <div
            aria-hidden="true"
            className="mt-6 flex items-center justify-center gap-2"
          >
            <span className="h-1.5 w-8 rounded-full bg-zinc-400/80 shadow-[inset_0_1px_1px_rgba(0,0,0,0.25)]" />
            <span className="h-1.5 w-8 rounded-full bg-zinc-400/80 shadow-[inset_0_1px_1px_rgba(0,0,0,0.25)]" />
            <span className="h-1.5 w-8 rounded-full bg-zinc-400/80 shadow-[inset_0_1px_1px_rgba(0,0,0,0.25)]" />
          </div>
        </div>

        <p className="mt-6 text-center font-mono text-xs text-zinc-400">
          Built with React, TypeScript and Go.
        </p>
      </div>
    </main>
  )
}
