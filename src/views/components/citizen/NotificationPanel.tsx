import { AnimatePresence, motion } from 'framer-motion'
import type { CitizenNotification } from '../../../models/citizenData'
import { timeAgo } from '../../../utils/format'

const typeIcons: Record<CitizenNotification['type'], string> = {
  status: '📋',
  warning: '⚠️',
  community: '📢',
  safety: '🛡️',
}

interface NotificationPanelProps {
  notifications: CitizenNotification[]
  onMarkRead: (id: number) => void
  onMarkAllRead: () => void
  onClose: () => void
  filter?: CitizenNotification['type'] | 'all'
  onFilterChange?: (f: CitizenNotification['type'] | 'all') => void
}

export function NotificationPanel({
  notifications,
  onMarkRead,
  onMarkAllRead,
  onClose,
  filter = 'all',
  onFilterChange,
}: NotificationPanelProps) {
  const filtered =
    filter === 'all' ? notifications : notifications.filter((n) => n.type === filter)

  return (
    <motion.div
      initial={{ opacity: 0, y: -8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.98 }}
      className="absolute right-0 top-full mt-2 w-[min(100vw-2rem,380px)] citizen-glass rounded-xl shadow-2xl z-50 overflow-hidden"
      role="dialog"
      aria-label="Notifications"
    >
      <div className="flex items-center justify-between p-4 border-b border-citizen-border">
        <h3 className="font-display font-bold text-sm tracking-wide">Notifications</h3>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onMarkAllRead}
            className="text-xs text-emergency-red hover:underline"
          >
            Mark all read
          </button>
          <button type="button" onClick={onClose} className="text-citizen-muted hover:text-citizen-text text-lg leading-none" aria-label="Close">
            ×
          </button>
        </div>
      </div>

      {onFilterChange && (
        <div className="flex gap-1 p-2 border-b border-citizen-border overflow-x-auto">
          {(['all', 'status', 'warning', 'community', 'safety'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => onFilterChange(f)}
              className={`px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wide whitespace-nowrap ${
                filter === f ? 'bg-emergency-red text-white' : 'text-citizen-muted hover:bg-citizen-hover'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      )}

      <ul className="max-h-80 overflow-y-auto">
        <AnimatePresence>
          {filtered.length === 0 ? (
            <li className="p-6 text-center text-citizen-muted text-sm">No notifications</li>
          ) : (
            filtered.map((n) => (
              <motion.li
                key={n.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`flex gap-3 p-4 border-b border-citizen-border last:border-0 cursor-pointer hover:bg-citizen-hover transition-colors ${
                  !n.read ? 'bg-emergency-red/5' : ''
                }`}
                onClick={() => onMarkRead(n.id)}
              >
                <span className="text-lg shrink-0" aria-hidden="true">{typeIcons[n.type]}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className={`text-sm font-medium ${!n.read ? 'text-citizen-text' : 'text-citizen-muted'}`}>
                      {n.title}
                    </p>
                    {!n.read && <span className="w-2 h-2 rounded-full bg-emergency-red shrink-0 mt-1.5" />}
                  </div>
                  <p className="text-xs text-citizen-muted mt-0.5 line-clamp-2">{n.message}</p>
                  <p className="text-[10px] text-citizen-muted mt-1 uppercase tracking-wide">{timeAgo(n.createdAt)}</p>
                </div>
              </motion.li>
            ))
          )}
        </AnimatePresence>
      </ul>
    </motion.div>
  )
}
