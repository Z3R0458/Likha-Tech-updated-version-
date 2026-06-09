const accents: Record<string, string> = {
  critical: 'before:bg-red-aid',
  active: 'before:bg-amber-aid',
  resolved: 'before:bg-green-aid',
  units: 'before:bg-blue-aid',
}

const values: Record<string, string> = {
  critical: 'text-red-aid',
  active: 'text-amber-aid',
  resolved: 'text-green-aid',
  units: 'text-blue-aid',
}

interface StatCardProps {
  label: string
  value: string | number
  sub: string
  variant: keyof typeof accents
}

export function StatCard({ label, value, sub, variant }: StatCardProps) {
  return (
    <div
      className={`relative overflow-hidden bg-surface-2 border border-border-aid px-6 py-5 before:content-[''] before:absolute before:top-0 before:left-0 before:w-1 before:h-full ${accents[variant]}`}
    >
      <div className="font-display text-[11px] font-bold tracking-[0.15em] text-muted-aid uppercase mb-2">
        {label}
      </div>
      <div className={`font-display text-[42px] font-black leading-none mb-1 ${values[variant]}`}>
        {value}
      </div>
      <div className="text-xs text-muted-aid">{sub}</div>
    </div>
  )
}
