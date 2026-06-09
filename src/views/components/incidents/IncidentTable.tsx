import type { Incident } from '../../../models/types'
import { timeAgo } from '../../../utils/format'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { EmptyState } from '../ui/EmptyState'
import { Loading } from '../ui/Loading'

interface IncidentTableProps {
  incidents: Incident[]
  loading?: boolean
  compact?: boolean
  onRowClick: (id: number) => void
  onUpdateStatus: (id: number, status: string) => void
}

export function IncidentTable({
  incidents,
  loading,
  compact,
  onRowClick,
  onUpdateStatus,
}: IncidentTableProps) {
  if (loading) return <Loading label="LOADING INCIDENTS…" />
  if (!incidents.length) return <EmptyState />

  return (
    <table className="w-full border-collapse">
      <thead>
        <tr>
          {['ID', 'Incident', 'Type', 'Priority', 'Status', ...(compact ? [] : ['Reporter']), 'Time', ...(compact ? [] : ['Actions'])].map(
            (h) => (
              <th
                key={h}
                className="font-display text-[11px] font-bold tracking-[0.15em] text-muted-aid text-left px-6 py-3 border-b border-border-aid uppercase"
              >
                {h}
              </th>
            ),
          )}
        </tr>
      </thead>
      <tbody>
        {incidents.map((inc) => (
          <tr
            key={inc.id}
            onClick={() => onRowClick(inc.id)}
            className="border-b border-border-aid last:border-b-0 transition-colors cursor-pointer hover:bg-surface-3"
          >
            <td className="px-6 py-3.5">
              <span className="font-display text-sm font-bold text-muted-aid">
                #{String(inc.id).padStart(4, '0')}
              </span>
            </td>
            <td className="px-6 py-3.5 text-[13px]">
              <div className="font-medium">{inc.title}</div>
              <div className="text-xs text-muted-aid mt-0.5">📍 {inc.location}</div>
            </td>
            <td className="px-6 py-3.5">
              <Badge label={inc.type} variant="medium" />
            </td>
            <td className="px-6 py-3.5">
              <Badge label={inc.priority} variant={inc.priority.toLowerCase()} />
            </td>
            <td className="px-6 py-3.5">
              <Badge label={inc.status} variant={inc.status.toLowerCase()} />
            </td>
            {!compact && (
              <td className="px-6 py-3.5 text-[13px]">{inc.reporter_name ?? '—'}</td>
            )}
            <td className="px-6 py-3.5 text-xs text-muted-aid font-display">{timeAgo(inc.created_at)}</td>
            {!compact && (
              <td className="px-6 py-3.5">
                <div className="flex gap-1.5">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation()
                      onUpdateStatus(inc.id, 'Active')
                    }}
                  >
                    Activate
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation()
                      onUpdateStatus(inc.id, 'Resolved')
                    }}
                  >
                    Resolve
                  </Button>
                </div>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
