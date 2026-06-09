export function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'JUST NOW'
  if (mins < 60) return `${mins}M AGO`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}H AGO`
  return `${Math.floor(hrs / 24)}D AGO`
}

export function formatIncidentId(id: number): string {
  return `#${String(id).padStart(4, '0')}`
}

export function computeIncidentStats(
  incidents: { priority: string; status: string }[],
  units: { status: string }[],
) {
  return {
    critical: incidents.filter((i) => i.priority === 'Critical' && i.status !== 'Resolved').length,
    active: incidents.filter((i) => ['Active', 'Dispatched'].includes(i.status)).length,
    resolved: incidents.filter((i) => i.status === 'Resolved').length,
    unitsDeployed: units.filter((u) => u.status === 'Deployed').length,
    unitsTotal: units.length,
  }
}
