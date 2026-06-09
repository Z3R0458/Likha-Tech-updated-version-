import { motion } from 'framer-motion'
import { categoryReportData, monthlyReportData } from '../../../../models/citizenData'

export function MonthlyReportsChart() {
  const max = Math.max(...monthlyReportData.map((d) => d.count))

  return (
    <div className="space-y-3">
      <div className="flex items-end gap-2 h-40">
        {monthlyReportData.map((d, i) => (
          <motion.div
            key={d.month}
            className="flex-1 flex flex-col items-center gap-1"
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            transition={{ delay: i * 0.08 }}
          >
            <motion.div
              className="w-full rounded-t-md bg-gradient-to-t from-emergency-red to-emergency-red/60 min-h-[4px]"
              initial={{ height: 0 }}
              animate={{ height: `${(d.count / max) * 100}%` }}
              transition={{ duration: 0.8, delay: i * 0.08 }}
              title={`${d.count} reports`}
            />
            <span className="text-[10px] text-citizen-muted font-medium">{d.month}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export function CategoryReportsChart() {
  const total = categoryReportData.reduce((s, d) => s + d.count, 0)

  return (
    <div className="space-y-3">
      {categoryReportData.map((d, i) => (
        <motion.div
          key={d.category}
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.06 }}
        >
          <div className="flex justify-between text-sm mb-1">
            <span className="text-citizen-text font-medium">{d.category}</span>
            <span className="text-citizen-muted">{d.count} ({Math.round((d.count / total) * 100)}%)</span>
          </div>
          <div className="h-2 rounded-full bg-citizen-surface overflow-hidden border border-citizen-border">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: d.color }}
              initial={{ width: 0 }}
              animate={{ width: `${(d.count / total) * 100}%` }}
              transition={{ duration: 0.8, delay: i * 0.08 }}
            />
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export function ResolutionRateChart({ rate }: { rate: number }) {
  const circumference = 2 * Math.PI * 42
  const offset = circumference - (rate / 100) * circumference

  return (
    <div className="flex flex-col items-center gap-2">
      <svg width="120" height="120" viewBox="0 0 100 100" aria-label={`Resolution rate ${rate}%`}>
        <circle cx="50" cy="50" r="42" fill="none" stroke="var(--citizen-border)" strokeWidth="8" />
        <motion.circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke="#16A34A"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2 }}
          transform="rotate(-90 50 50)"
        />
        <text x="50" y="48" textAnchor="middle" className="fill-[var(--citizen-text)] text-lg font-bold" fontSize="18">
          {rate}%
        </text>
        <text x="50" y="62" textAnchor="middle" fill="var(--citizen-muted)" fontSize="8">
          Resolved
        </text>
      </svg>
    </div>
  )
}

export function SafetyTrendChart() {
  const points = [65, 72, 68, 78, 82, 88, 85]
  const max = 100
  const w = 280
  const h = 80
  const coords = points.map((v, i) => ({
    x: (i / (points.length - 1)) * w,
    y: h - (v / max) * h,
  }))
  const pathD = coords.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-20" aria-hidden="true">
      <defs>
        <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#16A34A" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#16A34A" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={`${pathD} L ${w} ${h} L 0 ${h} Z`}
        fill="url(#trendGrad)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      />
      <motion.path
        d={pathD}
        fill="none"
        stroke="#16A34A"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.2 }}
      />
    </svg>
  )
}
