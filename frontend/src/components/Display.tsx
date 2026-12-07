interface DisplayProps {
  result: number | null
  loading: boolean
  error: string | null
  expression?: string
}

export function Display({
  result,
  loading,
  error,
  expression,
}: DisplayProps) {
  const formattedResult =
    result === null
      ? '0'
      : new Intl.NumberFormat('en-US', {
          maximumFractionDigits: 8,
        }).format(result)

  return (
    <section
      aria-live="polite"
      className="rounded-3xl border-[3px] border-zinc-900 bg-zinc-900 p-3 shadow-[inset_0_2px_0_rgba(255,255,255,0.12)]"
    >
      <div className="rounded-2xl border-2 border-zinc-950 bg-zinc-200 px-4 py-3.5 shadow-[inset_0_4px_10px_rgba(0,0,0,0.22)]">
        <div className="mb-2 flex items-center justify-between gap-2 font-mono text-[11px] font-bold tracking-widest text-zinc-600 uppercase">
          <span className="inline-flex items-center gap-1.5">
            <span
              className={`h-2 w-2 rounded-full border border-zinc-900 ${
                loading
                  ? 'animate-pulse bg-zinc-900'
                  : error
                    ? 'bg-zinc-900'
                    : 'bg-zinc-500'
              }`}
            />
            {error ? 'ERR' : loading ? 'BUSY' : 'LCD'}
          </span>

          <span className="truncate text-right text-zinc-500">
            {expression || 'READY'}
          </span>
        </div>

        <div className="flex min-h-13 items-end justify-end">
          {loading ? (
            <p className="font-mono text-2xl font-bold tracking-widest text-zinc-700">
              ......
            </p>
          ) : error ? (
            <p className="w-full text-right font-mono text-sm font-bold leading-snug text-zinc-900">
              {error}
            </p>
          ) : (
            <p
              className={`break-all text-right font-mono text-4xl font-black tracking-tight ${
                result === null ? 'text-zinc-400' : 'text-zinc-950'
              }`}
            >
              {formattedResult}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
