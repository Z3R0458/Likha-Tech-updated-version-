const statusStyles: Record<string, string> = {
  pending: 'bg-amber-500/15 text-amber-500 border-amber-500/30',
  dispatched: 'bg-blue-500/15 text-blue-500 border-blue-500/30',
  active: 'bg-emergency-red/15 text-emergency-red border-emergency-red/30',
  resolved: 'bg-green-aid/15 text-green-aid border-green-aid/30',
  critical: 'bg-emergency-red/15 text-emergency-red border-emergency-red/30',
  high: 'bg-amber-aid/15 text-amber-aid border-amber-aid/30',
  medium: 'bg-blue-500/15 text-blue-500 border-blue-500/30',
  low: 'bg-green-aid/15 text-green-aid border-green-aid/30',
}

interface StatusBadgeProps {
  label: string
  className?: string
}

export function StatusBadge({ label, className = '' }: StatusBadgeProps) {
  const key = label.toLowerCase()
  const style = statusStyles[key] ?? statusStyles.medium
  return (
    <span
      className={`inline-flex items-center font-display text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full border ${style} ${className}`}
    >
      {label}
    </span>
  )
}
