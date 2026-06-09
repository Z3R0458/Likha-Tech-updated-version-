import type { ResponseUnit } from '../../../models/types'
import { Badge } from '../ui/Badge'

const icons: Record<string, string> = {
  Fire: '🔥',
  Medical: '🚑',
  Police: '🚔',
  Rescue: '⛑',
}

const statusBorder: Record<string, string> = {
  Available: 'border-green-aid text-green-aid',
  Deployed: 'border-amber-aid text-amber-aid',
  Offline: 'border-red-aid text-red-aid',
}

interface UnitsGridProps {
  units: ResponseUnit[]
}

export function UnitsGrid({ units }: UnitsGridProps) {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-4">
      {units.map((u) => (
        <div key={u.id} className="bg-surface-2 border border-border-aid p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="font-display text-[22px] font-black tracking-wide">
              {icons[u.unit_type] ?? '🚒'} {u.unit_name}
            </div>
            <Badge
              label={u.status}
              className={`bg-transparent ${statusBorder[u.status] ?? ''}`}
            />
          </div>
          <div className="text-xs text-muted-aid font-display tracking-widest uppercase mb-1.5">
            {u.unit_type} UNIT
          </div>
          <div className="text-[13px] mb-1.5">📍 {u.location ?? '—'}</div>
          <div className="text-[13px] text-muted-aid">👥 {u.personnel} personnel</div>
        </div>
      ))}
    </div>
  )
}
