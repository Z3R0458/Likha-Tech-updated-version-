import { useAppState } from '../../context/AppContext'
import { ActivityFeed } from '../components/dashboard/ActivityFeed'
import { IncidentMap } from '../components/dashboard/IncidentMap'
import { QuickReportForm } from '../components/dashboard/QuickReportForm'
import { IncidentTable } from '../components/incidents/IncidentTable'
import { Button } from '../components/ui/Button'
import { Panel } from '../components/ui/Panel'
import { StatCard } from '../components/ui/StatCard'

export function DashboardPage() {
  const app = useAppState()
  const stats = app.incidents.getStats()

  return (
    <>
      <div className="grid grid-cols-4 gap-4 mb-8 max-lg:grid-cols-2 max-sm:grid-cols-2">
        <StatCard label="Critical" value={stats.critical} sub="Requiring immediate response" variant="critical" />
        <StatCard label="Active" value={stats.active} sub="Currently in progress" variant="active" />
        <StatCard label="Resolved" value={stats.resolved} sub="Closed today" variant="resolved" />
        <StatCard
          label="Units"
          value={`${stats.unitsDeployed}/${stats.unitsTotal}`}
          sub="Deployed / Total"
          variant="units"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6">
        <div>
          <Panel
            title="🔴 Recent Incidents"
            className="mb-6"
            action={
              <Button variant="secondary" size="sm" onClick={() => void app.refreshIncidents()}>
                ↻ Refresh
              </Button>
            }
          >
            <IncidentTable
              incidents={app.incidents.incidents.slice(0, 5)}
              loading={app.incidents.loading}
              compact
              onRowClick={(id) => app.viewIncident(id)}
              onUpdateStatus={(id, status) => void app.updateIncidentStatus(id, status)}
            />
          </Panel>
          <IncidentMap />
        </div>
        <div>
          <div className="mb-6">
            <ActivityFeed />
          </div>
          <QuickReportForm />
        </div>
      </div>
    </>
  )
}
