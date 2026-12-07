interface NumberInputProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
}

export function NumberInput({
  id,
  label,
  value,
  onChange,
}: NumberInputProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block font-mono text-[11px] font-extrabold tracking-wider text-zinc-700 uppercase"
      >
        {label}
      </label>

      <input
        id={id}
        type="number"
        step="any"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="0"
        className="w-full rounded-2xl border-[3px] border-zinc-900 bg-white px-3.5 py-3 font-mono text-xl font-bold text-zinc-950 placeholder:text-zinc-300 shadow-[inset_0_3px_0_rgba(0,0,0,0.1)] outline-none transition focus:bg-zinc-50 focus:ring-4 focus:ring-zinc-900/15"
      />
    </div>
  )
}
