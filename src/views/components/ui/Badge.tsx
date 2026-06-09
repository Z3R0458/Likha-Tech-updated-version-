const variants: Record<string, string> = {
  critical: 'bg-red-aid/15 text-red-aid border-red-aid/30',
  high: 'bg-amber-aid/15 text-amber-aid border-amber-aid/30',
  medium: 'bg-blue-aid/15 text-blue-aid border-blue-aid/30',
  low: 'bg-green-aid/15 text-green-aid border-green-aid/30',
  active: 'bg-amber-aid/15 text-amber-aid border-amber-aid/30',
  resolved: 'bg-green-aid/15 text-green-aid border-green-aid/30',
  pending: 'bg-red-aid/15 text-red-aid border-red-aid/30',
  dispatched: 'bg-blue-aid/15 text-blue-aid border-blue-aid/30',
  available: 'bg-green-aid/15 text-green-aid border-green-aid/30',
  deployed: 'bg-amber-aid/15 text-amber-aid border-amber-aid/30',
  offline: 'bg-red-aid/15 text-red-aid border-red-aid/30',
}

interface BadgeProps {
  label: string
  variant?: string
  className?: string
}

export function Badge({ label, variant, className = '' }: BadgeProps) {
  const key = (variant ?? label).toLowerCase()
  const style = variants[key] ?? variants.medium
  return (
    <span
      className={`font-display text-[11px] font-bold tracking-widest uppercase px-2.5 py-0.5 border ${style} ${className}`}
    >
      {label}
    </span>
  )
}
