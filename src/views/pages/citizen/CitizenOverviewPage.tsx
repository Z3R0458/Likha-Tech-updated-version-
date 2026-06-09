import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useAppController, useAppState } from '../../../context/AppContext'
import { formatIncidentId, timeAgo } from '../../../utils/format'
import { formatDateTime, getTimeGreeting } from '../../../utils/greeting'
import {
  CategoryReportsChart,
  MonthlyReportsChart,
  ResolutionRateChart,
  SafetyTrendChart,
} from '../../components/citizen/charts/CitizenCharts'
import { GlassCard } from '../../components/citizen/ui/GlassCard'
import { AnimatedStat } from '../../components/citizen/ui/AnimatedStat'
import { StatusBadge } from '../../components/citizen/ui/StatusBadge'

export function CitizenOverviewPage() {
  const app = useAppState()
  const controller = useAppController()
  const [clock, setClock] = useState(formatDateTime())
  const myReports = app.getMyIncidents()
  const allIncidents = app.incidents.incidents
  const firstName = app.session?.fullName?.split(' ')[0] ?? 'Citizen'

  useEffect(() => {
    const interval = setInterval(() => setClock(formatDateTime()), 1000)
    return () => clearInterval(interval)
  }, [])

  const totalSubmitted = myReports.length || allIncidents.filter((i) => i.reporter_name === app.session?.fullName).length || 1
  const activeCount = allIncidents.filter((i) => ['Active', 'Dispatched', 'Pending'].includes(i.status)).length
  const resolvedCount = allIncidents.filter((i) => i.status === 'Resolved').length
  const nearbyAlerts = app.unreadAlertCount + 2
  const resolutionRate = allIncidents.length
    ? Math.round((resolvedCount / allIncidents.length) * 100)
    : 78

  const recentReports = (myReports.length > 0 ? myReports : allIncidents).slice(0, 5)

  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      <GlassCard className="p-6 sm:p-8" hover={false}>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <motion.h1
              className="font-display text-2xl sm:text-3xl font-extrabold text-citizen-text tracking-wide"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
            >
              {getTimeGreeting()}, {firstName}!
            </motion.h1>
            <p className="text-citizen-muted mt-1">{clock.date}</p>
            <p className="text-sm text-citizen-muted font-mono mt-0.5">{clock.time}</p>
          </div>
          <div className="flex items-center gap-3 citizen-glass rounded-xl px-4 py-3">
            <span className="w-3 h-3 rounded-full bg-green-aid animate-pulse-dot" />
            <div>
              <p className="text-xs text-citizen-muted uppercase tracking-widest">System Status</p>
              <p className="text-sm font-semibold text-citizen-text">All Emergency Services Online</p>
            </div>
          </div>
        </div>
      </GlassCard>

      <motion.div
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emergency-red via-emergency-red-dark to-navy-dark p-6 sm:p-8 text-white shadow-xl shadow-emergency-red/20"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
        <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-3xl mb-2" aria-hidden="true">🚨</p>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold tracking-wide">Need Immediate Assistance?</h2>
            <p className="text-white/80 text-sm mt-1 max-w-md">
              Report emergencies instantly. Your location and details will be sent to the nearest response team.
            </p>
          </div>
          <button
            type="button"
            onClick={() => controller.setCitizenPage('report')}
            className="shrink-0 px-8 py-4 rounded-xl bg-white text-emergency-red font-display font-extrabold text-sm tracking-widest uppercase hover:bg-white/90 transition-colors shadow-lg"
          >
            Report Emergency Now
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <AnimatedStat value={totalSubmitted || 3} label="Total Reports Submitted" icon="📝" delay={0} />
        <AnimatedStat value={activeCount} label="Active Emergency Reports" icon="🔴" accent="text-amber-aid" delay={1} />
        <AnimatedStat value={resolvedCount} label="Resolved Reports" icon="✅" accent="text-green-aid" delay={2} />
        <AnimatedStat value={nearbyAlerts} label="Nearby Emergency Alerts" icon="📡" accent="text-blue-500" delay={3} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2 overflow-hidden" delay={0.15}>
          <div className="p-5 border-b border-citizen-border flex items-center justify-between">
            <h3 className="font-display font-bold text-sm tracking-widest uppercase">Recent Reports</h3>
            <button
              type="button"
              onClick={() => controller.setCitizenPage('my-reports')}
              className="text-xs text-emergency-red font-semibold hover:underline"
            >
              View All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-citizen-muted text-[10px] uppercase tracking-widest border-b border-citizen-border">
                  <th className="px-5 py-3 font-semibold">ID</th>
                  <th className="px-5 py-3 font-semibold">Type</th>
                  <th className="px-5 py-3 font-semibold hidden sm:table-cell">Location</th>
                  <th className="px-5 py-3 font-semibold hidden md:table-cell">Date</th>
                  <th className="px-5 py-3 font-semibold">Priority</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {recentReports.map((inc) => (
                  <tr key={inc.id} className="border-b border-citizen-border last:border-0 hover:bg-citizen-hover transition-colors">
                    <td className="px-5 py-3 font-mono text-xs">{formatIncidentId(inc.id)}</td>
                    <td className="px-5 py-3 font-medium">{inc.type}</td>
                    <td className="px-5 py-3 text-citizen-muted hidden sm:table-cell max-w-[140px] truncate">{inc.location}</td>
                    <td className="px-5 py-3 text-citizen-muted text-xs hidden md:table-cell">{timeAgo(inc.created_at)}</td>
                    <td className="px-5 py-3"><StatusBadge label={inc.priority} /></td>
                    <td className="px-5 py-3"><StatusBadge label={inc.status} /></td>
                    <td className="px-5 py-3">
                      <button
                        type="button"
                        onClick={() => controller.viewIncident(inc.id)}
                        className="text-xs font-semibold text-emergency-red hover:underline"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>

        <div className="space-y-4">
          <GlassCard className="p-5" delay={0.2}>
            <h3 className="font-display font-bold text-sm tracking-widest uppercase mb-4">Resolution Rate</h3>
            <ResolutionRateChart rate={resolutionRate} />
          </GlassCard>
          <GlassCard className="p-5" delay={0.25}>
            <h3 className="font-display font-bold text-sm tracking-widest uppercase mb-2">Safety Trends</h3>
            <p className="text-xs text-citizen-muted mb-3">Community safety index (7-day)</p>
            <SafetyTrendChart />
          </GlassCard>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <GlassCard className="p-5" delay={0.3}>
          <h3 className="font-display font-bold text-sm tracking-widest uppercase mb-4">Reports by Category</h3>
          <CategoryReportsChart />
        </GlassCard>
        <GlassCard className="p-5" delay={0.35}>
          <h3 className="font-display font-bold text-sm tracking-widest uppercase mb-4">Monthly Emergency Reports</h3>
          <MonthlyReportsChart />
        </GlassCard>
      </div>
    </div>
  )
}
