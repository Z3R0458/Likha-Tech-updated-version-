import { useState } from 'react'
import { motion } from 'framer-motion'
import type { AlertCategory } from '../../../models/citizenData'
import { useAppController, useAppState } from '../../../context/AppContext'
import { timeAgo } from '../../../utils/format'
import { GlassCard } from '../../components/citizen/ui/GlassCard'

const categoryLabels: Record<AlertCategory, string> = {
  weather: 'Weather Warnings',
  flood: 'Flood Alerts',
  earthquake: 'Earthquake Advisories',
  road: 'Road Closures',
  community: 'Community Announcements',
}

const categoryIcons: Record<AlertCategory, string> = {
  weather: '🌧️',
  flood: '🌊',
  earthquake: '🌍',
  road: '🚧',
  community: '📢',
}

const priorityColors: Record<string, string> = {
  critical: 'bg-emergency-red text-white',
  high: 'bg-amber-aid text-white',
  medium: 'bg-blue-500 text-white',
  low: 'bg-slate-500 text-white',
}

export function CitizenUpdatesPage() {
  const app = useAppState()
  const controller = useAppController()
  const [filter, setFilter] = useState<AlertCategory | 'all'>('all')

  const filtered =
    filter === 'all' ? app.alerts : app.alerts.filter((a) => a.category === filter)

  return (
    <div className="max-w-[1000px] mx-auto space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-wide text-citizen-text">Emergency Updates</h1>
        <p className="text-citizen-muted text-sm mt-1">Official alerts, warnings, and community announcements.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide transition-colors ${
            filter === 'all' ? 'bg-emergency-red text-white' : 'citizen-card text-citizen-muted hover:text-citizen-text'
          }`}
        >
          All ({app.alerts.length})
        </button>
        {(Object.keys(categoryLabels) as AlertCategory[]).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide transition-colors ${
              filter === cat ? 'bg-emergency-red text-white' : 'citizen-card text-citizen-muted hover:text-citizen-text'
            }`}
          >
            {categoryIcons[cat]} {categoryLabels[cat]}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((alert, i) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <GlassCard
              className={`p-5 sm:p-6 ${!alert.read ? 'border-emergency-red/30' : ''}`}
              delay={0}
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <span className="text-3xl shrink-0" aria-hidden="true">{categoryIcons[alert.category]}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${priorityColors[alert.priority]}`}>
                      {alert.priority}
                    </span>
                    <span className="text-[10px] text-citizen-muted uppercase tracking-widest">
                      {categoryLabels[alert.category]}
                    </span>
                    {!alert.read && (
                      <span className="text-[10px] font-bold text-emergency-red uppercase tracking-widest">Unread</span>
                    )}
                  </div>
                  <h3 className="font-display font-bold text-lg text-citizen-text">{alert.title}</h3>
                  <p className="text-sm text-citizen-muted mt-1">{alert.message}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-citizen-muted">
                    <span>📍 {alert.region}</span>
                    <span>{timeAgo(alert.issuedAt)}</span>
                  </div>
                </div>
                {!alert.read && (
                  <button
                    type="button"
                    onClick={() => controller.markAlertRead(alert.id)}
                    className="shrink-0 text-xs font-semibold text-emergency-red hover:underline"
                  >
                    Mark read
                  </button>
                )}
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
