import { Panel } from '../ui/Panel'
import { CommunityMap } from '../citizen/CommunityMap'

export function IncidentMap() {
  return (
    <Panel
      title="📍 Incident Map"
      action={
        <span className="text-[11px] text-muted-aid font-display tracking-widest">LIVE POSITIONS</span>
      }
    >
      <div className="border-t border-border-aid bg-surface-3">
        <CommunityMap showLegend={false} className="!border-0 !rounded-none min-h-[350px]" />
      </div>
    </Panel>
  )
}
