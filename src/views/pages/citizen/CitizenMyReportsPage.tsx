import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useAppState } from '../../../context/AppContext'
import { formatIncidentId, timeAgo } from '../../../utils/format'
import { ReportTimeline } from '../../components/citizen/ReportTimeline'
import { GlassCard } from '../../components/citizen/ui/GlassCard'
import { StatusBadge } from '../../components/citizen/ui/StatusBadge'

export function CitizenMyReportsPage() {
  const app = useAppState()
  const myReports = app.getMyIncidents()
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const selected = myReports.find((r) => r.id === selectedId) ?? myReports[0] ?? null

  return (
    <div className="max-w-[1200px] mx-auto space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-wide text-citizen-text">My Reports</h1>
        <p className="text-citizen-muted text-sm mt-1">Track and monitor your submitted emergency reports.</p>
      </div>

      {myReports.length === 0 ? (
        <GlassCard className="p-12 text-center" hover={false}>
          <p className="text-4xl mb-3" aria-hidden="true">📋</p>
          <p className="text-citizen-text font-semibold">No reports found</p>
          <p className="text-citizen-muted text-sm mt-1">Reports matching your profile will appear here.</p>
        </GlassCard>
      ) : (
        <div className="grid lg:grid-cols-5 gap-6">
          <GlassCard className="lg:col-span-3 overflow-hidden" hover={false}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-citizen-muted text-[10px] uppercase tracking-widest border-b border-citizen-border">
                    <th className="px-5 py-3">ID</th>
                    <th className="px-5 py-3">Type</th>
                    <th className="px-5 py-3 hidden sm:table-cell">Location</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {myReports.map((inc) => (
                    <tr
                      key={inc.id}
                      className={`border-b border-citizen-border last:border-0 cursor-pointer transition-colors ${
                        selected?.id === inc.id ? 'bg-emergency-red/5' : 'hover:bg-citizen-hover'
                      }`}
                      onClick={() => setSelectedId(inc.id)}
                    >
                      <td className="px-5 py-3 font-mono text-xs">{formatIncidentId(inc.id)}</td>
                      <td className="px-5 py-3 font-medium">{inc.type}</td>
                      <td className="px-5 py-3 text-citizen-muted hidden sm:table-cell max-w-[160px] truncate">{inc.location}</td>
                      <td className="px-5 py-3"><StatusBadge label={inc.status} /></td>
                      <td className="px-5 py-3 text-xs text-citizen-muted">{timeAgo(inc.created_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>

          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {selected && (
                <motion.div
                  key={selected.id}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                >
                  <GlassCard className="p-6" hover={false}>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div>
                        <p className="font-mono text-xs text-citizen-muted">{formatIncidentId(selected.id)}</p>
                        <h3 className="font-display font-bold text-lg mt-0.5">{selected.title}</h3>
                      </div>
                      <StatusBadge label={selected.status} />
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm mb-6">
                      <div>
                        <p className="text-[10px] uppercase tracking-widest text-citizen-muted">Type</p>
                        <p className="font-medium">{selected.type}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-widest text-citizen-muted">Priority</p>
                        <StatusBadge label={selected.priority} />
                      </div>
                      <div className="col-span-2">
                        <p className="text-[10px] uppercase tracking-widest text-citizen-muted">Location</p>
                        <p className="font-medium">{selected.location}</p>
                      </div>
                    </div>
                    <h4 className="font-display font-bold text-xs tracking-widest uppercase text-citizen-muted mb-4">
                      Live Incident Tracking
                    </h4>
                    <ReportTimeline status={selected.status} />
                    <p className="text-[10px] text-citizen-muted mt-4 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-aid animate-pulse-dot" />
                      Live updates enabled — status refreshes automatically
                    </p>
                  </GlassCard>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  )
}
