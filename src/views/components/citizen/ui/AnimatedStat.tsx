import { AnimatedCounter } from '../../landing/AnimatedCounter'

interface AnimatedStatProps {
  value: number
  label: string
  icon: string
  accent?: string
  suffix?: string
  delay?: number
}

export function AnimatedStat({ value, label, icon, accent = 'text-emergency-red', suffix, delay = 0 }: AnimatedStatProps) {
  return (
    <div className="citizen-card rounded-xl p-5 flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-2xl" aria-hidden="true">{icon}</span>
        <span className={`font-display text-3xl font-extrabold ${accent}`}>
          <AnimatedCounter value={value} suffix={suffix} duration={1.5 + delay * 0.2} />
        </span>
      </div>
      <p className="text-citizen-muted text-sm font-medium">{label}</p>
    </div>
  )
}
