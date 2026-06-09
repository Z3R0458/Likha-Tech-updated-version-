import { AnimatePresence, motion } from 'framer-motion'
import type { CitizenPageId } from '../../../../models/types'
import { useAppController, useAppState } from '../../../../context/AppContext'

const navItems: { id: CitizenPageId; label: string; icon: string }[] = [
  { id: 'overview', label: 'Dashboard Overview', icon: '📊' },
  { id: 'report', label: 'Report Emergency', icon: '🚨' },
  { id: 'my-reports', label: 'My Reports', icon: '📋' },
  { id: 'updates', label: 'Emergency Updates', icon: '📡' },
  { id: 'hotlines', label: 'Emergency Hotlines', icon: '📞' },
  { id: 'safety', label: 'Safety Resources', icon: '🛡️' },
  { id: 'community', label: 'Community Alerts', icon: '🗺️' },
  { id: 'settings', label: 'Settings', icon: '⚙️' },
]

interface CitizenSidebarProps {
  mobile?: boolean
}

export function CitizenSidebar({ mobile = false }: CitizenSidebarProps) {
  const app = useAppState()
  const controller = useAppController()

  const content = (
    <nav className="flex flex-col h-full" aria-label="Citizen dashboard navigation">
      <div className="p-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emergency-red flex items-center justify-center text-white font-display font-extrabold text-lg shadow-lg">
            R
          </div>
          <div>
            <p className="font-display font-extrabold text-white text-lg tracking-wide leading-none">RapidAid</p>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">Citizen Portal</p>
          </div>
        </div>
      </div>

      <ul className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const active = app.citizenPage === item.id
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => controller.setCitizenPage(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  active
                    ? 'bg-emergency-red text-white shadow-md shadow-emergency-red/30'
                    : 'text-slate-300 hover:bg-white/8 hover:text-white'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                <span className="text-base" aria-hidden="true">{item.icon}</span>
                {item.label}
              </button>
            </li>
          )
        })}
      </ul>

      <div className="p-4 border-t border-white/10">
        <div className="citizen-glass rounded-lg p-3 bg-white/5">
          <p className="text-[10px] text-slate-400 uppercase tracking-widest mb-1">Emergency Status</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-aid animate-pulse-dot" />
            <span className="text-xs text-white font-medium">Systems Operational</span>
          </div>
        </div>
      </div>
    </nav>
  )

  if (mobile) {
    return (
      <AnimatePresence>
        {app.sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-40 lg:hidden"
              onClick={() => controller.closeSidebar()}
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="fixed left-0 top-0 bottom-0 w-72 bg-[#0F172A] z-50 lg:hidden shadow-2xl"
            >
              {content}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    )
  }

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 xl:w-72 shrink-0 bg-[#0F172A] border-r border-white/10 min-h-screen sticky top-0 h-screen">
      {content}
    </aside>
  )
}
