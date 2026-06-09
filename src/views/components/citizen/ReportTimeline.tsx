import { motion } from 'framer-motion'
import { TRACKING_STEPS } from '../../../models/citizenData'

const STATUS_ORDER: Record<string, number> = {
  Pending: 0,
  verification: 1,
  review: 2,
  assigned: 3,
  Dispatched: 4,
  Active: 4,
  Resolved: 5,
}

function getStepIndex(status: string): number {
  if (status === 'Active') return STATUS_ORDER.Dispatched
  return STATUS_ORDER[status] ?? 0
}

interface ReportTimelineProps {
  status: string
  compact?: boolean
}

export function ReportTimeline({ status, compact = false }: ReportTimelineProps) {
  const current = getStepIndex(status)

  return (
    <ol className={`${compact ? 'space-y-2' : 'space-y-0'} relative`}>
      {TRACKING_STEPS.map((step, i) => {
        const done = i <= current
        const active = i === current
        return (
          <motion.li
            key={step.key}
            className={`flex gap-3 ${compact ? '' : 'pb-6 last:pb-0'} relative`}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            {!compact && i < TRACKING_STEPS.length - 1 && (
              <span
                className={`absolute left-[11px] top-6 w-0.5 h-full ${done ? 'bg-green-aid' : 'bg-citizen-border'}`}
                aria-hidden="true"
              />
            )}
            <span
              className={`relative z-10 shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border-2 ${
                done
                  ? active
                    ? 'bg-emergency-red border-emergency-red text-white animate-pulse-dot'
                    : 'bg-green-aid border-green-aid text-white'
                  : 'bg-citizen-surface border-citizen-border text-citizen-muted'
              }`}
              aria-hidden="true"
            >
              {done && !active ? '✓' : i + 1}
            </span>
            <div className="min-w-0 pt-0.5">
              <p className={`text-sm font-medium ${active ? 'text-emergency-red' : done ? 'text-citizen-text' : 'text-citizen-muted'}`}>
                {step.label}
              </p>
              {active && !compact && (
                <p className="text-xs text-citizen-muted mt-0.5">In progress — live updates enabled</p>
              )}
            </div>
          </motion.li>
        )
      })}
    </ol>
  )
}
