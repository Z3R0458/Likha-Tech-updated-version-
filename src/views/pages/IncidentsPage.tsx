import { useState } from 'react'
import { useAppState } from '../../context/AppContext'
import { IncidentTable } from '../components/incidents/IncidentTable'
import { Button } from '../components/ui/Button'
import { Panel } from '../components/ui/Panel'
import { inputClass } from '../components/ui/FormField'

export function IncidentsPage() {
  const app = useAppState()
  const [status, setStatus] = useState('')
  const [priority, setPriority] = useState('')

  const applyFilters = () => {
    void app.refreshIncidents({ status: status || undefined, priority: priority || undefined })
  }

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-lg font-extrabold tracking-widest uppercase">All Incidents</h2>
        <div className="flex gap-2">
          <select
            className={`${inputClass} !w-auto`}
            value={status}
            onChange={(e) => {
              setStatus(e.target.value)
              void app.refreshIncidents({
                status: e.target.value || undefined,
                priority: priority || undefined,
              })
            }}
          >
            <option value="">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Active">Active</option>
            <option value="Dispatched">Dispatched</option>
            <option value="Resolved">Resolved</option>
          </select>
          <select
            className={`${inputClass} !w-auto`}
            value={priority}
            onChange={(e) => {
              setPriority(e.target.value)
              void app.refreshIncidents({
                status: status || undefined,
                priority: e.target.value || undefined,
              })
            }}
          >
            <option value="">All Priority</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
          <Button variant="secondary" size="sm" onClick={applyFilters}>
            ↻ Refresh
          </Button>
        </div>
      </div>
      <Panel>
        <IncidentTable
          incidents={app.incidents.incidents}
          loading={app.incidents.loading}
          onRowClick={(id) => app.viewIncident(id)}
          onUpdateStatus={(id, s) => void app.updateIncidentStatus(id, s)}
        />
      </Panel>
    </>
  )
}
