import { useAppController, useAppState } from '../../../context/AppContext'
import { CommunityMap } from '../../components/citizen/CommunityMap'
import { GlassCard } from '../../components/citizen/ui/GlassCard'

export function CitizenCommunityPage() {
  const app = useAppState()
  const controller = useAppController()
  const activeIncidents = app.incidents.incidents.filter((i) => i.status !== 'Resolved').length

  return (
    <div className="max-w-[1200px] mx-auto space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-wide text-citizen-text">Community Alert Map</h1>
        <p className="text-citizen-muted text-sm mt-1">
          Real-time view of active incidents, safe zones, and emergency facilities.
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: 'Active Incidents', value: activeIncidents, icon: '🚨', color: 'text-emergency-red' },
          { label: 'Safe Zones', value: 3, icon: '🛡️', color: 'text-green-aid' },
          { label: 'Evacuation Centers', value: 2, icon: '🏕️', color: 'text-amber-aid' },
        ].map((stat) => (
          <GlassCard key={stat.label} className="p-4 flex items-center gap-3">
            <span className="text-2xl" aria-hidden="true">{stat.icon}</span>
            <div>
              <p className={`font-display text-2xl font-extrabold ${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-citizen-muted">{stat.label}</p>
            </div>
          </GlassCard>
        ))}
      </div>

      <GlassCard className="overflow-hidden p-0" hover={false}>
        <CommunityMap
          onMarkerClick={(m) =>
            controller.showToast(m.label, `${m.type.replace('-', ' ')} — tap for details in full deployment.`)
          }
        />
      </GlassCard>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { type: 'Hospitals', count: 1, icon: '🏥' },
          { type: 'Fire Stations', count: 1, icon: '🚒' },
          { type: 'Police Stations', count: 1, icon: '🚔' },
          { type: 'Evacuation Centers', count: 1, icon: '🏕️' },
        ].map((f) => (
          <div key={f.type} className="citizen-card rounded-lg p-3 flex items-center gap-2 text-sm">
            <span aria-hidden="true">{f.icon}</span>
            <span className="text-citizen-muted">{f.count} {f.type}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
