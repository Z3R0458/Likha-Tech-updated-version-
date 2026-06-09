interface FormFieldProps {
  label: string
  children: React.ReactNode
}

export function FormField({ label, children }: FormFieldProps) {
  return (
    <div className="mb-4">
      <label className="block font-display text-[11px] font-bold tracking-[0.15em] text-muted-aid uppercase mb-1.5">
        {label}
      </label>
      {children}
    </div>
  )
}

export const inputClass =
  'w-full bg-surface-3 border border-border-aid text-text-aid px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-red-aid'
