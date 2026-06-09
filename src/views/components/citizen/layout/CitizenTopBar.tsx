import { AnimatePresence } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import type { CitizenNotification } from '../../../../models/citizenData'
import { useAppController, useAppState } from '../../../../context/AppContext'
import { NotificationPanel } from '../NotificationPanel'

export function CitizenTopBar() {
  const app = useAppState()
  const controller = useAppController()
  const [search, setSearch] = useState('')
  const [notifOpen, setNotifOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [notifFilter, setNotifFilter] = useState<CitizenNotification['type'] | 'all'>('all')
  const notifRef = useRef<HTMLDivElement>(null)
  const profileRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false)
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const initials = (app.session?.fullName ?? 'U')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <header className="sticky top-0 z-30 citizen-glass border-b border-citizen-border">
      <div className="flex items-center gap-3 px-4 py-3 lg:px-6">
        <button
          type="button"
          onClick={() => controller.toggleSidebar()}
          className="lg:hidden p-2 rounded-lg hover:bg-citizen-hover text-citizen-text"
          aria-label="Open menu"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 12h18M3 6h18M3 18h18" />
          </svg>
        </button>

        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-emergency-red flex items-center justify-center text-white font-display font-bold text-sm lg:hidden">
            R
          </div>
        </div>

        <div className="flex-1 max-w-md">
          <label className="sr-only" htmlFor="citizen-search">Search</label>
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-citizen-muted" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
            <input
              id="citizen-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search reports, alerts, resources…"
              className="citizen-input w-full pl-9 pr-4 py-2 rounded-lg text-sm"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 ml-auto">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emergency-red/10 border border-emergency-red/20">
            <span className="w-2 h-2 rounded-full bg-emergency-red animate-pulse-dot" />
            <span className="text-xs font-semibold text-emergency-red">Alert Active</span>
          </div>

          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false) }}
              className="relative p-2 rounded-lg hover:bg-citizen-hover text-citizen-text transition-colors"
              aria-label={`Notifications, ${app.unreadNotificationCount} unread`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              {app.unreadNotificationCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-emergency-red text-white text-[10px] font-bold flex items-center justify-center">
                  {app.unreadNotificationCount}
                </span>
              )}
            </button>
            <AnimatePresence>
              {notifOpen && (
                <NotificationPanel
                  notifications={app.notifications}
                  onMarkRead={(id) => controller.markNotificationRead(id)}
                  onMarkAllRead={() => controller.markAllNotificationsRead()}
                  onClose={() => setNotifOpen(false)}
                  filter={notifFilter}
                  onFilterChange={setNotifFilter}
                />
              )}
            </AnimatePresence>
          </div>

          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false) }}
              className="flex items-center gap-2 p-1.5 pr-3 rounded-lg hover:bg-citizen-hover transition-colors"
              aria-expanded={profileOpen}
              aria-haspopup="true"
            >
              <span className="w-8 h-8 rounded-full bg-gradient-to-br from-emergency-red to-navy-dark text-white text-xs font-bold flex items-center justify-center">
                {initials}
              </span>
              <span className="hidden sm:block text-sm font-medium text-citizen-text max-w-[100px] truncate">
                {app.session?.fullName?.split(' ')[0]}
              </span>
              <svg className="hidden sm:block text-citizen-muted" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            {profileOpen && (
              <div className="absolute right-0 top-full mt-2 w-56 citizen-glass rounded-xl shadow-2xl z-50 overflow-hidden py-1">
                <div className="px-4 py-3 border-b border-citizen-border">
                  <p className="text-sm font-semibold text-citizen-text">{app.session?.fullName}</p>
                  <p className="text-xs text-citizen-muted truncate">{app.session?.email}</p>
                </div>
                <button
                  type="button"
                  onClick={() => { controller.setCitizenPage('settings'); setProfileOpen(false) }}
                  className="w-full text-left px-4 py-2.5 text-sm text-citizen-text hover:bg-citizen-hover"
                >
                  ⚙️ Settings
                </button>
                <button
                  type="button"
                  onClick={() => controller.setCitizenPage('my-reports')}
                  className="w-full text-left px-4 py-2.5 text-sm text-citizen-text hover:bg-citizen-hover"
                >
                  📋 My Reports
                </button>
                <button
                  type="button"
                  onClick={() => controller.logout()}
                  className="w-full text-left px-4 py-2.5 text-sm text-emergency-red hover:bg-citizen-hover border-t border-citizen-border"
                >
                  Logout
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => controller.logout()}
            className="hidden md:flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-citizen-muted hover:text-emergency-red hover:bg-citizen-hover transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Logout
          </button>
        </div>
      </div>
    </header>
  )
}
