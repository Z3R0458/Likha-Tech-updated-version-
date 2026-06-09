import { AnimatePresence, motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { useCitizenTheme } from '../../../../hooks/useCitizenTheme'
import { CitizenSidebar } from './CitizenSidebar'
import { CitizenTopBar } from './CitizenTopBar'
import { FloatingEmergencyBtn } from './FloatingEmergencyBtn'

interface CitizenLayoutProps {
  children: ReactNode
  pageKey: string
}

export function CitizenLayout({ children, pageKey }: CitizenLayoutProps) {
  useCitizenTheme()

  return (
    <div className="citizen-dashboard flex min-h-screen">
      <CitizenSidebar />
      <CitizenSidebar mobile />
      <div className="flex-1 flex flex-col min-w-0">
        <CitizenTopBar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={pageKey}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
      <FloatingEmergencyBtn />
    </div>
  )
}
