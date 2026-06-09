import type { PageId } from '../../../models/types'
import { useAppState } from '../../../context/AppContext'

const pages: { id: PageId; label: string }[] = [
  { id: 'dashboard', label: '📊 Dashboard' },
  { id: 'incidents', label: '🚨 Incidents' },
  { id: 'report', label: '📝 Report Incident' },
  { id: 'units', label: '🚒 Response Units' },
  { id: 'config', label: '⚙ Database' },
]

export function Nav() {
  const app = useAppState()

  return (
    <nav className="bg-surface-2 border-b-2 border-border-aid px-8 flex gap-0 overflow-x-auto">
      {pages.map((page) => (
        <button
          key={page.id}
          type="button"
          onClick={() => app.setPage(page.id)}
          className={`font-display text-sm font-bold tracking-widest px-6 py-3.5 bg-transparent border-none cursor-pointer border-b-[3px] -mb-0.5 transition-all ${
            app.currentPage === page.id
              ? 'text-red-aid border-b-red-aid'
              : 'text-muted-aid border-b-transparent hover:text-text-aid'
          }`}
        >
          {page.label}
        </button>
      ))}
    </nav>
  )
}
